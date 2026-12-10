 // database.js
const Pool = require('pg').Pool;
const pool = new Pool({
    user: "postgres",
    password: "4K2fd3@2f3cv",
    database: "WAD_HW4",
    host: "localhost",
    port: "5432"
});

const execute = async(query) => {
    try {
        await pool.connect(); // connection
        await pool.query(query); // sends queries
        return true;
    } catch (error) {
        console.error(error.stack);
        return false;
    }
};

// table creation
const createTblQuery = `
    CREATE TABLE IF NOT EXISTS "posttable" (
	    "postId" SERIAL PRIMARY KEY,         
	    "userName" VARCHAR(200) NOT NULL,
        "creationTime" TIMESTAMP NOT NULL, 
        "userPicture" VARCHAR(200) NOT NULL, 
	    "postText" VARCHAR(200) NOT NULL,
        "postPhoto" VARCHAR(200), 
        "likes" INTEGER NOT NULL,
        "liked" BOOLEAN DEFAULT false NOT NULL
    );
    CREATE TABLE IF NOT EXISTS "users" (
        "id" SERIAL PRIMARY KEY,
        "email" VARCHAR(200) NOT NULL,
        "password" VARCHAR(200) NOT NULL
    );`;

// response to the query
execute(createTblQuery).then(result => {
    if (result) {
        console.log('If does not exists, create the "posttable" table');
    }
});

module.exports = pool;