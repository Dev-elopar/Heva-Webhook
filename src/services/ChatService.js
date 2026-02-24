const ChatRequest = require('../models/ChatRequest');
const ChatResponse = require('../models/ChatResponse');

class ChatService {
  parseRequest(requestBody) {
    const chatRequest = new ChatRequest(requestBody);

    if (!chatRequest.isValid) {
      throw new Error('Message is required');
    }

    return chatRequest;
  }

  buildResponse(replyText) {
    return new ChatResponse(replyText);
  }
}

module.exports = ChatService;
