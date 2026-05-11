const express = require('express');
const router  = express.Router({ mergeParams: true }); // inherit :productId
const reviewController = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.get('/',  reviewController.getReviews);              // public
router.post('/', protect, reviewController.submitReview);   // auth required

module.exports = router;
