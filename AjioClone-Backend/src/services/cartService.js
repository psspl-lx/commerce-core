const cartModel = require('../models/cartModel');
const productModel = require('../models/productModel');
const AppError = require('../utils/AppError');

const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_CHARGE = 49;

const computeTotals = (items) => {
  const subtotal = items.reduce((sum, item) => sum + Number(item.offer_price) * item.quantity, 0);
  const savings   = items.reduce((sum, item) => sum + (Number(item.base_price) - Number(item.offer_price)) * item.quantity, 0);
  const delivery  = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
  const total     = subtotal + delivery;
  return { subtotal, savings, delivery, total, freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD };
};

const getCart = async (userId) => {
  const { id, items } = await cartModel.getCartWithItems(userId);
  const totals = computeTotals(items);
  return { cartId: id, items, totals, itemCount: items.reduce((s, i) => s + i.quantity, 0) };
};

const addItem = async (userId, { productVariantId, quantity = 1 }) => {
  if (!productVariantId) throw new AppError('productVariantId is required', 400);
  const qty = parseInt(quantity, 10);
  if (isNaN(qty) || qty < 1 || qty > 10) throw new AppError('Quantity must be between 1 and 10', 400);

  // Validate variant + check stock
  const variantResult = await require('../config/db').query(
    `SELECT pv.id, pv.stock_qty, p.offer_price FROM product_variants pv
     JOIN products p ON p.id = pv.product_id
     WHERE pv.id = $1 AND pv.status = 'active' AND p.status = 'active'`,
    [productVariantId]
  );
  if (!variantResult.rows.length) throw new AppError('Product variant not found', 404);
  const variant = variantResult.rows[0];
  if (variant.stock_qty === 0) throw new AppError('This variant is out of stock', 400);

  const cart = await cartModel.getOrCreateCart(userId);
  await cartModel.upsertCartItem({
    cartId: cart.id,
    variantId: productVariantId,
    quantity: qty,
    price: variant.offer_price,
    userId,
  });
  return getCart(userId);
};

const updateItem = async (userId, { itemId, quantity }) => {
  const qty = parseInt(quantity, 10);
  if (isNaN(qty) || qty < 1 || qty > 10) throw new AppError('Quantity must be between 1 and 10', 400);
  const { id: cartId } = await cartModel.getOrCreateCart(userId);
  await cartModel.updateCartItemQty({ itemId, cartId, quantity: qty });
  return getCart(userId);
};

const removeItem = async (userId, { itemId }) => {
  const { id: cartId } = await cartModel.getOrCreateCart(userId);
  await cartModel.removeCartItem({ itemId, cartId });
  return getCart(userId);
};

const clearCart = async (userId) => {
  const { id: cartId } = await cartModel.getOrCreateCart(userId);
  if (cartId) await cartModel.clearCart(cartId);
  return getCart(userId);
};

module.exports = { getCart, addItem, updateItem, removeItem, clearCart };
