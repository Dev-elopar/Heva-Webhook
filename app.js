const path = require('path');
const express = require('express');
const cors = require('cors');
const chatRoutes = require('./src/routes/chatRoutes');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/chat', chatRoutes);

// Serve static assets (chatbot.png, etc.)
app.use(express.static(path.join(__dirname, 'client', 'public')));

// Serve Vue production build
app.use(express.static(path.join(__dirname, 'client', 'dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'dist', 'index.html'));
});

app.use(errorHandler);

module.exports = app;
