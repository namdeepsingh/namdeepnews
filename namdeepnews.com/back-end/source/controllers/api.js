const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// ─── FILE PATHS ───────────────────────────────────────────────
const usersPath = path.resolve(__dirname, '../db/users.json');
const articlesPath = path.resolve(__dirname, '../db/articles.json');

// ─── HELPERS ──────────────────────────────────────────────────
function readJSON(filePath) {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
}

function writeJSON(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function hashPassword(password) {
    return crypto.createHash('sha256').update(password).digest('hex');
}

function generateToken(user) {
    const secret = "collegenews_secret_2024";
    const payload = `${user.id}:${user.username}:${secret}`;
    return Buffer.from(payload).toString('base64');
}

function verifyToken(token) {
    try {
        const secret = "collegenews_secret_2024";
        const decoded = Buffer.from(token, 'base64').toString('utf-8');
        const parts = decoded.split(':');
        if (parts[2] !== secret) return null;
        return { id: parseInt(parts[0]), username: parts[1] };
    } catch {
        return null;
    }
}

// ─── AUTH CONTROLLERS ─────────────────────────────────────────

const register = (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ message: "All fields are required." });
    }

    if (username.length < 3) {
        return res.status(400).json({ message: "Username must be at least 3 characters." });
    }

    if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    const users = readJSON(usersPath);

    const emailExists = users.find(u => u.email === email);
    if (emailExists) {
        return res.status(400).json({ message: "An account with this email already exists." });
    }

    const usernameExists = users.find(u => u.username === username);
    if (usernameExists) {
        return res.status(400).json({ message: "This username is already taken." });
    }

    const newUser = {
        id: users.length + 1,
        username,
        email,
        password: hashPassword(password),
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    writeJSON(usersPath, users);

    return res.status(201).json({ message: "Account created successfully." });
};

const login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "All fields are required." });
    }

    const users = readJSON(usersPath);

    const user = users.find(u => u.email === email);
    if (!user) {
        return res.status(401).json({ message: "Invalid email or password." });
    }

    if (user.password !== hashPassword(password)) {
        return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = generateToken(user);

    return res.status(200).json({
        message: "Login successful.",
        token,
        username: user.username,
        userId: user.id
    });
};

const getMe = (req, res) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ message: "Not logged in." });
    }

    const token = authHeader.split(' ')[1];
    const user = verifyToken(token);

    if (!user) {
        return res.status(401).json({ message: "Invalid token." });
    }

    return res.status(200).json(user);
};

// ─── ARTICLE CONTROLLERS ──────────────────────────────────────

const getArticles = (req, res) => {
    const articles = readJSON(articlesPath);
    const { category, search } = req.query;

    let filtered = articles;

    if (category) {
        filtered = filtered.filter(a =>
            a.category.toLowerCase() === category.toLowerCase()
        );
    }

    if (search) {
        filtered = filtered.filter(a =>
            a.title.toLowerCase().includes(search.toLowerCase()) ||
            a.author.toLowerCase().includes(search.toLowerCase())
        );
    }

    return res.status(200).json(filtered);
};

const getArticleById = (req, res) => {
    const articles = readJSON(articlesPath);
    const article = articles.find(a => a.id === parseInt(req.params.id));

    if (!article) {
        return res.status(404).json({ message: "Article not found." });
    }

    return res.status(200).json(article);
};

const createArticle = (req, res) => {
    const { title, author, category, body } = req.body;

    if (!title || !author || !category || !body) {
        return res.status(400).json({ message: "All fields are required." });
    }

    const articles = readJSON(articlesPath);

    const newArticle = {
        id: articles.length + 1,
        title,
        author,
        time: "Just now",
        category,
        image: req.file ? `/uploads/${req.file.filename}` : "",
        body
    };

    articles.push(newArticle);
    writeJSON(articlesPath, articles);

    return res.status(201).json({ message: "Article created.", article: newArticle });
};

// ─── EXPORTS ──────────────────────────────────────────────────
module.exports = {
    register,
    login,
    getMe,
    getArticles,
    getArticleById,
    createArticle
};