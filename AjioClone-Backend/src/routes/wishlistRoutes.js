const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const wishlistModel = require('../models/wishlistModel');
const productModel  = require('../models/productModel');
const { sendSuccess } = require('../utils/responseHandler');
const AppError = require('../utils/AppError');

router.use(protect);

// GET /api/v1/wishlist — list all wishlisted products
router.get('/', async (req, res, next) => {
  try {
    const items = await wishlistModel.getWishlist(req.user.id);
    return sendSuccess(res, 200, 'Wishlist fetched', items);
  } catch (err) { next(err); }
});

// GET /api/v1/wishlist/ids — compact list of product IDs (used for heart state sync)
router.get('/ids', async (req, res, next) => {
  try {
    const ids = await wishlistModel.getWishlistProductIds(req.user.id);
    return sendSuccess(res, 200, 'Wishlist IDs fetched', ids);
  } catch (err) { next(err); }
});

// POST /api/v1/wishlist — add a product
router.post('/', async (req, res, next) => {
  try {
    const { productId } = req.body;
    if (!productId) throw new AppError('productId is required', 400);
    await wishlistModel.addToWishlist(req.user.id, productId);
    const items = await wishlistModel.getWishlist(req.user.id);
    return sendSuccess(res, 200, 'Added to wishlist', items);
  } catch (err) { next(err); }
});

// DELETE /api/v1/wishlist/:productId — remove a product
router.delete('/:productId', async (req, res, next) => {
  try {
    await wishlistModel.removeFromWishlist(req.user.id, req.params.productId);
    const items = await wishlistModel.getWishlist(req.user.id);
    return sendSuccess(res, 200, 'Removed from wishlist', items);
  } catch (err) { next(err); }
});

module.exports = router;
