const { HttpStatusCode } = require("axios");

class CartController{
    constructor(cartService){
        this.cartService = cartService;
    }

    createCartItem = async (req, res) => {
        const userId = req?.user?.id;
        const cartSubmissionDTO = req.body;
        const response = await this.cartService.createCartItem(cartSubmissionDTO, userId);
        res.status(HttpStatusCode.Created).json(null);
    }

    getCartItemsByUserId = async (req, res) => {
        const userId = req?.user?.id;
        const response = await this.cartService.getCartItemsByUserId(userId);
        res.status(HttpStatusCode.Ok).json(response);
    }

    deleteCartItemByCartId = async (req, res) => {
        const cartId = req.params.cartId;
        const response = await this.cartService.deleteCartItemByCartId(cartId);
        res.status(HttpStatusCode.NoContent).json(null);
    }

}

module.exports = CartController;