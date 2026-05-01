import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { authRequestOtp, authVerifyOtp } from '../services/api';
import { ROUTES, APP_NAME } from '../utils/constants';
import './Auth.css';

/**
 * Login Component — Ajio-style 3-step modal auth flow.
 *
 * Step 'mobile'  → Enter mobile number → CONTINUE
 * Step 'setup'   → New users only: set up account (name, gender, email) → SEND OTP
 * Step 'otp'     → Enter OTP → START SHOPPING → redirect to dashboard
 */

const RESEND_COUNTDOWN = 30; // seconds
const DEV_OTP = '1234';       // dummy OTP — always passes in frontend

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || ROUTES.PRODUCTS;

  // ── Step state ──────────────────────────────────────────────────────────
  const [step, setStep] = useState('mobile'); // 'mobile' | 'setup' | 'otp'

  // ── Mobile ───────────────────────────────────────────────────────────────
  const [mobile, setMobile] = useState('');
  const [mobileError, setMobileError] = useState('');

  // ── Setup (new user) ─────────────────────────────────────────────────────
  const [gender, setGender] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [termsChecked, setTermsChecked] = useState(false);
  const [setupError, setSetupError] = useState('');

  // ── OTP ──────────────────────────────────────────────────────────────────
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [countdown, setCountdown] = useState(RESEND_COUNTDOWN);
  const [canResend, setCanResend] = useState(false);

  // ── Loading ───────────────────────────────────────────────────────────────
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ── isNewUser flag returned by requestOtp ─────────────────────────────────
  const [isNewUser, setIsNewUser] = useState(false);

  // ── Helpers ───────────────────────────────────────────────────────────────

  /** Mask mobile: 9876543210 → +91 XXXXXX3210 */
  const maskMobile = (num) => {
    if (!num || num.length < 4) return num;
    return `+91 XXXXXX${num.slice(-4)}`;
  };

  /** Close modal — navigate away */
  const handleClose = () => navigate(redirectTo, { replace: true });

  /** Back button behavior per step */
  const handleBack = () => {
    if (step === 'setup') { setStep('mobile'); setSetupError(''); }
    if (step === 'otp')   { setStep(isNewUser ? 'setup' : 'mobile'); setOtpError(''); }
  };

  // ── OTP Countdown Timer ────────────────────────────────────────────────────
  useEffect(() => {
    if (step !== 'otp') return;

    setCountdown(RESEND_COUNTDOWN);
    setCanResend(false);

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [step]);

  // ── Step 1: Mobile → CONTINUE ─────────────────────────────────────────────
  const handleMobileSubmit = async (e) => {
    e.preventDefault();
    setMobileError('');

    // Bug fix #1 + #2: strict validation — 10 digits, starts with 6-9
    if (!mobile || mobile.length < 10) {
      setMobileError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[6-9]/.test(mobile)) {
      setMobileError('Mobile number must start with 6, 7, 8 or 9.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await authRequestOtp({ mobile_number: mobile });
      const { isNewUser: newUser } = res.data.data;
      setIsNewUser(newUser);

      if (newUser) {
        setStep('setup');
      } else {
        setStep('otp');
      }
    } catch (err) {
      setMobileError(err?.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Step 1b: Setup → SEND OTP ─────────────────────────────────────────────
  const handleSetupSubmit = async (e) => {
    e.preventDefault();
    setSetupError('');

    if (!name.trim()) {
      setSetupError('Please enter your name.');
      return;
    }
    if (!termsChecked) {
      setSetupError('Please agree to the Terms and Conditions to continue.');
      return;
    }

    setIsSubmitting(true);
    try {
      // For new users, we already called requestOtp in step 1; this just moves to OTP
      // Re-call to ensure OTP is fresh (handles edge case of long time on setup screen)
      await authRequestOtp({ mobile_number: mobile });
      setStep('otp');
    } catch (err) {
      setSetupError(err?.response?.data?.message || 'Failed to send OTP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Step 2: OTP → START SHOPPING ──────────────────────────────────────────
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setOtpError('');

    if (!otp || otp.length < 4) {
      setOtpError('Please enter the 4-digit OTP.');
      return;
    }

    // Bug fix #4: Dev OTP short-circuits BEFORE any API call
    if (import.meta.env.DEV && otp === DEV_OTP) {
      const devUser = {
        id: 'dev-user',
        name: name.trim() || 'User',
        mobile_number: mobile,
        gender: gender || null,
        email: email.trim() || null,
      };
      login({ user: devUser, token: 'dev-token-bypass' });
      navigate(redirectTo, { replace: true });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        mobile_number: mobile,
        otp,
        ...(isNewUser ? { name: name.trim(), gender, email: email.trim() } : {}),
      };

      const res = await authVerifyOtp(payload);
      const { user, token } = res.data.data;

      login({ user, token });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setOtpError(err?.response?.data?.message || 'Incorrect OTP entered. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Resend OTP ────────────────────────────────────────────────────────────
  const handleResendOtp = useCallback(async () => {
    if (!canResend) return;
    setCanResend(false);
    setOtpError('');
    try {
      await authRequestOtp({ mobile_number: mobile });
      setCountdown(RESEND_COUNTDOWN);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) { clearInterval(timer); setCanResend(true); return 0; }
          return prev - 1;
        });
      }, 1000);
    } catch {
      setCanResend(true);
    }
  }, [canResend, mobile]);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="auth-overlay" role="dialog" aria-modal="true" aria-label="Sign In">

      <div className="auth-modal">

        {/* ── Nav Row: Back + Close ── */}
        <div className="auth-modal__nav">
          {step !== 'mobile' ? (
            <button
              className="auth-modal__back-btn"
              onClick={handleBack}
              aria-label="Go back"
              id="auth-back-btn"
            >
              <span className="auth-modal__back-arrow">‹</span> Back
            </button>
          ) : (
            <span />
          )}
          <button
            className="auth-modal__close-btn"
            onClick={handleClose}
            aria-label="Close"
            id="auth-close-btn"
          >
            ✕
          </button>
        </div>

        {/* ── Body ── */}
        <div className="auth-modal__body">

          {/* ════════════════════════════════════════════════
              STEP: mobile
              ════════════════════════════════════════════════ */}
          {step === 'mobile' && (
            <>
              <h1 className="auth-modal__title">Welcome to {APP_NAME}</h1>

              <form onSubmit={handleMobileSubmit} noValidate id="mobile-form">
                <div className="auth-field">
                  <label htmlFor="auth-mobile" className="auth-field__label">
                    Enter Mobile Number *
                  </label>
                  <input
                    id="auth-mobile"
                    name="mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    autoFocus
                    maxLength={10}
                    value={mobile}
                    onChange={(e) =>
                      setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))
                    }
                    className={`auth-field__input${mobileError ? ' auth-field__input--error' : ''}`}
                    aria-invalid={!!mobileError}
                    aria-describedby={mobileError ? 'mobile-error' : undefined}
                    placeholder=""
                  />
                  {mobileError && (
                    <span className="auth-field__error" id="mobile-error" role="alert">
                      {mobileError}
                    </span>
                  )}
                </div>

                <button
                  id="auth-continue-btn"
                  type="submit"
                  className="auth-btn-primary"
                  disabled={isSubmitting || mobile.length < 10}
                >
                  {isSubmitting ? (
                    <><span className="auth-spinner" aria-hidden="true" /> Please wait</>
                  ) : (
                    'CONTINUE'
                  )}
                </button>
              </form>

              <p className="auth-footer-terms">
                By Signing In, I agree to{' '}
                <Link to={ROUTES.TERMS} target="_blank" rel="noopener noreferrer">
                  Terms &amp; Conditions
                </Link>
                {' '}and{' '}
                <Link to={ROUTES.PRIVACY} target="_blank" rel="noopener noreferrer">
                  Privacy Policy
                </Link>
              </p>
            </>
          )}

          {/* ════════════════════════════════════════════════
              STEP: setup (new user account setup)
              ════════════════════════════════════════════════ */}
          {step === 'setup' && (
            <>
              <h1 className="auth-modal__title">Welcome to {APP_NAME}</h1>
              <p className="auth-modal__subtitle">Please set up your account</p>

              {/* Phone + Edit */}
              <div className="auth-modal__phone-row">
                <span className="auth-modal__phone-num">{mobile}</span>
                <button
                  className="auth-modal__edit-link"
                  onClick={() => setStep('mobile')}
                  id="auth-edit-mobile-btn"
                >
                  Edit
                </button>
              </div>
              <p className="auth-modal__phone-hint">
                OTP will be sent to your number for verification.
              </p>

              <form onSubmit={handleSetupSubmit} noValidate id="setup-form">

                {/* Gender */}
                <div className="auth-gender">
                  <span className="auth-gender__label">Gender:</span>
                  <label className="auth-gender__option">
                    <input
                      type="radio"
                      className="auth-gender__radio"
                      name="gender"
                      value="female"
                      checked={gender === 'female'}
                      onChange={() => setGender('female')}
                      id="gender-female"
                    />
                    Female
                  </label>
                  <label className="auth-gender__option">
                    <input
                      type="radio"
                      className="auth-gender__radio"
                      name="gender"
                      value="male"
                      checked={gender === 'male'}
                      onChange={() => setGender('male')}
                      id="gender-male"
                    />
                    Male
                  </label>
                </div>

                {/* Name */}
                <div className="auth-field">
                  <input
                    id="auth-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="auth-field__input"
                    placeholder="Name"
                    aria-label="Your name"
                  />
                </div>

                {/* Email */}
                <div className="auth-field">
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="auth-field__input"
                    placeholder="Email"
                    aria-label="Email address"
                  />
                </div>

                {/* Invite Code */}
                <div className="auth-field">
                  <input
                    id="auth-invite"
                    name="invite"
                    type="text"
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value)}
                    className="auth-field__input"
                    placeholder="Invite code (optional)"
                    aria-label="Invite code"
                  />
                </div>

                {/* Terms Checkbox */}
                <div className="auth-terms-row">
                  <input
                    type="checkbox"
                    id="auth-terms-check"
                    className="auth-terms-checkbox"
                    checked={termsChecked}
                    onChange={(e) => setTermsChecked(e.target.checked)}
                  />
                  <label htmlFor="auth-terms-check" className="auth-terms-text">
                    By Signing Up, I agree to{' '}
                    <Link
                      to={ROUTES.TERMS}
                      className="auth-terms-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Terms and Conditions.
                    </Link>
                  </label>
                </div>

                {setupError && (
                  <span className="auth-field__error" role="alert" style={{ marginBottom: '12px', display: 'block' }}>
                    {setupError}
                  </span>
                )}

                <button
                  id="auth-send-otp-btn"
                  type="submit"
                  className="auth-btn-send-otp"
                  disabled={isSubmitting || !name.trim() || !termsChecked}
                >
                  {isSubmitting ? (
                    <><span className="auth-spinner" aria-hidden="true" /> Sending</>
                  ) : (
                    'SEND OTP'
                  )}
                </button>
              </form>
            </>
          )}

          {/* ════════════════════════════════════════════════
              STEP: otp
              ════════════════════════════════════════════════ */}
          {step === 'otp' && (
            <>
              <h1 className="auth-modal__title">Sign In with OTP</h1>
              <p className="auth-modal__subtitle">Please enter OTP sent to</p>
              <p className="auth-modal__subtitle" style={{ fontWeight: 600, color: '#333', marginTop: '-10px', marginBottom: '22px' }}>
                {maskMobile(mobile)}
              </p>

              <form onSubmit={handleOtpSubmit} noValidate id="otp-form">

                <div className="auth-field">
                  <input
                    id="auth-otp"
                    name="otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    autoFocus
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    className={`auth-field__input${otpError ? ' auth-field__input--error' : ''}`}
                    aria-invalid={!!otpError}
                    aria-describedby={otpError ? 'otp-error' : undefined}
                    placeholder="Enter OTP"
                  />
                  {otpError && (
                    <span className="auth-field__error" id="otp-error" role="alert">
                      {otpError}
                    </span>
                  )}
                </div>

                {/* Resend OTP row */}
                <div className="auth-resend-row">
                  {canResend ? (
                    <button
                      type="button"
                      className="auth-resend-btn"
                      onClick={handleResendOtp}
                      id="auth-resend-btn"
                    >
                      Resend OTP
                    </button>
                  ) : (
                    <span className="auth-resend-timer">
                      Resend OTP in {countdown}s
                    </span>
                  )}
                </div>

                <button
                  id="auth-start-shopping-btn"
                  type="submit"
                  className="auth-btn-primary"
                  disabled={isSubmitting || otp.length < 4}
                >
                  {isSubmitting ? (
                    <><span className="auth-spinner" aria-hidden="true" /> Verifying</>
                  ) : (
                    'START SHOPPING'
                  )}
                </button>
              </form>

              {/* Bug fix #3: Dev hint only shown in development mode */}
              {import.meta.env.DEV && (
                <p style={{ marginTop: '16px', fontSize: '11px', color: '#aaa', textAlign: 'center' }}>
                  Dev mode: use OTP <strong>{DEV_OTP}</strong> to bypass
                </p>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default Login;
