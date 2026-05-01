const authService = require('../services/authService');
const { sendSuccess } = require('../utils/responseHandler');

/**
 * requestOtp
 * POST /api/v1/auth/request-otp
 * Body: { mobile_number }
 * Returns: { isNewUser, otp (dev only) }
 */
exports.requestOtp = async (req, res, next) => {
  try {
    const { mobile_number } = req.body;
    const result = await authService.requestOtp(mobile_number);
    sendSuccess(res, 200, 'OTP sent successfully', result);
  } catch (error) {
    next(error);
  }
};

/**
 * verifyOtp
 * POST /api/v1/auth/verify-otp
 * Body: { mobile_number, otp, name?, gender?, email? }
 * Returns: { user, token, isNewUser }
 */
exports.verifyOtp = async (req, res, next) => {
  try {
    const { mobile_number, otp, name, gender, email } = req.body;
    const profile = { name, gender, email };
    const result = await authService.verifyOtp(mobile_number, otp, profile);
    sendSuccess(res, 200, 'Sign in successful', result);
  } catch (error) {
    next(error);
  }
};
