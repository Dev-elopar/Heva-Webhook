const express = require('express');
const webhookRoutes = require('./src/routes/webhookRoutes');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();

app.use(express.json());
app.use('/webhook', webhookRoutes);
app.use(errorHandler);

module.exports = app;
