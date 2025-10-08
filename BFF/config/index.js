const dotenv = require("dotenv");
const path = require("path");

const env = process.env.NODE_ENV || "development";

dotenv.config({path: path.resolve(process.cwd(), `.env.${env}`)});

const config = {
    port : process.env.PORT || 3000,
    prouductApiBaseUrl: process.env.PRODUCT_API_BASE_URL,
    cartApiBaseUrl: process.env.CART_API_BASE_URL,
    userApiBaseUrl: process.env.USER_API_BASE_URL,
    nodeEnv: env
};

module.exports = config;