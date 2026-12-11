 // database.js
const Pool = require('pg').Pool;


const pool = new Pool({
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "4K2fd3@2f3cv",
    database: process.env.DB_NAME || "WAD_HW4",
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 5432
});

// tables are created automatically when the back-end starts.
// note: the new table is called "posts" (the old HW3-style "posttable" is not used anymore),
// so nobody has to drop anything by hand
const createTablesQueries = [
    `CREATE TABLE IF NOT EXISTS "users" (
    "id" SERIAL PRIMARY KEY,
    "email" VARCHAR(200) NOT NULL;
    "password" VARCHAR(200) NOT NULL;
    );`
    // makes sure that two users can not have the same email
    `CREATE UNIQUE INDEX IF NOT EXISTS "users_email_key" ON "users" ("email");`,
    `CREATE TABLE IF NOT EXISTS "posts" (
        "id" SERIAL PRIMARY KEY,
        "body" VARCHAR(200) NOT NULL,
        "creationTime" TIMESTAMP NOT NULL DEFAULT NOW()
    );`
];

const createTables = async () => {
    try {
        for (const query of createTablesQueries) {
            // pool.query takes a client from the pool and gives it back by itself
            await pool.query(query);
        }
        console.log('Tables "users" and "posts are ready"');
    } catch (error) {
        console.error('Could not create the tables:', error.stack);
    }
};

createTables();

module.exports = pool;