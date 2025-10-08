const { default: axios } = require("axios");
const config = require("./../../config/index");

class CartService{
    constructor(cartRepository){
        this.cartRepository = cartRepository;
    }

    createCartItem = async (cartSubmissionDTO, userId) => {
        const res = await axios.post(`${config.cartApiBaseUrl}/carts/${userId}`, cartSubmissionDTO);
    }

    getCartItemsByUserId = async (userId) => {
        try {
            // Fetch all cart items for user
            let carts = (await axios.get(`${config.cartApiBaseUrl}/carts/users/${userId}`)).data;

            // Filter out deleted carts
            carts = carts.filter((c) => c?.isDeleted !== true);

            // Attach product details
            const enrichedCarts = await Promise.all(
                carts.map(async (c) => {
                    const product = (
                    await axios.get(`${config.prouductApiBaseUrl}/products/${c?.productId}`)
                    ).data;

                    const objectPath = product?.imagePath?.split("/") || [];
                    const objectName = objectPath[objectPath.length - 1];

                    return {
                    ...c,
                    name: product?.name,
                    description: product?.description,
                    unitPrice: product?.unitPrice,
                    imageUrl: `http://localhost:3000/products/images/${objectName}`,
                    };
                })
            );

            return enrichedCarts;
        } catch (err) {
            console.error("Error fetching cart items:", err.message);
            throw err;
        }
    };

    deleteCartItemByCartId = async (cartId) => {
        try{
            const res = await axios.delete(`${config.cartApiBaseUrl}/carts/${cartId}`);
        }catch(err){
            console.error("Error of deleting cart item Id :", cartId);
        }
    };

}

module.exports = CartService;