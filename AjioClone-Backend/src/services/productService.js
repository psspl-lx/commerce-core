const productModel = require('../models/productModel');
const AppError = require('../utils/AppError');

const MAX_LIMIT = 100;
const DEFAULT_LIMIT = 20;

const listProducts = async (query) => {
  const page  = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(MAX_LIMIT, Math.max(1, parseInt(query.limit, 10) || DEFAULT_LIMIT));

  const { rows, total } = await productModel.getProducts({
    page, limit,
    category:  query.category  || null,
    brand:     query.brand     || null,
    minPrice:  query.min_price !== undefined ? query.min_price : null,
    maxPrice:  query.max_price !== undefined ? query.max_price : null,
    sort:      query.sort      || 'relevance',
    search:    query.search    || null,
    inStock:   query.in_stock  || null,
    color:     query.color     || null,
    discount:  query.discount  !== undefined ? query.discount : null,
  });

  return {
    products: rows,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  };
};

const getProductDetail = async (slug) => {
  const product = await productModel.getProductBySlug(slug);
  if (!product) throw new AppError(`Product '${slug}' not found`, 404);
  return product;
};

const getFiltersForCategory = async (categorySlug) => {
  return productModel.getProductFilters(categorySlug || null);
};

module.exports = { listProducts, getProductDetail, getFiltersForCategory };
