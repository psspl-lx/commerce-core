const reviewService = require('../services/reviewService');
const { sendSuccess } = require('../utils/responseHandler');

const getReviews = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const result = await reviewService.listReviews(productId, req.query);
    sendSuccess(
      res, 200, 'Reviews fetched',
      { reviews: result.reviews, distribution: result.distribution },
      result.pagination
    );
  } catch (err) { next(err); }
};

const submitReview = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const review = await reviewService.submitReview(req.user.id, productId, req.body);
    sendSuccess(res, 201, 'Review submitted', review);
  } catch (err) { next(err); }
};

module.exports = { getReviews, submitReview };
