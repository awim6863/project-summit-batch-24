const { default: axios } = require("axios");
const config = require("./../../config/index")
const {uploadImageToMinio, getImageUrlFromMinio, getProductImageBinary} = require("./../util/MinioHelper");

class ProductService{

    async getAllProducts(approvalStatus){
        try{
            const params = {};
            params.status = approvalStatus;

            const res = await axios.get(`${config.prouductApiBaseUrl}/products`, {params})
            const products = res.data;
            return products;

        }
        catch(error){
            throw error;
        }
    }

    async getProductById(productId){
        try{

            const res = await axios.get(`${config.prouductApiBaseUrl}/products/${productId}`);
            const product = res.data;
            return product;
        }
        catch(e){
            throw e;
        }
    }

    saveProduct = async ({name, description, unitPrice, stockQuantity, image, userId}) => {
        try{
            const imageUrl = await uploadImageToMinio(image);

            const supplierId = userId;

            const res = await axios.post(`${config.prouductApiBaseUrl}/products`, {
                name,
                description,
                unitPrice,
                stockQuantity,
                imagePath: imageUrl,
                supplierId,
            });

            return res.data;
        }
        catch(e){
            throw e;
        }
        
    }

    getSupplierProducts = async (supplierId) => {
        try{
            const res = await axios.get(`${config.prouductApiBaseUrl}/products/suppliers/${supplierId}`);
            const products = res.data;

            const productsWithImageUrl = await Promise.all(
                products.map(async (p) => {
                    if(p?.imagePath){
                        p.imageUrl = await getImageUrlFromMinio(p.imagePath);
                    }
                    return p;
                })
            );
            return productsWithImageUrl;
        }catch(e){
            throw e;
        }
    }

    getProductImage = async (objectName) => {
        const stream = await getProductImageBinary(objectName);
        return stream;
    }

    deleteProductById = async (productId) => {
        const res = await axios.delete(`${config.prouductApiBaseUrl}/products/${productId}`)
    }

    updateProduct = async (product) => {
        const productUpdateDTO = {
            unitPrice: product?.unitPrice, 
            stockQuantity : product?.stockQuantity
        };
        const res = await axios.patch(`${config.prouductApiBaseUrl}/products/${product?.id}`, productUpdateDTO);
    }

    productApprovalBySteward = async (productApprovalDTO, productId) => {
        const res = await axios.patch(`${config.prouductApiBaseUrl}/products/${productId}/approval`, productApprovalDTO);
    }
}

module.exports = ProductService;
