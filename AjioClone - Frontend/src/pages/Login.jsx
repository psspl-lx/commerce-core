import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { validateLoginForm, isFormValid } from '../utils/validators';
import { ROUTES, APP_NAME } from '../utils/constants';
import './Auth.css';

/**
 * Login Page
 *
 * Placeholder login form. Form validation is fully wired.
 * API integration: replace the TODO block with a real auth service call.
 */
function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || ROUTES.PRODUCTS;

  const [fields, setFields] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // Clear field-level error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validateLoginForm(fields);
    if (!isFormValid(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // ─── TODO: Replace with real API call ────────────────────────
      // const response = await authService.login(fields);
      // login({ user: response.data.user, token: response.data.token });
      // ─────────────────────────────────────────────────────────────

      // Placeholder: simulate successful login for routing demo
      login({
        user: { id: '1', name: 'Demo User', email: fields.email },
        token: 'demo-token-placeholder',
      });

      navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(
        err?.response?.data?.message || 'Login failed. Please try again.',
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
          <h1 className="auth-card__title">Welcome back</h1>
          <p className="auth-card__subtitle">Sign in to your {APP_NAME} account</p>
        </div>

        <div className="card-body">
          {serverError && (
            <div className="auth-alert auth-alert--error" role="alert">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate id="login-form">
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                Email Address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                value={fields.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`form-input${errors.email ? ' error' : ''}`}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <span id="login-email-error" className="form-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-group">
              <div className="auth-label-row">
                <label htmlFor="login-password" className="form-label">
                  Password
                </label>
                <Link to="#" className="auth-forgot-link">
                  Forgot password?
                </Link>
              </div>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={fields.password}
                onChange={handleChange}
                placeholder="••••••••"
                className={`form-input${errors.password ? ' error' : ''}`}
                aria-describedby={errors.password ? 'login-password-error' : undefined}
                aria-invalid={!!errors.password}
              />
              {errors.password && (
                <span id="login-password-error" className="form-error" role="alert">
                  {errors.password}
                </span>
              )}
            </div>

            <button
              id="login-submit-btn"
              type="submit"
              className="btn btn-primary btn-block btn-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <p className="auth-redirect">
            Don&apos;t have an account?{' '}
            <Link to={ROUTES.REGISTER} id="login-register-link">
              Create one free
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;
