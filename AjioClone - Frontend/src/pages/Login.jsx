import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { authRequestOtp, authVerifyOtp } from '../services/api';
import { ROUTES, APP_NAME } from '../utils/constants';
import './Auth.css';

/**
 * Login Page
 *
 * Provides a UI to authenticate users using Mobile Number + OTP.
 */
function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || ROUTES.PRODUCTS;

  const [step, setStep] = useState(1); // 1: Mobile, 2: OTP
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverMessage, setServerMessage] = useState('');

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setError('');
    setServerMessage('');

    if (!mobileNumber || mobileNumber.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await authRequestOtp({ mobile_number: mobileNumber });
      setServerMessage(`OTP sent successfully! (Dev OTP: ${response.data.otp})`);
      setStep(2);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to request OTP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setServerMessage('');

    if (!otp || otp.length < 4) {
      setError('Please enter a valid OTP.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await authVerifyOtp({ mobile_number: mobileNumber, otp });
      
      login({ 
        user: response.data.data.user, 
        token: response.data.data.token 
      });

      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || 'Invalid OTP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page ajio-auth-page page-wrapper">
      <div className="auth-card ajio-auth-card card">
        <div className="auth-card__header ajio-modal-header">
          <button 
            className="ajio-close-btn" 
            onClick={() => navigate(redirectTo, { replace: true })}
            aria-label="Close"
          >
            ✕
          </button>
          <h1 className="auth-card__title">Welcome to {APP_NAME}</h1>
        </div>

        <div className="card-body">
          {error && (
            <div className="auth-alert auth-alert--error" role="alert">
              {error}
            </div>
          )}
          {serverMessage && step === 2 && (
            <div className="auth-alert auth-alert--success" role="alert" style={{ backgroundColor: '#d4edda', color: '#155724', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>
              {serverMessage}
            </div>
          )}

          {step === 1 ? (
            <form onSubmit={handleRequestOtp} noValidate id="login-form">
              <div className="form-group ajio-input-group">
                <label htmlFor="login-mobile" className="ajio-label">
                  Enter Mobile Number *
                </label>
                <input
                  id="login-mobile"
                  name="mobile"
                  type="tel"
                  autoComplete="tel"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className={`ajio-input${error ? ' error' : ''}`}
                  aria-invalid={!!error}
                  placeholder="10 digit mobile number"
                />
              </div>

              <button
                id="login-submit-btn"
                type="submit"
                className="ajio-submit-btn"
                disabled={isSubmitting || mobileNumber.length < 10}
              >
                {isSubmitting ? 'PLEASE WAIT...' : 'CONTINUE'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} noValidate id="otp-form">
               <div className="form-group ajio-input-group">
                <label htmlFor="login-otp" className="ajio-label">
                  Enter OTP sent to {mobileNumber} *
                </label>
                <input
                  id="login-otp"
                  name="otp"
                  type="text"
                  autoComplete="one-time-code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  className={`ajio-input${error ? ' error' : ''}`}
                  aria-invalid={!!error}
                  placeholder="4 digit OTP"
                />
              </div>

              <button
                id="otp-submit-btn"
                type="submit"
                className="ajio-submit-btn"
                disabled={isSubmitting || otp.length < 4}
              >
                {isSubmitting ? 'VERIFYING...' : 'START SHOPPING'}
              </button>
              
              <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                 <button type="button" onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: '#866528', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500 }}>
                    Change Mobile Number
                 </button>
              </div>
            </form>
          )}

          <p className="ajio-terms">
            By Signing In, I agree to <span>Terms & Conditions</span> and <span>Privacy Policy</span>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;
