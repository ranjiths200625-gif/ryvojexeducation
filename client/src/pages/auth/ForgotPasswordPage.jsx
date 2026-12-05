import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import SEO from '../../components/SEO';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [devToken, setDevToken] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      setMessage(data.message);
      if (data.devResetToken) setDevToken(data.devResetToken);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Request failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Forgot Password – RYVOJEX" canonicalPath="/forgot-password" />
      <div className="min-h-[75vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md glass-card p-8 space-y-5">
          <h1 className="text-2xl font-bold text-white font-display">Forgot Password</h1>
          <p className="text-sm text-slate-400">Enter your email to receive a password reset link.</p>

          {message && (
            <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm">
              {message}
              {devToken && (
                <div className="mt-2 text-xs">
                  Dev Reset Link:{' '}
                  <Link to={`/reset-password?token=${devToken}`} className="underline text-purple-300">
                    Reset Password Now
                  </Link>
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              placeholder="you@example.com"
            />
            <button type="submit" disabled={loading} className="btn-primary w-full py-2.5">
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ForgotPasswordPage;
