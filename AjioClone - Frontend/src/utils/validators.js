/**
 * Form validation utilities
 * Pure functions — no side effects, no external dependencies.
 */

// ─── Field Validators ────────────────────────────────────────────────────────

/**
 * Validates an email address format.
 * @param {string} email
 * @returns {string|null} error message or null if valid
 */
export const validateEmail = (email) => {
  if (!email || email.trim() === '') return 'Email is required.';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) return 'Please enter a valid email address.';
  return null;
};

/**
 * Validates a password meets minimum security requirements.
 * @param {string} password
 * @returns {string|null} error message or null if valid
 */
export const validatePassword = (password) => {
  if (!password) return 'Password is required.';
  if (password.length < 8) return 'Password must be at least 8 characters.';
  if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter.';
  if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter.';
  if (!/\d/.test(password)) return 'Password must contain at least one number.';
  return null;
};

/**
 * Validates that two passwords match.
 * @param {string} password
 * @param {string} confirmPassword
 * @returns {string|null}
 */
export const validatePasswordMatch = (password, confirmPassword) => {
  if (!confirmPassword) return 'Please confirm your password.';
  if (password !== confirmPassword) return 'Passwords do not match.';
  return null;
};

/**
 * Validates a required text field.
 * @param {string} value
 * @param {string} fieldName
 * @param {{ min?: number, max?: number }} options
 * @returns {string|null}
 */
export const validateRequired = (value, fieldName = 'This field', options = {}) => {
  if (!value || value.toString().trim() === '') return `${fieldName} is required.`;
  if (options.min && value.toString().trim().length < options.min)
    return `${fieldName} must be at least ${options.min} characters.`;
  if (options.max && value.toString().trim().length > options.max)
    return `${fieldName} must not exceed ${options.max} characters.`;
  return null;
};

/**
 * Validates a phone number (basic 10-digit Indian format).
 * @param {string} phone
 * @returns {string|null}
 */
export const validatePhone = (phone) => {
  if (!phone) return 'Phone number is required.';
  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phoneRegex.test(phone.replace(/\s+/g, '')))
    return 'Please enter a valid 10-digit mobile number.';
  return null;
};

/**
 * Validates a PIN code (6-digit Indian postal code).
 * @param {string} pinCode
 * @returns {string|null}
 */
export const validatePinCode = (pinCode) => {
  if (!pinCode) return 'PIN code is required.';
  const pinRegex = /^[1-9][0-9]{5}$/;
  if (!pinRegex.test(pinCode)) return 'Please enter a valid 6-digit PIN code.';
  return null;
};

// ─── Form-Level Validators ───────────────────────────────────────────────────

/**
 * Validates the login form.
 * @param {{ email: string, password: string }} fields
 * @returns {{ email?: string, password?: string }}
 */
export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  if (!password) errors.password = 'Password is required.';
  return errors;
};

/**
 * Validates the registration form.
 * @param {{ name: string, email: string, password: string, confirmPassword: string }} fields
 * @returns {{ name?: string, email?: string, password?: string, confirmPassword?: string }}
 */
export const validateRegisterForm = ({ name, email, password, confirmPassword }) => {
  const errors = {};
  const nameError = validateRequired(name, 'Full name', { min: 2, max: 50 });
  if (nameError) errors.name = nameError;
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  const passwordError = validatePassword(password);
  if (passwordError) errors.password = passwordError;
  const confirmError = validatePasswordMatch(password, confirmPassword);
  if (confirmError) errors.confirmPassword = confirmError;
  return errors;
};

/**
 * Returns true if there are no errors in the errors object.
 * @param {Object} errors
 * @returns {boolean}
 */
export const isFormValid = (errors) =>
  Object.keys(errors).length === 0;
