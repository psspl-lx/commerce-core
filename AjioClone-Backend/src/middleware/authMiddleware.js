const jwt = require('jsonwebtoken');
const { sendError } = require('../utils/responseHandler');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // Decode token placeholder
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // req.user = await findUserById(decoded.id)
      req.user = decoded; // Placeholder

      next();
    } catch (error) {
      return sendError(res, 401, 'Not authorized, token failed');
    }
  }

  if (!token) {
    return sendError(res, 401, 'Not authorized, no token');
  }
};

module.exports = { protect };
