const authService = require('../services/authService');
const { sendSuccess } = require('../utils/responseHandler');

exports.requestOtp = async (req, res, next) => {
  try {
    const { mobile_number } = req.body;
    const result = await authService.requestOtp(mobile_number);
    sendSuccess(res, 200, 'OTP sent successfully', result);
  } catch (error) {
    next(error);
  }
};

exports.verifyOtp = async (req, res, next) => {
  try {
    const { mobile_number, otp } = req.body;
    const result = await authService.verifyOtp(mobile_number, otp);
    sendSuccess(res, 200, 'OTP verified successfully', result);
  } catch (error) {
    next(error);
  }
};
