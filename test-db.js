// import pool from config/db
const pool = require("./config/db");

async function testConnection() {
    try {
        // send a query to get date and time now
        const result = await pool.query("SELECT NOW()");

        console.log("Database connected successfully!");
        console.log(result.rows);

    } catch (error) {
        console.error("Database connection failed:", error.message);

    } finally {
        // close the pool
        await pool.end();
    }
}

testConnection();