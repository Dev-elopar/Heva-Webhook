class ChatRequest {
  constructor(body) {
    this._message = (body.message || '').trim();
  }

  get message() {
    return this._message;
  }

  get isValid() {
    return this._message.length > 0;
  }
}

module.exports = ChatRequest;
