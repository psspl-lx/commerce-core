const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

// Address management
router.get('/addresses',                orderController.getAddresses);
router.post('/addresses',               orderController.addAddress);
router.put('/addresses/:addressId',     orderController.updateAddress);
router.delete('/addresses/:addressId',  orderController.deleteAddress);

// Orders
router.post('/',                            orderController.placeOrder);
router.get('/',                             orderController.getOrders);
router.get('/:orderId',                     orderController.getOrder);
router.patch('/:orderId/cancel',            orderController.cancelOrder);
router.post('/:orderId/returns',            orderController.createReturn);

module.exports = router;
