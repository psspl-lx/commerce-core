# Create Validation System

Implement the input validation system for CommerceCore: backend AppError class, reusable validators, and frontend form validation utilities.

## Backend — `src/utils/validators.js`

```js
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validate user registration. @returns {string|null} error message or null */
const validateRegister = ({ name, email, password }) => {
  if (!name || name.trim().length < 2)  return 'Name must be at least 2 characters';
  if (!email || !EMAIL_REGEX.test(email)) return 'Invalid email address';
  if (!password || password.length < 8)  return 'Password must be at least 8 characters';
  return null;
};

/** Validate login. @returns {string|null} */
const validateLogin = ({ email, password }) => {
  if (!email || !EMAIL_REGEX.test(email)) return 'Invalid email address';
  if (!password) return 'Password is required';
  return null;
};

/** Validate cart add. @returns {string|null} */
const validateCartAdd = ({ product_id, quantity }) => {
  if (!product_id || parseInt(product_id, 10) < 1) return 'Valid product_id is required';
  if (!quantity || parseInt(quantity, 10) < 1)      return 'quantity must be a positive integer';
  return null;
};

/** Validate pricing. @returns {string|null} */
const validatePricing = ({ actual_price, offer_price }) => {
  if (!actual_price || parseFloat(actual_price) <= 0) return 'actual_price must be > 0';
  if (!offer_price  || parseFloat(offer_price)  <= 0) return 'offer_price must be > 0';
  if (parseFloat(offer_price) > parseFloat(actual_price)) return 'offer_price cannot exceed actual_price';
  return null;
};

/** Validate positive integer ID. @returns {string|null} */
const validateId = (id, fieldName = 'ID') => {
  if (!parseInt(id, 10) || parseInt(id, 10) < 1) return `${fieldName} must be a positive integer`;
  return null;
};

module.exports = { validateRegister, validateLogin, validateCartAdd, validatePricing, validateId };
```

## Usage in Services

```js
const { validateRegister } = require('../utils/validators');
const AppError = require('../utils/AppError');

const register = async (data) => {
  const error = validateRegister(data);
  if (error) throw new AppError(error, 400);
  // proceed...
};
```

## Frontend — `src/utils/validators.js`

```js
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** @returns {Object} field-level errors */
export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  if (!email || !EMAIL_REGEX.test(email)) errors.email = 'Valid email is required';
  if (!password) errors.password = 'Password is required';
  return errors;
};

/** @returns {Object} field-level errors */
export const validateRegisterForm = ({ name, email, password, confirmPassword }) => {
  const errors = {};
  if (!name || name.trim().length < 2)    errors.name = 'Name must be at least 2 characters';
  if (!email || !EMAIL_REGEX.test(email)) errors.email = 'Valid email is required';
  if (!password || password.length < 8)   errors.password = 'Password must be at least 8 characters';
  if (confirmPassword !== undefined && password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }
  return errors;
};

/** @returns {boolean} */
export const hasErrors = (errors) => Object.keys(errors).length > 0;
```

## Frontend Usage in Forms

```jsx
import { validateLoginForm, hasErrors } from '../utils/validators';

const handleSubmit = (e) => {
  e.preventDefault();
  const errors = validateLoginForm({ email, password });
  if (hasErrors(errors)) { setFormErrors(errors); return; }
  // proceed with API call
};

// In JSX:
{formErrors.email && <span className="form-error">{formErrors.email}</span>}
```

## Validation Rules Summary

| Field | Rule |
|-------|------|
| name | Required, min 2 characters |
| email | Required, valid email format |
| password | Required, min 8 characters |
| product_id | Required, positive integer |
| quantity | Required, positive integer |
| actual_price | Required, > 0 |
| offer_price | Required, > 0, ≤ actual_price |

## After Implementing
Confirm: backend validators.js created, frontend validators.js created, services use validators, forms show field-level errors.

## Examples
- Implement the validation system
- Add form validation to the Register page
- Add input validation to the cart add endpoint
