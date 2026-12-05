import { useState } from 'react';
import { Search, Award, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import api from '../services/api';
import SEO from '../components/SEO';

const VerifyCertificatePage = () => {
  const [certId, setCertId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!certId.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const { data } = await api.get(`/certificates/verify/${encodeURIComponent(certId.trim())}`);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Certificate not found.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Verify Certificate – RYVOJEX"
        description="Verify the authenticity of a RYVOJEX course completion certificate using its unique Certificate ID."
        canonicalPath="/verify-certificate"
      />

      <div className="max-w-2xl mx-auto px-4 py-16 space-y-8">
        <div className="text-center space-y-3">
          <Award className="w-10 h-10 text-purple-400 mx-auto" />
          <h1 className="text-3xl font-bold text-white font-display">Verify Certificate</h1>
          <p className="text-sm text-slate-400">
            Enter a RYVOJEX Certificate ID (e.g., RYV-CERT-2026-XXXXXX) to verify its status.
          </p>
        </div>

        <form onSubmit={handleVerify} className="glass-card p-6 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            placeholder="Enter Certificate ID..."
            className="input-field flex-1 uppercase"
          />
          <button type="submit" disabled={loading} className="btn-primary px-6">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Verify
          </button>
        </form>

        {error && (
          <div className="glass-card p-6 border-red-500/30 flex items-center gap-3 text-red-300">
            <XCircle className="w-6 h-6 shrink-0" />
            <div>
              <div className="font-semibold">Verification Failed</div>
              <div className="text-sm text-red-400">{error}</div>
            </div>
          </div>
        )}

        {result?.verified && (
          <div className="glass-card p-6 border-emerald-500/30 space-y-4">
            <div className="flex items-center gap-3 text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
              <span className="font-semibold text-lg">Valid RYVOJEX Certificate</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-2 border-t border-slate-800">
              <div>
                <div className="text-slate-400 text-xs">Student Name</div>
                <div className="text-white font-medium">{result.certificate.studentName}</div>
              </div>
              <div>
                <div className="text-slate-400 text-xs">Course Completed</div>
                <div className="text-white font-medium">{result.certificate.courseName}</div>
              </div>
              <div>
                <div className="text-slate-400 text-xs">Certificate ID</div>
                <div className="text-purple-300 font-mono">{result.certificate.certificateId}</div>
              </div>
              <div>
                <div className="text-slate-400 text-xs">Completion Date</div>
                <div className="text-white">
                  {new Date(result.certificate.completionDate).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default VerifyCertificatePage;
