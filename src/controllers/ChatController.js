const ChatService = require('../services/ChatService');
const ClaudeService = require('../services/ClaudeService');

class ChatController {
  constructor() {
    this._chatService = new ChatService();
    this._claudeService = new ClaudeService();
  }

  async handleMessage(req, res, next) {
    try {
      const chatRequest = this._chatService.parseRequest(req.body);

      const claudeText = await this._claudeService.generateResponse(
        chatRequest.message
      );

      const chatResponse = this._chatService.buildResponse(claudeText);
      return res.json(chatResponse.toJSON());
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ChatController;
