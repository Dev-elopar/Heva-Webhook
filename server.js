require('dotenv').config();

const app = require('./app');
const config = require('./src/config');

app.listen(config.port, () => {
  console.log(`Webhook server listening on port ${config.port}`);
});
