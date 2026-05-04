const db = require('../config/db');
const orderModel = require('../models/orderModel');
const cartModel  = require('../models/cartModel');
const AppError   = require('../utils/AppError');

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

const placeOrder = async (userId, { addressId, paymentMethod, notes }) => {
  if (!addressId) throw new AppError('addressId is required', 400);

  const addr = await orderModel.getAddressById(addressId, userId);
  if (!addr) throw new AppError('Address not found', 404);

  const { id: cartId, items } = await cartModel.getCartWithItems(userId);
  if (!items.length) throw new AppError('Your cart is empty', 400);

  const subtotal       = items.reduce((s, i) => s + Number(i.offer_price) * i.quantity, 0);
  const deliveryCharge = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
  const totalAmount    = subtotal + deliveryCharge;

  const client = await db.getClient();
  try {
    await client.query('BEGIN');

    const order = await orderModel.createOrder(client, {
      userId, addressId, subtotal, deliveryCharge, totalAmount, paymentMethod, notes,
    });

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

module.exports = { listAddresses, addAddress, editAddress, removeAddress, placeOrder, listOrders, getOrder };
