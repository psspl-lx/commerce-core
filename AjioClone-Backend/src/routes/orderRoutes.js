const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

// Define order routes here
// router.use(protect);
// router.post('/', orderController.createOrder);
// router.get('/', orderController.getUserOrders);

module.exports = router;
