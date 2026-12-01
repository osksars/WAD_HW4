 // database.js
const Pool = require('pg').Pool;
const pool = new Pool({
    user: "postgres",
    password: "4K2fd3@2f3cv",
    database: "WAD_HW4",
    host: "localhost",
    port: "5432"
});

module.exports = pool;