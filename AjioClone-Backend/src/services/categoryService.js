const categoryModel = require('../models/categoryModel');
const AppError = require('../utils/AppError');

const listCategories = async ({ page = 1, limit = 20, parentId } = {}) => {
  const parsedPage = Math.max(1, parseInt(page, 10) || 1);
  const parsedLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));
  const { rows, total } = await categoryModel.getAllCategories({
    page: parsedPage,
    limit: parsedLimit,
    parentId: parentId || null,
  });
  return {
    categories: rows,
    pagination: {
      page: parsedPage,
      limit: parsedLimit,
      total,
      totalPages: Math.ceil(total / parsedLimit),
    },
  };
};

const getCategoryTree = async () => {
  const roots = await categoryModel.getRootCategories();
  const tree = await Promise.all(
    roots.map(async (root) => {
      const children = await categoryModel.getChildCategories(root.id);
      return { ...root, children };
    })
  );
  return tree;
};

const getCategoryBySlug = async (slug) => {
  const category = await categoryModel.getCategoryBySlug(slug);
  if (!category) {
    throw new AppError(`Category '${slug}' not found`, 404);
  }
  const children = await categoryModel.getChildCategories(category.id);
  return { ...category, children };
};

module.exports = { listCategories, getCategoryTree, getCategoryBySlug };
