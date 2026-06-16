import React, { useState, useContext, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  Lock, 
  User as UserIcon, 
  Phone,
  AlertCircle, 
  ArrowLeft, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck,
  TrendingUp
} from 'lucide-react';

/* ── Password strength ── */
const evaluatePassword = (pw) => {
  const checks = {
    length: pw.length >= 8,
    uppercase: /[A-Z]/.test(pw),
    lowercase: /[a-z]/.test(pw),
    number: /[0-9]/.test(pw),
    special: /[^A-Za-z0-9]/.test(pw),
  };
  const passed = Object.values(checks).filter(Boolean).length;
  let label = 'Very Weak', color = '#dc2626', percent = 20;
  if (passed >= 5) { label = 'Very Strong'; color = '#059669'; percent = 100; }
  else if (passed >= 4) { label = 'Strong'; color = '#16a34a'; percent = 80; }
  else if (passed >= 3) { label = 'Medium'; color = '#d97706'; percent = 60; }
  else if (passed >= 2) { label = 'Weak'; color = '#ea580c'; percent = 40; }
  return { checks, passed, label, color, percent };
};

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const strength = useMemo(() => evaluatePassword(password), [password]);
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;
  const passwordsMismatch = confirmPassword.length > 0 && password !== confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !phone.trim() || !password || !confirmPassword) {
      setError('All fields are required.');
      return;
    }

    if (!/^[0-9]{9,15}$/.test(phone.replace(/[\s\-+]/g, ''))) {
      setError('Please enter a valid phone number.');
      return;
    }

    if (strength.passed < 3) {
      setError('Password too weak. Use at least 8 characters with uppercase, lowercase, and a number.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!agreeTerms) {
      setError('You must agree to the Terms and Privacy Policy.');
      return;
    }

    setLoading(true);
    try {
      await register(fullName.trim(), password);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const CheckItem = ({ ok, text }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.76rem' }}>
      {ok ? <CheckCircle2 size={13} color="#059669" /> : <XCircle size={13} color="#d1d5db" />}
      <span style={{ color: ok ? '#059669' : '#9ca3af' }}>{text}</span>
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '40px 20px',
      background: '#f5f3ff'
    }}>

      <Link to="/" style={{
        position: 'absolute', top: '28px', left: '28px',
        display: 'flex', alignItems: 'center', gap: '6px',
        color: '#6b7280', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500
      }}>
        <ArrowLeft size={16} /> Home
      </Link>

      <div style={{
        width: '100%',
        maxWidth: '420px',
        background: '#fff',
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        padding: '36px'
      }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            width: '44px', height: '44px', borderRadius: '10px',
            background: '#7c3aed', display: 'inline-flex',
            alignItems: 'center', justifyContent: 'center', marginBottom: '12px'
          }}>
            <ShieldCheck size={22} color="#fff" />
          </div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#1e1b4b' }}>Create Account</h2>
          <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginTop: '4px' }}>
            Register to access your analytics dashboard
          </p>
        </div>

        {/* Success */}
        {success ? (
          <div style={{ textAlign: 'center', padding: '30px 0' }}>
            <CheckCircle2 size={48} color="#059669" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e1b4b' }}>Account Created!</h3>
            <p style={{ color: '#6b7280', fontSize: '0.85rem', marginTop: '6px' }}>Redirecting to dashboard…</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>

            {/* Error */}
            {error && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626',
                padding: '10px 12px', borderRadius: '8px', fontSize: '0.83rem', marginBottom: '16px'
              }}>
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            {/* Full Name */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Full Name *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => { setFullName(e.target.value); setError(''); }}
                  required
                  style={{
                    width: '100%', padding: '10px 12px 10px 38px',
                    border: '1px solid #e5e7eb', borderRadius: '8px',
                    fontSize: '0.9rem', fontFamily: 'inherit', background: '#f9fafb',
                    color: '#1e1b4b', boxSizing: 'border-box'
                  }}
                />
                <UserIcon size={16} color="#9ca3af" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            {/* Phone Number */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Phone Number *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="tel"
                  placeholder="+237 6XX XXX XXX"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); setError(''); }}
                  required
                  style={{
                    width: '100%', padding: '10px 12px 10px 38px',
                    border: '1px solid #e5e7eb', borderRadius: '8px',
                    fontSize: '0.9rem', fontFamily: 'inherit', background: '#f9fafb',
                    color: '#1e1b4b', boxSizing: 'border-box'
                  }}
                />
                <Phone size={16} color="#9ca3af" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Password *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  required
                  style={{
                    width: '100%', padding: '10px 36px 10px 38px',
                    border: '1px solid #e5e7eb', borderRadius: '8px',
                    fontSize: '0.9rem', fontFamily: 'inherit', background: '#f9fafb',
                    color: '#1e1b4b', boxSizing: 'border-box'
                  }}
                />
                <Lock size={16} color="#9ca3af" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{
                  position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: '2px', display: 'flex'
                }}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {/* Strength */}
              {password.length > 0 && (
                <div style={{ marginTop: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <div style={{ flex: 1, height: '5px', borderRadius: '3px', background: '#f3f4f6', overflow: 'hidden' }}>
                      <div style={{
                        width: `${strength.percent}%`, height: '100%', borderRadius: '3px',
                        background: strength.color, transition: 'all 0.3s ease'
                      }} />
                    </div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: strength.color, minWidth: '60px', textAlign: 'right' }}>
                      {strength.label}
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
                    <CheckItem ok={strength.checks.length} text="8+ characters" />
                    <CheckItem ok={strength.checks.uppercase} text="Uppercase (A-Z)" />
                    <CheckItem ok={strength.checks.lowercase} text="Lowercase (a-z)" />
                    <CheckItem ok={strength.checks.number} text="Number (0-9)" />
                    <CheckItem ok={strength.checks.special} text="Special (!@#)" />
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Confirm Password *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
                  required
                  style={{
                    width: '100%', padding: '10px 36px 10px 38px',
                    border: `1px solid ${passwordsMismatch ? '#fecaca' : passwordsMatch ? '#a7f3d0' : '#e5e7eb'}`,
                    borderRadius: '8px', fontSize: '0.9rem', fontFamily: 'inherit',
                    background: '#f9fafb', color: '#1e1b4b', boxSizing: 'border-box'
                  }}
                />
                <Lock size={16} color="#9ca3af" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} style={{
                  position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: '2px', display: 'flex'
                }}>
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {passwordsMismatch && (
                <span style={{ fontSize: '0.76rem', color: '#dc2626', marginTop: '4px', display: 'block' }}>Passwords do not match</span>
              )}
              {passwordsMatch && (
                <span style={{ fontSize: '0.76rem', color: '#059669', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <CheckCircle2 size={12} /> Passwords match
                </span>
              )}
            </div>

            {/* Terms */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '20px' }}>
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                style={{ width: '16px', height: '16px', marginTop: '2px', accentColor: '#7c3aed', cursor: 'pointer' }}
              />
              <label htmlFor="terms" style={{ fontSize: '0.8rem', color: '#6b7280', lineHeight: 1.4, cursor: 'pointer' }}>
                I agree to the <a href="#" style={{ color: '#7c3aed', textDecoration: 'none', fontWeight: 600 }}>Terms of Service</a> and <a href="#" style={{ color: '#7c3aed', textDecoration: 'none', fontWeight: 600 }}>Privacy Policy</a>
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', padding: '11px',
                background: '#7c3aed', color: '#fff', border: 'none',
                borderRadius: '8px', fontSize: '0.95rem', fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1, fontFamily: 'inherit'
              }}
            >
              {loading ? 'Creating Account…' : 'Create Account'}
            </button>
          </form>
        )}

        {/* Footer */}
        {!success && (
          <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.85rem', color: '#9ca3af' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#7c3aed', fontWeight: 600, textDecoration: 'none' }}>Sign In</Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default Register;
