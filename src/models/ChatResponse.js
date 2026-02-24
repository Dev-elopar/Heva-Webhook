class ChatResponse {
  constructor(reply) {
    this._reply = reply;
  }

  get reply() {
    return this._reply;
  }

  toJSON() {
    return { reply: this._reply };
  }
}

module.exports = ChatResponse;
