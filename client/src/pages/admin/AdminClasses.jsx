import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import api from '../../services/api';

const AdminClasses = () => {
  const [classes, setClasses] = useState([]);
  const [courses, setCourses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '',
    course: '',
    batch: '',
    instructorName: 'RYVOJEX Instructor',
    sessionDate: '',
    startTime: '7:00 PM IST',
    durationMinutes: 60,
    meetUrl: '',
  });

  const loadData = async () => {
    const [clRes, cRes, bRes] = await Promise.all([
      api.get('/classes'),
      api.get('/courses'),
      api.get('/batches'),
    ]);
    setClasses(clRes.data.classes || []);
    setCourses(cRes.data.courses || []);
    setBatches(bRes.data.batches || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/classes', form);
    setShowForm(false);
    loadData();
  };

  const handleDelete = async (id) => {
    await api.delete(`/classes/${id}`);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white font-display">Class Schedule</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm py-2 px-4">
          <Plus className="w-4 h-4" />
          Schedule Class
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="glass-card p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input required placeholder="Class Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" />
            <select required value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} className="input-field">
              <option value="">Select Course</option>
              {courses.map((c) => <option key={c._id} value={c._id}>{c.title}</option>)}
            </select>
            <select required value={form.batch} onChange={(e) => setForm({ ...form, batch: e.target.value })} className="input-field">
              <option value="">Select Batch</option>
              {batches.map((b) => <option key={b._id} value={b._id}>{b.name} ({b.code})</option>)}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input required type="date" value={form.sessionDate} onChange={(e) => setForm({ ...form, sessionDate: e.target.value })} className="input-field" />
            <input required placeholder="Start Time (e.g. 7:00 PM IST)" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} className="input-field" />
            <input required placeholder="Instructor Name" value={form.instructorName} onChange={(e) => setForm({ ...form, instructorName: e.target.value })} className="input-field" />
          </div>
          <input required type="url" placeholder="Google Meet URL (https://meet.google.com/...)" value={form.meetUrl} onChange={(e) => setForm({ ...form, meetUrl: e.target.value })} className="input-field" />
          <button type="submit" className="btn-primary text-sm">Save Class Session</button>
        </form>
      )}

      <div className="space-y-3">
        {classes.map((cls) => (
          <div key={cls._id} className="glass-card p-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-semibold text-white">{cls.title}</h2>
              <div className="text-xs text-slate-400">
                {cls.course?.title} • {cls.batch?.name} • {new Date(cls.sessionDate).toLocaleDateString()} at {cls.startTime}
              </div>
              <div className="text-xs text-blue-400 mt-1">{cls.meetUrl}</div>
            </div>
            <button onClick={() => handleDelete(cls._id)} className="text-red-400 hover:text-red-300">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminClasses;
