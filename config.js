const { env } = require("process");

require("dotenv").config();

const config = {
    app: {
        name: process.env.APP_NAME || "DefaultAPP",
        version: process.env.APP_VERSION || "1.0.0",
        port: process.env.PORT || 0,
        env: process.env.NODE_ENV,
    }
}

console.log(config);

module.exports = config;