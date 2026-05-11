const reviewModel  = require('../models/reviewModel');
const productModel = require('../models/productModel');
const AppError     = require('../utils/AppError');

const listReviews = async (productId, query) => {
  const page  = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 10));
  const [{ rows, total }, distribution] = await Promise.all([
    reviewModel.getByProduct(productId, { page, limit }),
    reviewModel.getRatingDistribution(productId),
  ]);
  return {
    reviews: rows,
    distribution,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  };
};

const submitReview = async (userId, productId, { orderId, rating, title, body }) => {
  const ratingNum = parseFloat(rating);
  if (!ratingNum || ratingNum < 1 || ratingNum > 5)
    throw new AppError('Rating must be between 1 and 5', 400);

  const existing = await reviewModel.findUserReview(productId, userId);
  if (existing) {
    // Update existing review
    const updated = await reviewModel.update(existing.id, userId, { rating: ratingNum, title, body });
    if (!updated) throw new AppError('Failed to update review', 500);
    return updated;
  }

  return reviewModel.create({ productId, userId, orderId: orderId || null, rating: ratingNum, title, body });
};

module.exports = { listReviews, submitReview };
