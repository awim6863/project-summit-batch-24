const express = require('express');
const cors = require("cors");


const ProductService = require("./services/ProductService");
const ProductController = require("./controllers/ProductController");

const CartService = require("./services/CartService");
const CartController = require("./controllers/CartController");

const UserService = require("./services/UserService");
const UserController = require("./controllers/UserController");

const createProductRoutes = require("./routes/ProductRoutes");
const createCartRoutes = require("./routes/CartRoutes");
const createUserRoutes = require("./routes/UserRoutes");

const errorHandler = require('./Exceptions/ErrorHandler');


function createApp(){
    const app = express();
    app.use(express.json());
    app.use(cors());

    const productService = new ProductService();
    const productController = new ProductController(productService);

    const cartService = new CartService();
    const cartController = new CartController(cartService);

    const userService = new UserService();
    const userController = new UserController(userService);

    // Register routes
    app.use("/products", createProductRoutes(productController));
    app.use("/carts", createCartRoutes(cartController));
    app.use("/users", createUserRoutes(userController));

    app.use(errorHandler);
    return app;
}

module.exports = createApp;