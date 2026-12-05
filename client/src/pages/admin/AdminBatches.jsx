import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import api from '../../services/api';

const AdminBatches = () => {
  const [batches, setBatches] = useState([]);
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    code: '',
    course: '',
    startDate: '',
    endDate: '',
    scheduleText: 'Mon, Wed, Fri • 7:00 PM IST',
    instructorName: 'RYVOJEX Instructor',
    whatsappLink: '',
    status: 'active',
  });

  const loadData = async () => {
    const [bRes, cRes] = await Promise.all([api.get('/batches'), api.get('/courses')]);
    setBatches(bRes.data.batches || []);
    setCourses(cRes.data.courses || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/batches', form);
    setShowForm(false);
    loadData();
  };

  const handleDelete = async (id) => {
    await api.delete(`/batches/${id}`);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white font-display">Batches & WhatsApp Groups</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm py-2 px-4">
          <Plus className="w-4 h-4" />
          Create Batch
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="glass-card p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input required placeholder="Batch Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
            <input required placeholder="Batch Code (e.g., PY-2026-A)" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="input-field uppercase" />
            <select required value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} className="input-field">
              <option value="">Select Course</option>
              {courses.map((c) => <option key={c._id} value={c._id}>{c.title}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input required type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="input-field" />
            <input required type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="input-field" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input required placeholder="Schedule (e.g. Mon/Wed/Fri 7 PM)" value={form.scheduleText} onChange={(e) => setForm({ ...form, scheduleText: e.target.value })} className="input-field" />
            <input placeholder="WhatsApp Group Invite Link (Optional)" value={form.whatsappLink} onChange={(e) => setForm({ ...form, whatsappLink: e.target.value })} className="input-field" />
          </div>
          <button type="submit" className="btn-primary text-sm">Save Batch</button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {batches.map((b) => (
          <div key={b._id} className="glass-card p-5 space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-semibold text-white">{b.name} ({b.code})</h2>
                <div className="text-xs text-purple-300">{b.course?.title}</div>
              </div>
              <button onClick={() => handleDelete(b._id)} className="text-red-400 hover:text-red-300">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-slate-400">{b.scheduleText}</div>
            {b.whatsappLink && (
              <div className="text-xs text-emerald-400 truncate">WhatsApp: {b.whatsappLink}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminBatches;
