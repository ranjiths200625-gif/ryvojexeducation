import { useEffect, useState } from 'react';
import { FileText, ExternalLink, Download } from 'lucide-react';
import api from '../../services/api';

const StudentMaterials = () => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/materials/my').then(({ data }) => {
      setMaterials(data.materials || []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-40 glass-card animate-pulse" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white font-display">Learning Materials</h1>

      {materials.length === 0 ? (
        <div className="glass-card p-10 text-center space-y-2">
          <FileText className="w-10 h-10 text-slate-500 mx-auto" />
          <p className="text-sm text-slate-400">No learning materials available for your enrolled courses yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {materials.map((m) => (
            <div key={m._id} className="glass-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-xs uppercase bg-purple-500/15 text-purple-300">
                  {m.type}
                </span>
                <span className="text-xs text-slate-400">{m.course?.title}</span>
              </div>
              <h2 className="font-semibold text-white">{m.title}</h2>
              {m.description && <p className="text-xs text-slate-400">{m.description}</p>}
              {m.content && (
                <div className="p-3 rounded-lg bg-slate-900 text-xs text-slate-300 whitespace-pre-wrap">
                  {m.content}
                </div>
              )}
              <div className="flex gap-3 pt-1">
                {m.fileUrl && (
                  <a href={m.fileUrl} target="_blank" rel="noreferrer" className="btn-secondary text-xs py-1.5 px-3">
                    <Download className="w-3.5 h-3.5" />
                    Download File
                  </a>
                )}
                {m.externalUrl && (
                  <a href={m.externalUrl} target="_blank" rel="noreferrer" className="btn-secondary text-xs py-1.5 px-3">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Resource
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentMaterials;
