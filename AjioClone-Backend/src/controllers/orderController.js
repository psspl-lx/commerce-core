const orderService = require('../services/orderService');
const { sendSuccess } = require('../utils/responseHandler');

// ── Addresses ─────────────────────────────────────────────────────────────────

const getAddresses = async (req, res, next) => {
  try {
    const addresses = await orderService.listAddresses(req.user.id);
    return sendSuccess(res, 200, 'Addresses fetched', addresses);
  } catch (err) { next(err); }
};

const addAddress = async (req, res, next) => {
  try {
    const address = await orderService.addAddress(req.user.id, req.body);
    return sendSuccess(res, 201, 'Address added', address);
  } catch (err) { next(err); }
};

const updateAddress = async (req, res, next) => {
  try {
    const address = await orderService.editAddress(req.user.id, req.params.addressId, req.body);
    return sendSuccess(res, 200, 'Address updated', address);
  } catch (err) { next(err); }
};

const deleteAddress = async (req, res, next) => {
  try {
    await orderService.removeAddress(req.user.id, req.params.addressId);
    return sendSuccess(res, 200, 'Address deleted', null);
  } catch (err) { next(err); }
};

// ── Orders ─────────────────────────────────────────────────────────────────────

const placeOrder = async (req, res, next) => {
  try {
    const order = await orderService.placeOrder(req.user.id, req.body);
    return sendSuccess(res, 201, 'Order placed successfully', order);
  } catch (err) { next(err); }
};

const getOrders = async (req, res, next) => {
  try {
    const { orders, pagination } = await orderService.listOrders(req.user.id, req.query);
    return sendSuccess(res, 200, 'Orders fetched', orders, pagination);
  } catch (err) { next(err); }
};

const getOrder = async (req, res, next) => {
  try {
    const order = await orderService.getOrder(req.user.id, req.params.orderId);
    return sendSuccess(res, 200, 'Order fetched', order);
  } catch (err) { next(err); }
};

const cancelOrder = async (req, res, next) => {
  try {
    const order = await orderService.cancelOrder(req.user.id, req.params.orderId);
    return sendSuccess(res, 200, 'Order cancelled successfully', order);
  } catch (err) { next(err); }
};

const createReturn = async (req, res, next) => {
  try {
    const result = await orderService.createReturn(req.user.id, req.params.orderId, req.body);
    return sendSuccess(res, 201, 'Return request submitted', result);
  } catch (err) { next(err); }
};

module.exports = { getAddresses, addAddress, updateAddress, deleteAddress, placeOrder, getOrders, getOrder, cancelOrder, createReturn };
