const { default: axios } = require("axios");
const config = require("./../../config/index");

class UserService{

    constructor(){
    }
    async authenticateUser(email, password) {
        try {
            const res = await axios.post(
                `${config.userApiBaseUrl}/users/authentication`,
                { email, password }
            );

            return res.data;
        } catch (error) {
            
            throw error;
        }
    }
}

module.exports = UserService;