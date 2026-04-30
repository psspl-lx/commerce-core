const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

// Define cart routes here
// router.use(protect);
// router.get('/', cartController.getCart);
// router.post('/', cartController.addToCart);

module.exports = router;
