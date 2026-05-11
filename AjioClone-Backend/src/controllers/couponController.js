const couponService = require('../services/couponService');
const { sendSuccess, sendError } = require('../utils/responseHandler');

const validateCoupon = async (req, res, next) => {
  try {
    const { code, subtotal } = req.body;
    const result = await couponService.validateCoupon(code, subtotal);
    sendSuccess(res, 200, 'Coupon applied successfully', result);
  } catch (err) {
    next(err);
  }
};

module.exports = { validateCoupon };
