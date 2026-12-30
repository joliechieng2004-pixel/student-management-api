// import Pool
const { Pool } = require("pg");
// load environment variables
require("dotenv").config();

const pool = new Pool({
    // read values from .env
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

// export pool to be connected by other files
module.exports = pool;