const logger = require('../utils/logger');
const { sendError } = require('../utils/responseHandler');

const errorMiddleware = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  if (statusCode >= 500) {
    logger.error(message, { stack: err.stack });
  }

  // Never expose stack traces to clients — 4xx are user errors, 5xx use a generic message
  const clientMessage = statusCode >= 500 ? 'An unexpected error occurred. Please try again later.' : message;
  sendError(res, statusCode, clientMessage);
};

module.exports = errorMiddleware;
