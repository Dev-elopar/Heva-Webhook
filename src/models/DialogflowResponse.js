class DialogflowResponse {
  constructor(text) {
    this._fulfillmentText = text;
    this._fulfillmentMessages = [];
    this._outputContexts = [];
  }

  addTextMessage(text) {
    this._fulfillmentMessages.push({
      text: { text: [text] },
    });
    return this;
  }

  addOutputContext(context) {
    this._outputContexts.push(context);
    return this;
  }

  toJSON() {
    const response = {
      fulfillmentText: this._fulfillmentText,
    };

    if (this._fulfillmentMessages.length > 0) {
      response.fulfillmentMessages = this._fulfillmentMessages;
    }

    if (this._outputContexts.length > 0) {
      response.outputContexts = this._outputContexts;
    }

    return response;
  }
}

module.exports = DialogflowResponse;
