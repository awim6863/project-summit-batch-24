const { HttpStatusCode } = require("axios");

class ProductController {
    constructor(productService){
        this.productService = productService;
    }

    async getAllProducts(req, res){
        try{
            const approvalStatus = req.query.status;
            const products = await this.productService.getAllProducts(approvalStatus);
            res.json(products);
        }
        catch(error) {
            throw error;
        }
    }

    async getProductById(req, res){
        try{
            const productId = req.params.id;
            const product = await this.productService.getProductById(productId);
            res.json(product);
        }
        catch(e){
            throw e;
        }
    }

    saveProduct = async (req, res) => {
        try{
            const {name, description, unitPrice, stockQuantity} = req.body;
            const image = req.file;
            const userId = req?.user?.id;

            const productId = await this.productService.saveProduct({
                name,
                description,
                unitPrice,
                stockQuantity,
                image,
                userId,
            });

            res.status(HttpStatusCode.Created).json({productId});
        }
        catch(e){
            throw e;
        }
    }

    getSupplierProducts = async (req, res) => {
        try{
            const supplierId = req?.user?.id;
            const products = await this.productService.getSupplierProducts(supplierId);
            res.status(HttpStatusCode.Ok).json(products);
        }catch(e){
            throw e;
        }
    }

    getProductImage = async (req, res) => {
        try{
            const objectName = req.params?.objectName;

            const stream = await this.productService.getProductImage(objectName);

            if (!stream) {
                return res.status(404).send("Image not found");
            }

            res.setHeader("Content-Type", "image/png");
            stream.pipe(res);
        }catch(e){
            throw e;
        }
    }

    deleteProductById = async (req, res) => {
        try{
            const productId = req.params?.productId;
            const response = await this.productService.deleteProductById(productId);

            res.status(HttpStatusCode.NoContent).json(null);
        }catch(e){
            throw e;
        }
    }

    updateProduct = async (req, res) => {
        try{
            const product = req.body;
            const response = await this.productService.updateProduct(product);
            res.status(HttpStatusCode.NoContent).json(null);
        }catch(e){
            throw e;
        }
    }

    productApprovalBySteward = async (req, res) => {
        try{
            const approvalDecision = req.body;
            const productId = req.params?.productId;
            const userId = req?.user?.id;

            const productApprovalDTO = {...approvalDecision, approvalOfficerId: userId};

            const response = this.productService.productApprovalBySteward(productApprovalDTO, productId);
            res.status(HttpStatusCode.NoContent).json(null);
        }catch(e){
            throw e;
        }
    }
}

module.exports = ProductController;