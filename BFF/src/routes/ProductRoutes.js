const express = require("express");
const multer = require('multer');

const authenticateToken = require('./../middleware/auth');

function createProductRoutes(productController){
    const router = express.Router();
    const upload = multer({storage: multer.memoryStorage()});

    router.get("/", (req, res) => productController.getAllProducts(req, res));
    router.get("/suppliers",authenticateToken, (req, res) => productController.getSupplierProducts(req, res));
    router.get("/:id", (req, res) => productController.getProductById(req, res));
    router.post("/", upload.single("image"), authenticateToken, (req, res) => productController.saveProduct(req, res));
    router.get("/images/:objectName", (req, res) => productController.getProductImage(req, res));
    router.delete("/:productId", (req, res) => productController.deleteProductById(req, res));
    router.patch("/", (req, res) => productController.updateProduct(req, res));
    router.patch("/:productId/approval", authenticateToken, (req, res) => productController.productApprovalBySteward(req, res));


    return router
}

module.exports = createProductRoutes;