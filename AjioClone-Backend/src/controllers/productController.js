const productService = require('../services/productService');
const { sendSuccess } = require('../utils/responseHandler');

const getProducts = async (req, res, next) => {
  try {
    const { products, pagination } = await productService.listProducts(req.query);
    return sendSuccess(res, 200, 'Products fetched successfully', products, pagination);
  } catch (err) {
    next(err);
  }
};

const getProductFilters = async (req, res, next) => {
  try {
    const filters = await productService.getFiltersForCategory(req.query.category);
    return sendSuccess(res, 200, 'Filters fetched successfully', filters);
  } catch (err) {
    next(err);
  }
};

const getProductBySlug = async (req, res, next) => {
  try {
    const product = await productService.getProductDetail(req.params.slug);
    return sendSuccess(res, 200, 'Product fetched successfully', product);
  } catch (err) {
    next(err);
  }
};

module.exports = { getProducts, getProductFilters, getProductBySlug };
