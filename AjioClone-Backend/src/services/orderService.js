const db = require('../config/db');
const orderModel  = require('../models/orderModel');
const cartModel   = require('../models/cartModel');
const couponModel = require('../models/couponModel');
const AppError    = require('../utils/AppError');

const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_CHARGE         = 49;

// ── Addresses ─────────────────────────────────────────────────────────────────

const listAddresses = async (userId) => {
  return orderModel.getAddresses(userId);
};

const addAddress = async (userId, body) => {
  const { fullName, mobile, addressLine1, addressLine2, city, state, pincode, addressType, isDefault } = body;
  if (!fullName || !mobile || !addressLine1 || !city || !state || !pincode)
    throw new AppError('fullName, mobile, addressLine1, city, state and pincode are required', 400);
  if (!/^\d{6}$/.test(pincode)) throw new AppError('Pincode must be 6 digits', 400);
  return orderModel.createAddress({ userId, fullName, mobile, addressLine1, addressLine2, city, state, pincode, addressType, isDefault });
};

const editAddress = async (userId, addressId, body) => {
  const { fullName, mobile, addressLine1, addressLine2, city, state, pincode, addressType, isDefault } = body;
  if (!fullName || !mobile || !addressLine1 || !city || !state || !pincode)
    throw new AppError('fullName, mobile, addressLine1, city, state and pincode are required', 400);
  const updated = await orderModel.updateAddress(addressId, userId, { fullName, mobile, addressLine1, addressLine2, city, state, pincode, addressType, isDefault });
  if (!updated) throw new AppError('Address not found', 404);
  return updated;
};

const removeAddress = async (userId, addressId) => {
  const addr = await orderModel.getAddressById(addressId, userId);
  if (!addr) throw new AppError('Address not found', 404);
  await orderModel.deleteAddress(addressId, userId);
};

// ── Checkout ──────────────────────────────────────────────────────────────────

const placeOrder = async (userId, { addressId, paymentMethod, notes, couponCode }) => {
  if (!addressId) throw new AppError('addressId is required', 400);

  const addr = await orderModel.getAddressById(addressId, userId);
  if (!addr) throw new AppError('Address not found', 404);

  const { id: cartId, items } = await cartModel.getCartWithItems(userId);
  if (!items.length) throw new AppError('Your cart is empty', 400);

  const subtotal       = items.reduce((s, i) => s + Number(i.offer_price) * i.quantity, 0);
  const deliveryCharge = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;

  // Apply coupon if provided
  let couponDiscount = 0;
  let validatedCouponCode = null;
  if (couponCode) {
    const coupon = await couponModel.findByCode(couponCode);
    if (coupon && coupon.status === 'active' && subtotal >= Number(coupon.min_order_amount)) {
      if (coupon.discount_type === 'percent') {
        couponDiscount = (subtotal * Number(coupon.discount_value)) / 100;
        if (coupon.max_discount_amount) couponDiscount = Math.min(couponDiscount, Number(coupon.max_discount_amount));
      } else {
        couponDiscount = Number(coupon.discount_value);
      }
      couponDiscount = Math.min(Math.round(couponDiscount * 100) / 100, subtotal);
      validatedCouponCode = coupon.code;
    }
  }

  const totalAmount = Math.max(0, subtotal + deliveryCharge - couponDiscount);

  const client = await db.getClient();
  try {
    await client.query('BEGIN');

    const order = await orderModel.createOrder(client, {
      userId, addressId, subtotal, deliveryCharge, totalAmount, paymentMethod, notes,
      couponCode: validatedCouponCode, couponDiscount,
    });

    // Increment coupon usage count after successful order
    if (validatedCouponCode) {
      await couponModel.incrementUsage(validatedCouponCode);
    }

    const orderItems = items.map((i) => ({
      orderId:          order.id,
      productVariantId: i.variant_id,
      productId:        i.product_id,
      productName:      i.name,
      brand:            i.brand,
      size:             i.size,
      color:            i.color,
      quantity:         i.quantity,
      unitPrice:        Number(i.offer_price),
      totalPrice:       Number(i.offer_price) * i.quantity,
      imageUrl:         i.primary_image,
      userId,
    }));
    await orderModel.createOrderItems(client, orderItems);

    await client.query(
      "UPDATE cart_items SET status='deleted', updated_at=NOW() WHERE cart_id=$1 AND status='active'",
      [cartId]
    );

    await client.query('COMMIT');
    return orderModel.getOrderById(order.id, userId);
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};

// ── Order history ─────────────────────────────────────────────────────────────

const listOrders = async (userId, query) => {
  const page  = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 20));
  const { rows, total } = await orderModel.getOrders(userId, { page, limit });
  return {
    orders: rows,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  };
};

const getOrder = async (userId, orderId) => {
  const order = await orderModel.getOrderById(orderId, userId);
  if (!order) throw new AppError('Order not found', 404);
  return order;
};

const RETURN_WINDOW_DAYS = 30;

const cancelOrder = async (userId, orderId) => {
  const order = await orderModel.getOrderById(orderId, userId);
  if (!order) throw new AppError('Order not found', 404);
  if (!['confirmed', 'processing'].includes(order.order_status))
    throw new AppError(`Order cannot be cancelled — current status is "${order.order_status}"`, 400);

  const cancelled = await orderModel.cancelOrder(orderId, userId);
  if (!cancelled) throw new AppError('Cancellation failed. Please try again.', 500);
  return cancelled;
};

const createReturn = async (userId, orderId, { reason, comment, returnType }) => {
  if (!reason) throw new AppError('Return reason is required', 400);

  const order = await orderModel.getOrderById(orderId, userId);
  if (!order) throw new AppError('Order not found', 404);
  if (order.order_status !== 'delivered')
    throw new AppError('Returns can only be requested for delivered orders', 400);

  const daysSinceDelivery = (Date.now() - new Date(order.updated_at).getTime()) / 86400000;
  if (daysSinceDelivery > RETURN_WINDOW_DAYS)
    throw new AppError(`Return window of ${RETURN_WINDOW_DAYS} days has passed`, 400);

  if (order.return_request)
    throw new AppError('A return request already exists for this order', 409);

  return orderModel.createReturn({ orderId, userId, reason, comment, returnType: returnType || 'return' });
};

module.exports = { listAddresses, addAddress, editAddress, removeAddress, placeOrder, listOrders, getOrder, cancelOrder, createReturn };
