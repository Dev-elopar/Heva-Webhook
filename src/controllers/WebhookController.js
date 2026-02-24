const DialogflowService = require('../services/DialogflowService');
const ClaudeService = require('../services/ClaudeService');

class WebhookController {
  constructor() {
    this._dialogflowService = new DialogflowService();
    this._claudeService = new ClaudeService();
  }

  async handleWebhook(req, res, next) {
    try {
      const dfRequest = this._dialogflowService.parseRequest(req.body);
      const userMessage = dfRequest.queryText;

      const claudeText = await this._claudeService.generateResponse(userMessage);

      const dfResponse = this._dialogflowService.buildResponse(claudeText);
      return res.json(dfResponse.toJSON());
    } catch (error) {
      next(error);
    }
  }
}

module.exports = WebhookController;
