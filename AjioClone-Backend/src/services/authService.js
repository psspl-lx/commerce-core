const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');
const AppError = require('../utils/AppError');

// In-memory OTP cache for mock implementation
// Format: Map<mobileNumber, { otp: string, expiresAt: number }>
const otpCache = new Map();

const requestOtp = async (mobileNumber) => {
  if (!mobileNumber || mobileNumber.length < 10) {
    throw new AppError('Please provide a valid mobile number', 400);
  }

  // Generate a mock 4-digit OTP
  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  
  // Store in cache for 5 minutes
  otpCache.set(mobileNumber, {
    otp,
    expiresAt: Date.now() + 5 * 60 * 1000
  });

  // Log to console for development purposes
  console.log(`[DEV OTP] Mobile: ${mobileNumber}, OTP: ${otp}`);

  return { message: 'OTP sent successfully', otp }; // Return OTP for easy testing
};

const verifyOtp = async (mobileNumber, otp) => {
  if (!mobileNumber || !otp) {
    throw new AppError('Please provide mobile number and OTP', 400);
  }

  const cachedData = otpCache.get(mobileNumber);
  if (!cachedData) {
    throw new AppError('OTP expired or not requested', 400);
  }

  if (Date.now() > cachedData.expiresAt) {
    otpCache.delete(mobileNumber);
    throw new AppError('OTP has expired', 400);
  }

  if (cachedData.otp !== otp) {
    throw new AppError('Invalid OTP', 401);
  }

  // OTP is valid, clear from cache
  otpCache.delete(mobileNumber);

  // Check if user exists
  let user = await userModel.findUserByMobile(mobileNumber);
  let isNewUser = false;

  if (!user) {
    // Register new user
    user = await userModel.createUserWithMobile(mobileNumber);
    isNewUser = true;
  }

  if (user.status !== 'active') {
    throw new AppError('User account is disabled', 403);
  }

  // Generate token
  const token = generateToken(user.id);
  
  if (user.password_hash) {
    delete user.password_hash;
  }

  return { user, token, isNewUser };
};

// Helper function to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
};

module.exports = {
  requestOtp,
  verifyOtp,
};
