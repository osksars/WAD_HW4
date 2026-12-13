// server.js
const express = require('express');
const pool = require('./database');
const cors = require('cors');
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
// const { useId } = require('react');

const port = process.env.PORT || 3000;

const app = express();

app.use(cors({ origin: 'http://localhost:8080', credentials: true }));
// "credentials: true" is needed to allow cookies
// in the Vue app every fetch must include { credentials: 'include' }

app.use(express.json());  // parses incoming JSON bodies
app.use(cookieParser());  // fills req.cookies

const secret = process.env.JWT_SECRET || "change-this-secret-in-a-real-app";
const maxAge = 60 * 60; // jwt expiresIn is in SECONDS (cookie maxAge is in miliseconds)

const generateJWT = (id) => {
    return jwt.sign({ id }, secret, { expiresIn: maxAge })
}

// puts the JWT in an httpOnly cookie
const sendToken = (res, status, userId) => {
    const token = generateJWT(userId);
    res
        .status(status)
        .cookie('jwt', token, {maxAge: maxAge * 1000, httpOnly: true})
        .json({ user_id: userId})
}

// puts the JWT in an httpOnly cookie
const requireAuth = (req, res, next) => {
    const token = req.cookies.jwt;
    if (!token) {
        return res.status(401).json({ error: "Not authenticated" });
    }
    jwt.verify(token, secret, (err, decoded) => {
        if (err) {
            console.log('token is not verified:', err.message);
            return res.status(401).json({ error: "Not authenticated" });
        }
        req.userId = decoded.id; // available in the route handlers
        next();
    });
};

// parses and checks the :id route parameter
const parseId = (value) => {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
};


// checks the body of a post, returns an error message or null
const validateBody = (body) => {
    if (typeof body !== 'string' || body.trim() === '') return "The post body can not be empty";
    if (body.length > 200) return "The post body can have at most 200 characters";
}

// AUTH

app.post('/auth/signup', async(req, res) => {
    try {
        console.log("a signup request has arrived");
        const { email, password } = req.body || {};
        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required"});
        }

        // does such a user already exist?
        const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
        if (existing.rows.length > 0) {
            return res.status(409).json({ error: "A user with this email already exists"});
        }

        const bcryptPassword = await bcrypt.hash(password, 10); // hash (with a random salt)
        const authUser = await pool.query(
            'INSERT INTO users(email,password) VALUES ($1, $2) RETURNING id', [email, bcryptPassword]
        );
        sendToken(res, 201, authUser.rows[0].id);
    } catch(err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

app.post('/auth/login', async (req, res) => {
    try {
        console.log("a login request has arrived");
        const { email, password } = req.body || {};
        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required" });
        }


        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (user.rows.length === 0) return res.status(401).json({ error: "User is not registered" });

        
        const validPassword = await bcrypt.compare(password, user.rows[0].password);
        if (!validPassword) return res.status(401).json({ error: "Incorrect password" });

        sendToken(res, 200, user.rows[0].id);
    } catch(err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

// is used to check whether a user is authinticated
app.get('/auth/authenticate', (req, res) => {
    console.log('authentication request has arrived');
    const token = req.cookies.jwt;
    if (!token) return res.json({ authenticated: false });
    jwt.verify(token, secret, (err) => {
        if (err) {
            console.log('token is not verified:', err.message);
            return res.json({ authenticated: false });
        }
        res.json({ authenticated: true });
    });
});

// app.post('/api/posts/', async (req, res) => {
//     try {
//         console.log("a post request has arrived");
//         const post = req.body;
//         const newpost = await pool.query(
//             "INSERT INTO posttable(title, body, urllink) values ($1, $2, $3)    RETURNING*", [post.title, post.body, post.urllink]
//             // $1, $2, $3 are mapped to the first, second and third element of the passed array (post.title, post.body, post.urllink) 
//             // The RETURNING keyword in PostgreSQL allows returning a value from the insert or update statement.
//             // using "*" after the RETURNING keyword in PostgreSQL, will return everything
//         );
//         res.json(newpost);
//     } catch (err) {
//         console.error(err.message);
//     }
// });

// logout = deletes the jwt cookie
app.get('/auth/logout', (req, res) => {
    console.log('logout request has arrived');
    res.status(202).clearCookie('jwt').json({ msg: "cookie cleared" });
});


// POSTS (all routes below need a valid JWT cookie)
// a post looks like: { id, body, creationTime }

// all posts, newest first
app.get('/api/posts', requireAuth, async (req, res) => {
    try {
        console.log("get all posts request has arrived");
        const posts = await pool.query(
            'SELECT "id", "body", "creationTime" FROM posts ORDER BY "creationTime" DESC, "id" DESC'
        );
        res.json(posts.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message});
    }
});

// one post
app.get('/api/posts/:id', requireAuth, async (req, res) => {
    try {
        console.log("get a post request has arrived");
        const id = parseId(req.params.id);
        if (id === null) return res.status(400).json({ error: "Invalid post id" });

        const post = await pool.query(
            'SELECT "id", "body", "creationTime" FROM posts WHERE "id" = $1', [id]
        );
        if (post.rows.length === 0) return res.status(404).json({ error: "Post not found" });
        res.json(post.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

// add a post: the client sends only { body }, the date is set by the database
app.post('/api/posts', requireAuth, async (req, res) => {
    try {
        console.log("add a post request has arrived");
        const { body } = req.body || {};
        const problem = validateBody(body);
        if (problem) return res.status(400).json({ error: problem });

        const newPost = await pool.query(
            'INSERT INTO posts("body") VALUES ($1) RETURNING "id", "body", "creationTime"', [body]
        );
        res.status(201).json(newPost.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

// update a postL the client send { body }
app.put('/api/posts/:id', requireAuth, async (req, res) => {
    try {
        console.log("update a post request has arrived");
        const id = parseId(req.params.id);
        if (id === null) return res.status(400).json({ error: "Invalid post id" });

        const { body } = req.body || {};
        const problem = validateBody(body);
        if (problem) return res.status(400).json({ error: problem });

        const updated = await pool.query(
            'UPDATE posts SET "body" = $1 WHERE "id" = $2 RETURNING "id", "body", "creationTime"', [body, id]
        );
        if (updated.rows.length === 0) return res.status(404).json({ error: "Post not found" });
        res.json(updated.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

// delete ALL posts
app.delete('/api/posts', requireAuth, async (req, res) => {
    try {
        console.log("delete all posts request has arrived");
        const result = await pool.query('DELETE FROM posts');
        res.json({ deleted: result.rowCount });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

// delete ONE post
app.delete('/api/posts/:id', requireAuth, async (req, res) => {
    try {
        console.log("delete a post request has arrived");
        const id = parseId(req.params.id);
        if (id === null) return res.status(400).json({ error: "Invalid post id" });

        const result = await pool.query('DELETE FROM posts WHERE "id" = $1', [id]);
        if (result.rowCount === 0) return res.status(404).json({ error: "Post not found" });
        res.json({ deleted: id });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => {
    console.log("Server is listening to port " + port);
});