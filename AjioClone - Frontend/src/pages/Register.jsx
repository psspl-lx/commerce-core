import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { validateRegisterForm, isFormValid } from '../utils/validators';
import { ROUTES, APP_NAME } from '../utils/constants';
import './Auth.css';

/**
 * Register Page
 *
 * Placeholder registration form. Validation is fully wired.
 * API integration: replace the TODO block with a real auth service call.
 */
function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [fields, setFields] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validateRegisterForm(fields);
    if (!isFormValid(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // ─── TODO: Replace with real API call ────────────────────────
      // const response = await authService.register(fields);
      // login({ user: response.data.user, token: response.data.token });
      // ─────────────────────────────────────────────────────────────

      // Placeholder: simulate successful registration
      login({
        user: { id: '1', name: fields.name, email: fields.email },
        token: 'demo-token-placeholder',
      });

      navigate(ROUTES.PRODUCTS, { replace: true });
    } catch (err) {
      setServerError(
        err?.response?.data?.message || 'Registration failed. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page page-wrapper">
      <div className="auth-card card">
        <div className="auth-card__header">
          <Link to={ROUTES.HOME} className="auth-card__brand" aria-label="Go to homepage">
            <span className="auth-card__brand-logo" aria-hidden="true">A</span>
          </Link>
          <h1 className="auth-card__title">Create your account</h1>
          <p className="auth-card__subtitle">Join millions of shoppers on {APP_NAME}</p>
        </div>

        <div className="card-body">
          {serverError && (
            <div className="auth-alert auth-alert--error" role="alert">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate id="register-form">
            <div className="form-group">
              <label htmlFor="register-name" className="form-label">
                Full Name
              </label>
              <input
                id="register-name"
                name="name"
                type="text"
                autoComplete="name"
                value={fields.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className={`form-input${errors.name ? ' error' : ''}`}
                aria-invalid={!!errors.name}
              />
              {errors.name && (
                <span className="form-error" role="alert">{errors.name}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="register-email" className="form-label">
                Email Address
              </label>
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                value={fields.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`form-input${errors.email ? ' error' : ''}`}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <span className="form-error" role="alert">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="register-password" className="form-label">
                Password
              </label>
              <input
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                value={fields.password}
                onChange={handleChange}
                placeholder="Min. 8 characters"
                className={`form-input${errors.password ? ' error' : ''}`}
                aria-invalid={!!errors.password}
              />
              {errors.password && (
                <span className="form-error" role="alert">{errors.password}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="register-confirm-password" className="form-label">
                Confirm Password
              </label>
              <input
                id="register-confirm-password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={fields.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                className={`form-input${errors.confirmPassword ? ' error' : ''}`}
                aria-invalid={!!errors.confirmPassword}
              />
              {errors.confirmPassword && (
                <span className="form-error" role="alert">{errors.confirmPassword}</span>
              )}
            </div>

            <button
              id="register-submit-btn"
              type="submit"
              className="btn btn-primary btn-block btn-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Creating account…' : 'Create Account'}
            </button>
          </form>

          <p className="auth-redirect">
            Already have an account?{' '}
            <Link to={ROUTES.LOGIN} id="register-login-link">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Register;
