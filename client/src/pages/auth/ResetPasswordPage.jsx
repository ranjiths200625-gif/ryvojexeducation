import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../../services/api';
import SEO from '../../components/SEO';

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/reset-password', { token, password });
      setStatus({ type: 'success', text: data.message });
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Reset failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Reset Password – RYVOJEX" canonicalPath="/reset-password" />
      <div className="min-h-[75vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md glass-card p-8 space-y-5">
          <h1 className="text-2xl font-bold text-white font-display">Reset Password</h1>
          {status.text && (
            <div
              className={`p-3 rounded-xl text-sm ${
                status.type === 'success'
                  ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300'
                  : 'bg-red-500/10 border border-red-500/30 text-red-300'
              }`}
            >
              {status.text}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              placeholder="New password (min. 8 characters)"
            />
            <button type="submit" disabled={loading} className="btn-primary w-full py-2.5">
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
          <Link to="/login" className="block text-center text-sm text-purple-400 hover:underline">
            Back to Login
          </Link>
        </div>
      </div>
    </>
  );
};

export default ResetPasswordPage;
