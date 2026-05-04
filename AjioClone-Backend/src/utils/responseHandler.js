const sendSuccess = (res, statusCode, message, data = null, pagination = null) => {
  const response = {
    status: 'success',
    message,
  };
  if (data !== null) {
    response.data = data;
  }
  if (pagination !== null) {
    response.pagination = pagination;
  }
  return res.status(statusCode).json(response);
};

const sendError = (res, statusCode, message, errors = null) => {
  const response = {
    status: 'error',
    message,
  };
  if (errors) {
    response.errors = errors;
  }
  return res.status(statusCode).json(response);
};

module.exports = {
  sendSuccess,
  sendError,
};
