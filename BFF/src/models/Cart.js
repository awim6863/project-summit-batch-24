class Cart {
    constructor({id, userId, productId, quantity, addedAt, isDeleted}){
        this.id = id;
        this.userId = userId;
        this.productId = productId;
        this.quantity = quantity;
        this.addedAt = addedAt;
        this.isDeleted = isDeleted;
    }
}

module.exports = Cart;