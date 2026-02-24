const { Router } = require('express');
const WebhookController = require('../controllers/WebhookController');

const router = Router();
const controller = new WebhookController();

router.post('/', controller.handleWebhook.bind(controller));

module.exports = router;
