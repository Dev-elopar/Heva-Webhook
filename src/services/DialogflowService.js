const DialogflowRequest = require('../models/DialogflowRequest');
const DialogflowResponse = require('../models/DialogflowResponse');

class DialogflowService {
  parseRequest(requestBody) {
    const dfRequest = new DialogflowRequest(requestBody);

    if (!dfRequest.queryText) {
      throw new Error('No queryText found in Dialogflow request');
    }

    return dfRequest;
  }

  buildResponse(responseText) {
    const dfResponse = new DialogflowResponse(responseText);
    dfResponse.addTextMessage(responseText);
    return dfResponse;
  }

  buildErrorResponse(errorMessage) {
    return new DialogflowResponse(
      errorMessage || 'Sorry, I encountered an error processing your request.'
    );
  }
}

module.exports = DialogflowService;
