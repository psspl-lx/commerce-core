const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// NOTE: /filters must be before /:slug to avoid slug matching 'filters'
router.get('/filters', productController.getProductFilters);
router.get('/', productController.getProducts);
router.get('/:slug', productController.getProductBySlug);

module.exports = router;
