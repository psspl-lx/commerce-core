const express = require('express');
const router = express.Router();
const couponController = require('../controllers/couponController');

// Public — no auth required, cart subtotal passed in body
router.post('/validate', couponController.validateCoupon);

module.exports = router;
