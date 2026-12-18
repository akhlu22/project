import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Eye, EyeOff, GraduationCap } from 'lucide-react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const { user, loading, login, register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  if (!loading && user) return <Navigate to="/colleges" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const values = { email, password, ...(isRegister ? { name } : {}) };
      if (isRegister) await register(values);
      else await login(values);
      navigate(location.state?.from || '/colleges', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-art">
        <Link className="back-link back-link-light" to="/"><ArrowLeft size={16} /> Back home</Link>
        <div className="auth-art-copy">
          <span className="auth-mark"><GraduationCap size={24} /></span>
          <span className="eyebrow eyebrow-light">YOUR CAMPUS JOURNEY</span>
          <h1>A future that<br /><em>feels like yours.</em></h1>
          <p>Save your place, explore the hills, and make your next move with Campus HP.</p>
        </div>
        <div className="auth-art-bottom"><span>HIMACHAL PRADESH</span><span>31° 06′ N&nbsp; 77° 10′ E</span></div>
      </div>
      <div className="auth-form-side">
        <div className="auth-form-wrap">
          <span className="eyebrow">{isRegister ? 'START YOUR JOURNEY' : 'WELCOME BACK'}</span>
          <h2>{isRegister ? 'Create your account' : 'Good to see you again.'}</h2>
          <p className="auth-subtitle">{isRegister ? 'Join Campus HP and start exploring your options.' : 'Log in to continue exploring colleges in Himachal.'}</p>
          {error ? <div className="form-error" role="alert">{error}</div> : null}
          <form onSubmit={handleSubmit} className="auth-form">
            {isRegister ? (
              <label className="form-field">
                <span>Your name</span>
                <input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required minLength={2} maxLength={80} placeholder="e.g. Aanya Sharma" />
              </label>
            ) : null}
            <label className="form-field">
              <span>Email address</span>
              <input autoComplete="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="you@example.com" />
            </label>
            <label className="form-field">
              <span>Password</span>
              <span className="password-input">
                <input aria-label="Password" autoComplete={isRegister ? 'new-password' : 'current-password'} type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} maxLength={128} placeholder="At least 8 characters" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
              </span>
            </label>
            {isRegister ? <p className="password-hint">Use at least 8 characters. Your password is stored securely as a hash.</p> : null}
            <button className="button button-primary auth-submit" disabled={submitting}>
              {submitting ? 'Please wait...' : isRegister ? 'Create account' : 'Log in'}
              {!submitting ? <ArrowUpRight size={16} /> : null}
            </button>
          </form>
          <p className="auth-switch">
            {isRegister ? 'Already have an account?' : 'New to Campus HP?'}
            {' '}<Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create an account'}</Link>
          </p>
          <p className="auth-privacy">By continuing, you agree to use this directory as a starting point and verify institution information directly.</p>
        </div>
      </div>
    </section>
  );
}
