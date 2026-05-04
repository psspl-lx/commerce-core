const bannerModel = require('../models/bannerModel');

const getActiveBanners = async (type) => {
  const validTypes = ['hero', 'strip', 'sidebar', null, undefined];
  const normalised = type || null;
  if (type && !validTypes.includes(type)) {
    return [];
  }
  return bannerModel.getActiveBanners(normalised);
};

const listAllBanners = async ({ page = 1, limit = 20 } = {}) => {
  const parsedPage = Math.max(1, parseInt(page, 10) || 1);
  const parsedLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));
  const { rows, total } = await bannerModel.getAllBanners({ page: parsedPage, limit: parsedLimit });
  return {
    banners: rows,
    pagination: {
      page: parsedPage,
      limit: parsedLimit,
      total,
      totalPages: Math.ceil(total / parsedLimit),
    },
  };
};

module.exports = { getActiveBanners, listAllBanners };
