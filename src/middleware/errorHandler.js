const DialogflowService = require('../services/DialogflowService');

function errorHandler(err, req, res, _next) {
  console.error(`[Webhook Error] ${err.message}`, err.stack);

  const dialogflowService = new DialogflowService();
  const errorResponse = dialogflowService.buildErrorResponse(
    'I apologize, but I am temporarily unable to process your request. Please try again.'
  );

  // Return 200 intentionally — Dialogflow treats non-2xx as webhook failure
  // and falls back to the intent's static response. Returning 200 with our
  // own message keeps control of the user experience.
  res.status(200).json(errorResponse.toJSON());
}

module.exports = errorHandler;
