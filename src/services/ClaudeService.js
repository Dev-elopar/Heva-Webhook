const Anthropic = require('@anthropic-ai/sdk');
const config = require('../config');

class ClaudeService {
  constructor() {
    this._client = new Anthropic({ apiKey: config.anthropicApiKey });
    this._model = config.claudeModel;
    this._maxTokens = config.claudeMaxTokens;
    this._systemPrompt = config.claudeSystemPrompt;
  }

  async generateResponse(userMessage) {
    const message = await this._client.messages.create({
      model: this._model,
      max_tokens: this._maxTokens,
      system: this._systemPrompt,
      messages: [{ role: 'user', content: userMessage }],
    });

    const textBlock = message.content.find((block) => block.type === 'text');
    if (!textBlock) {
      throw new Error('Claude returned no text content');
    }

    return textBlock.text;
  }
}

module.exports = ClaudeService;
