class UserController {
    constructor(userService){
        this.userService = userService;
    }

    async authenticateUser(req, res) {
        try {
            const { email, password } = req.body;

            const token = await this.userService.authenticateUser(email, password);

            res.json({ token });
        } catch (error) {
            throw error;
        }
    }
}

module.exports = UserController;