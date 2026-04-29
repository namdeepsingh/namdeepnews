const express = require("express");
const path = require('path');
const routes = require('./routes/index.js');
const PORT = 4000;

const app = express();

app.use(express.json());

app.use(express.static(path.resolve(__dirname, '../../front-end/source')));
app.use('/uploads', express.static(path.resolve(__dirname, 'uploads')));

app.use('/', routes);

// This catches any server errors and prints them clearly
app.use((err, req, res, next) => {
  console.error('SERVER ERROR:', err.message);
  console.error(err.stack);
  res.status(500).json({ message: err.message });
});

app.listen(PORT, () => {
  console.log(`Server running (http://localhost:${PORT})`);
});