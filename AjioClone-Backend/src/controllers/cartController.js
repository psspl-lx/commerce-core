const cartService = require('../services/cartService');
const { sendSuccess } = require('../utils/responseHandler');

const getCart = async (req, res, next) => {
  try {
    const cart = await cartService.getCart(req.user.id);
    return sendSuccess(res, 200, 'Cart fetched successfully', cart);
  } catch (err) { next(err); }
};

const addItem = async (req, res, next) => {
  try {
    const cart = await cartService.addItem(req.user.id, req.body);
    return sendSuccess(res, 200, 'Item added to cart', cart);
  } catch (err) { next(err); }
};

const updateItem = async (req, res, next) => {
  try {
    const cart = await cartService.updateItem(req.user.id, {
      itemId: req.params.itemId,
      quantity: req.body.quantity,
    });
    return sendSuccess(res, 200, 'Cart item updated', cart);
  } catch (err) { next(err); }
};

const removeItem = async (req, res, next) => {
  try {
    const cart = await cartService.removeItem(req.user.id, { itemId: req.params.itemId });
    return sendSuccess(res, 200, 'Item removed from cart', cart);
  } catch (err) { next(err); }
};

const clearCart = async (req, res, next) => {
  try {
    const cart = await cartService.clearCart(req.user.id);
    return sendSuccess(res, 200, 'Cart cleared', cart);
  } catch (err) { next(err); }
};

module.exports = { getCart, addItem, updateItem, removeItem, clearCart };
