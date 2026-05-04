const categoryService = require('../services/categoryService');
const { sendSuccess, sendError } = require('../utils/responseHandler');

const getCategories = async (req, res, next) => {
  try {
    const { page, limit, parent_id } = req.query;
    const result = await categoryService.listCategories({ page, limit, parentId: parent_id });
    return sendSuccess(res, 200, 'Categories fetched successfully', result.categories, result.pagination);
  } catch (err) {
    next(err);
  }
};

const getCategoryTree = async (req, res, next) => {
  try {
    const tree = await categoryService.getCategoryTree();
    return sendSuccess(res, 200, 'Category tree fetched successfully', tree);
  } catch (err) {
    next(err);
  }
};

const getCategoryBySlug = async (req, res, next) => {
  try {
    const category = await categoryService.getCategoryBySlug(req.params.slug);
    return sendSuccess(res, 200, 'Category fetched successfully', category);
  } catch (err) {
    next(err);
  }
};

module.exports = { getCategories, getCategoryTree, getCategoryBySlug };
