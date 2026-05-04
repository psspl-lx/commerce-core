const jwt = require('jsonwebtoken');
const { sendError } = require('../utils/responseHandler');
const userModel = require('../models/userModel');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // Decode token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Fetch fresh user from database
      const user = await userModel.findUserById(decoded.id);
      
      if (!user || user.status !== 'active') {
        return sendError(res, 401, 'Not authorized, user not found or inactive');
      }

      req.user = user;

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
