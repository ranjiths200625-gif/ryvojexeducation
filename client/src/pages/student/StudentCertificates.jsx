import { useEffect, useState } from 'react';
import { Award, Download } from 'lucide-react';
import api from '../../services/api';

const StudentCertificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/certificates/my').then(({ data }) => {
      setCertificates(data.certificates || []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-40 glass-card animate-pulse" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white font-display">My Certificates</h1>

      {certificates.length === 0 ? (
        <div className="glass-card p-10 text-center space-y-2">
          <Award className="w-10 h-10 text-slate-500 mx-auto" />
          <p className="text-sm text-slate-400">
            Certificates appear here once your course completion is confirmed by an administrator.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert) => (
            <div key={cert._id} className="glass-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-purple-400" />
                <div>
                  <h2 className="font-semibold text-white">{cert.courseName}</h2>
                  <div className="text-xs font-mono text-purple-300">{cert.certificateId}</div>
                </div>
              </div>
              <div className="text-xs text-slate-400">
                Completed on {new Date(cert.completionDate).toLocaleDateString()}
              </div>
              <a
                href={`/api/certificates/download/${cert.certificateId}`}
                className="btn-primary text-xs py-2 px-4 inline-flex"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentCertificates;
