import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import api from '../../services/api';

const AdminAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', message: '', targetType: 'all' });

  const loadData = async () => {
    const { data } = await api.get('/announcements');
    setAnnouncements(data.announcements || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/announcements', form);
    setForm({ title: '', message: '', targetType: 'all' });
    setShowForm(false);
    loadData();
  };

  const handleDelete = async (id) => {
    await api.delete(`/announcements/${id}`);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white font-display">Announcements</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm py-2 px-4">
          <Plus className="w-4 h-4" />
          New Announcement
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="glass-card p-6 space-y-4">
          <input required placeholder="Announcement Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" />
          <textarea required rows={3} placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input-field" />
          <button type="submit" className="btn-primary text-sm">Publish</button>
        </form>
      )}

      <div className="space-y-3">
        {announcements.map((a) => (
          <div key={a._id} className="glass-card p-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-semibold text-white">{a.title}</h2>
              <p className="text-sm text-slate-300 mt-1">{a.message}</p>
            </div>
            <button onClick={() => handleDelete(a._id)} className="text-red-400 hover:text-red-300">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminAnnouncements;
