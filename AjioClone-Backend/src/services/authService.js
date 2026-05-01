const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');
const AppError = require('../utils/AppError');

// In-memory OTP cache for mock implementation
// Format: Map<mobileNumber, { otp: string, expiresAt: number }>
const otpCache = new Map();

// Dev-only: hardcoded bypass OTP for testing
const DEV_OTP = '1234';

/**
 * requestOtp
 * Checks if the user exists, generates & stores OTP, returns isNewUser flag.
 *
 * @param {string} mobileNumber
 * @returns {{ isNewUser: boolean, otp: string }} — otp returned for dev only
 */
const requestOtp = async (mobileNumber) => {
  if (!mobileNumber || mobileNumber.length < 10) {
    throw new AppError('Please provide a valid 10-digit mobile number', 400);
  }

  // Check whether this is a new or existing user
  const existingUser = await userModel.findUserByMobile(mobileNumber);
  const isNewUser = !existingUser;

  // Generate a random 4-digit OTP
  const otp = Math.floor(1000 + Math.random() * 9000).toString();

  // Store in cache with 5-minute TTL
  otpCache.set(mobileNumber, {
    otp,
    expiresAt: Date.now() + 5 * 60 * 1000,
  });

  console.log(`[DEV OTP] Mobile: ${mobileNumber} | OTP: ${otp} | New User: ${isNewUser}`);

  // Return OTP in response for dev/testing — remove in production
  return { isNewUser, otp };
};

/**
 * verifyOtp
 * Validates OTP. For new users, creates account with provided profile fields.
 * For existing users, retrieves the user.
 * Returns user + JWT token.
 *
 * @param {string} mobileNumber
 * @param {string} otp
 * @param {object} profile - { name, gender, email } — required for new users
 */
const verifyOtp = async (mobileNumber, otp, profile = {}) => {
  if (!mobileNumber || !otp) {
    throw new AppError('Please provide mobile number and OTP', 400);
  }

  // Dev bypass: OTP '1234' always passes
  const isDevBypass = otp === DEV_OTP;

  if (!isDevBypass) {
    const cachedData = otpCache.get(mobileNumber);

    if (!cachedData) {
      throw new AppError('OTP expired or not requested. Please request a new OTP.', 400);
    }

    if (Date.now() > cachedData.expiresAt) {
      otpCache.delete(mobileNumber);
      throw new AppError('OTP has expired. Please request a new OTP.', 400);
    }

    if (cachedData.otp !== otp) {
      throw new AppError('Incorrect OTP entered. Please try again.', 401);
    }
  }

  // Clear OTP from cache after successful validation
  otpCache.delete(mobileNumber);

  // Find or create user
  let user = await userModel.findUserByMobile(mobileNumber);
  let isNewUser = false;

  if (!user) {
    // New user: create with provided profile fields
    const { name = null, gender = null, email = null } = profile;
    user = await userModel.createUserWithMobile(mobileNumber, { name, gender, email });
    isNewUser = true;
  }

  if (user.status !== 'active') {
    throw new AppError('Your account has been disabled. Please contact support.', 403);
  }

  // Remove sensitive fields
  delete user.password_hash;

  // Generate JWT
  const token = generateToken(user.id);

  return { user, token, isNewUser };
};

/**
 * generateToken — creates a signed JWT for the given user ID
 * @param {string} id — user UUID
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

module.exports = {
  requestOtp,
  verifyOtp,
};
