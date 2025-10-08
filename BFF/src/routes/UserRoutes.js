const express = require("express");

function createUserRoutes(userController) {
    const router = express.Router();

    // Authenticate user
    router.post("/authentication", (req, res) => userController.authenticateUser(req, res));

    return router;
}

module.exports = createUserRoutes;
