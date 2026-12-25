import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { authClient } from '../utils/authClient';
import './Login.css';

const OTP_KEY = 'placegrid_otp_pending';

function readPending() {
  try {
    return JSON.parse(sessionStorage.getItem(OTP_KEY) || 'null');
  } catch {
    return null;
  }
}

export default function Login() {
  const { data: session } = authClient.useSession();
  const navigate = useNavigate();

  const saved = readPending();
  const [step, setStep] = useState(saved?.email ? 'otp' : 'email'); // email | otp
  const [email, setEmail] = useState(saved?.email || '');
  const [otp, setOtp] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState(saved?.email ? `Enter the 6-digit code sent to ${saved.email}.` : '');

  if (session?.user) {
    return <Navigate to="/" replace />;
  }

  async function sendOtp(e) {
    e.preventDefault();
    setError('');
    setInfo('');
    setBusy(true);
    try {
      const { error: err } = await authClient.emailOtp.sendVerificationOtp({
        email: email.trim(),
        type: 'sign-in',
      });
      if (err) {
        setError(err.message || 'Could not send OTP.');
      } else {
        const cleanEmail = email.trim();
        try { sessionStorage.setItem(OTP_KEY, JSON.stringify({ email: cleanEmail })); } catch {}
        setStep('otp');
        setInfo(`A 6-digit code was sent to ${cleanEmail}.`);
      }
    } catch (err) {
      setError(err.message || 'Network error.');
    } finally {
      setBusy(false);
    }
  }

  async function verifyOtp(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const { error: err } = await authClient.signIn.emailOtp({
        email: email.trim(),
        otp: otp.trim(),
      });
      if (err) {
        setError(err.message || 'Invalid or expired OTP.');
      } else {
        try { sessionStorage.removeItem(OTP_KEY); } catch {}
        navigate('/', { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Network error.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container login-page">
      <div className="card login-card">
        <span className="tag">Email OTP Sign-In</span>
        <h1>Sign in to PLACE/Grid</h1>
        <p className="muted">
          Enter your email to receive a 6-digit one-time code. Access to all modules and bookmarks requires sign-in.
        </p>

        {error && <div className="login-msg err">{error}</div>}
        {info && <div className="login-msg ok">{info}</div>}

        {step === 'email' ? (
          <form className="login-form" onSubmit={sendOtp}>
            <label>
              <span>Email address</span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {busy ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form className="login-form" onSubmit={verifyOtp}>
            <label>
              <span>6-digit OTP</span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                placeholder="123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              />
            </label>
            <button type="submit" className="btn btn-primary" disabled={busy || otp.length !== 6}>
              {busy ? 'Verifying...' : 'Verify & Sign In'}
            </button>
            <div className="login-links">
              <button type="button" className="btn btn-ghost btn-sm" onClick={sendOtp} disabled={busy}>
                Resend code
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  try { sessionStorage.removeItem(OTP_KEY); } catch {}
                  setStep('email');
                  setOtp('');
                  setInfo('');
                  setError('');
                }}
              >
                Change email
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
