
const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.resolve(__dirname, '../source/uploads'));
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });
const {
    register,
    login,
    getMe,
    getArticles,
    getArticleById,
    createArticle
} = require('../controllers/api.js');

// ─── AUTH ROUTES ──────────────────────────────────────────────
router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/auth/me', getMe);

// ─── ARTICLE ROUTES ───────────────────────────────────────────
router.get('/articles', getArticles);
router.get('/articles/:id', getArticleById);
router.post('/articles', upload.single('image'), createArticle);

module.exports = router;