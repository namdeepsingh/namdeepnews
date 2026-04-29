const express = require('express');
const path = require('path');

const router = express.Router();
const apiRoutes = require('./api.js');

router.get('/', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../../../front-end/source', 'index.html'));
});

router.get('/article.html', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../../../front-end/source', 'article.html'));
});

router.use('/api', apiRoutes);

module.exports = router;