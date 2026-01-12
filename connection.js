const mysql = require('mysql2/promise');
require('dotenv').config();

async function Connection() {
    try {
        const con = await mysql.createConnection({
            host: process.env.HOST,
            user: process.env.USER,
            password: process.env.PASSWORD,
            database: process.env.DATABASE,
            port: process.env.PORT
        });
        console.log("MySQL connected");
        return con;
    } catch (error) {
        console.log("MySQL not connected:", error.message);
        return null; // <- return null if connection fails
    }
}

module.exports = Connection;
