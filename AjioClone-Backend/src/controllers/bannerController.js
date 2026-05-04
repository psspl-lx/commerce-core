const bannerService = require('../services/bannerService');
const { sendSuccess } = require('../utils/responseHandler');

const getBanners = async (req, res, next) => {
  try {
    const { type } = req.query;
    const banners = await bannerService.getActiveBanners(type);
    return sendSuccess(res, 200, 'Banners fetched successfully', banners);
  } catch (err) {
    next(err);
  }
};

module.exports = { getBanners };
