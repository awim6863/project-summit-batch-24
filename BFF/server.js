const createApp = require("./src/app");
const config = require("./config/index");
const app = createApp();

app.listen(config.port, ()=> {console.log(`BFF running on port ${config.port}`);});