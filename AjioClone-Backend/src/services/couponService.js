const couponModel = require('../models/couponModel');
const AppError    = require('../utils/AppError');

const validateCoupon = async (code, subtotal) => {
  if (!code || !String(code).trim()) throw new AppError('Coupon code is required', 400);
  const amount = parseFloat(subtotal);
  if (!amount || amount <= 0) throw new AppError('Invalid cart total', 400);

  const coupon = await couponModel.findByCode(code.trim());
  if (!coupon)                      throw new AppError('Invalid coupon code', 404);
  if (coupon.status !== 'active')   throw new AppError('This coupon is no longer active', 400);
  if (coupon.expiry_date && new Date(coupon.expiry_date) < new Date())
    throw new AppError('This coupon has expired', 400);
  if (coupon.usage_limit && coupon.usage_count >= coupon.usage_limit)
    throw new AppError('This coupon has reached its usage limit', 400);
  if (amount < Number(coupon.min_order_amount))
    throw new AppError(
      `Minimum order of ₹${Number(coupon.min_order_amount).toLocaleString('en-IN')} required for this coupon`,
      400
    );

  let discountAmount;
  if (coupon.discount_type === 'percent') {
    discountAmount = (amount * Number(coupon.discount_value)) / 100;
    if (coupon.max_discount_amount) {
      discountAmount = Math.min(discountAmount, Number(coupon.max_discount_amount));
    }
  } else {
    discountAmount = Number(coupon.discount_value);
  }

  discountAmount = Math.min(Math.round(discountAmount * 100) / 100, amount);

  return {
    code:           coupon.code,
    discount_type:  coupon.discount_type,
    discount_value: Number(coupon.discount_value),
    discount_amount: discountAmount,
    description:    coupon.description,
  };
};

module.exports = { validateCoupon };
