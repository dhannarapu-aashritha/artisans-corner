const express = require('express');
const { addOrderItems, getOrderById, updateOrderToPaid, getMyOrders, createPaymentIntent, getOrders } = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(protect, addOrderItems);
router.route('/all').get(protect, admin, getOrders);
router.route('/create-payment-intent').post(protect, createPaymentIntent);
router.route('/myorders').get(protect, getMyOrders);
router.route('/:id').get(protect, getOrderById);
router.route('/:id/pay').put(protect, updateOrderToPaid);

module.exports = router;
