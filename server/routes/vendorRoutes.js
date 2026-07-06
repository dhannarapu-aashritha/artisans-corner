const express = require('express');
const { createOrUpdateStore, getMyStore, getVendorAnalytics, getVendorById, getVendors } = require('../controllers/vendorController');
const { protect, vendor, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .post(protect, createOrUpdateStore);

router.route('/all')
  .get(protect, admin, getVendors);

router.route('/my-store')
  .get(protect, vendor, getMyStore);

router.route('/analytics')
  .get(protect, vendor, getVendorAnalytics);

router.route('/:id')
  .get(getVendorById);

module.exports = router;
