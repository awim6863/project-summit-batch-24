const express = require("express");
const authenticateToken = require('./../middleware/auth');

function createCartRoutes(cartController){
    const router = express.Router();

    router.post("/", authenticateToken, (req, res) => cartController.createCartItem(req, res));
    router.get("/users", authenticateToken, (req, res) => cartController.getCartItemsByUserId(req, res));
    router.delete("/:cartId", (req, res) => cartController.deleteCartItemByCartId(req, res));
    
    return router;
}
module.exports = createCartRoutes;