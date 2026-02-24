class DialogflowRequest {
  constructor(body) {
    this._body = body;
    this._queryResult = body.queryResult || {};
  }

  get session() {
    return this._body.session || '';
  }

  get queryText() {
    return this._queryResult.queryText || '';
  }

  get parameters() {
    return this._queryResult.parameters || {};
  }

  get intentName() {
    return this._queryResult.intent?.displayName || '';
  }

  get languageCode() {
    return this._queryResult.languageCode || 'en';
  }

  get outputContexts() {
    return this._queryResult.outputContexts || [];
  }
}

module.exports = DialogflowRequest;
