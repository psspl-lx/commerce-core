const db = require('../config/db');

/**
 * Create a new user with mobile number + optional profile fields.
 * Called during OTP verification for new users.
 *
 * @param {string} mobileNumber
 * @param {object} profile - { name, gender, email } — all optional
 */
const createUserWithMobile = async (mobileNumber, profile = {}) => {
  const { name = null, gender = null, email = null } = profile;
  const result = await db.query(
    `INSERT INTO users (mobile_number, name, gender, email)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, gender, mobile_number, status, created_at, updated_at`,
    [mobileNumber, name, gender, email]
  );
  return result.rows[0];
};

// Create a user with full details (for legacy or complete profile)
const createUser = async (name, email, passwordHash, mobileNumber = null) => {
  const result = await db.query(
    `INSERT INTO users (name, email, password_hash, mobile_number) 
     VALUES ($1, $2, $3, $4) 
     RETURNING id, name, email, mobile_number, status, created_at, updated_at`,
    [name, email, passwordHash, mobileNumber]
  );
  return result.rows[0];
};

const findUserByEmail = async (email) => {
  const result = await db.query(
    `SELECT id, name, email, mobile_number, password_hash, status, created_at, updated_at 
     FROM users WHERE email = $1`,
    [email]
  );
  return result.rows[0];
};

const findUserByMobile = async (mobileNumber) => {
  const result = await db.query(
    `SELECT id, name, email, gender, mobile_number, password_hash, status, created_at, updated_at
     FROM users WHERE mobile_number = $1`,
    [mobileNumber]
  );
  return result.rows[0];
};

const findUserById = async (id) => {
  const result = await db.query(
    `SELECT id, name, email, mobile_number, status, created_at, updated_at 
     FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0];
};

const updateProfile = async (id, { name, gender, email }) => {
  const result = await db.query(
    `UPDATE users
     SET name = COALESCE($1, name),
         gender = COALESCE($2, gender),
         email = COALESCE($3, email),
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $4
     RETURNING id, name, email, gender, mobile_number, status, created_at, updated_at`,
    [name || null, gender || null, email || null, id]
  );
  return result.rows[0];
};

module.exports = {
  createUserWithMobile,
  createUser,
  findUserByEmail,
  findUserByMobile,
  findUserById,
  updateProfile
};
