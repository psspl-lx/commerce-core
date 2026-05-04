const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { sendSuccess } = require('../utils/responseHandler');
const userModel = require('../models/userModel');
const AppError = require('../utils/AppError');

router.use(protect);

router.get('/profile', async (req, res, next) => {
  try {
    const user = await userModel.findUserById(req.user.id);
    if (!user) throw new AppError('User not found', 404);
    return sendSuccess(res, 200, 'Profile fetched', user);
  } catch (err) { next(err); }
});

router.put('/profile', async (req, res, next) => {
  try {
    const { name, gender, email } = req.body;
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      throw new AppError('Invalid email address', 400);
    const user = await userModel.updateProfile(req.user.id, { name, gender, email });
    return sendSuccess(res, 200, 'Profile updated', user);
  } catch (err) { next(err); }
});

module.exports = router;
