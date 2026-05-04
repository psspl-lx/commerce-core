const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

// NOTE: /tree must be registered BEFORE /:slug to avoid slug matching 'tree'
router.get('/tree', categoryController.getCategoryTree);
router.get('/', categoryController.getCategories);
router.get('/:slug', categoryController.getCategoryBySlug);

module.exports = router;
