import { useEffect, useState } from 'react';
import { Megaphone } from 'lucide-react';
import api from '../../services/api';

const StudentAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/announcements/my').then(({ data }) => {
      setAnnouncements(data.announcements || []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-40 glass-card animate-pulse" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white font-display">Announcements</h1>

      {announcements.length === 0 ? (
        <div className="glass-card p-10 text-center space-y-2">
          <Megaphone className="w-10 h-10 text-slate-500 mx-auto" />
          <p className="text-sm text-slate-400">No announcements at this time.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {announcements.map((a) => (
            <div key={a._id} className="glass-card p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-semibold text-white">{a.title}</h2>
                <span className="text-xs text-slate-400">
                  {new Date(a.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{a.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentAnnouncements;
