const { Router } = require('express');
const ChatController = require('../controllers/ChatController');

const router = Router();
const controller = new ChatController();

router.post('/', controller.handleMessage.bind(controller));

module.exports = router;
