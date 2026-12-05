import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import api from '../../services/api';

const AdminMaterials = () => {
  const [materials, setMaterials] = useState([]);
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '',
    course: '',
    type: 'note',
    description: '',
    externalUrl: '',
    content: '',
  });
  const [file, setFile] = useState(null);

  const loadData = async () => {
    const [mRes, cRes] = await Promise.all([api.get('/materials'), api.get('/courses')]);
    setMaterials(mRes.data.materials || []);
    setCourses(cRes.data.courses || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (file) fd.append('file', file);
    await api.post('/materials', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    setShowForm(false);
    setFile(null);
    loadData();
  };

  const handleDelete = async (id) => {
    await api.delete(`/materials/${id}`);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white font-display">Learning Materials</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm py-2 px-4">
          <Plus className="w-4 h-4" />
          Add Material
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="glass-card p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" />
            <select required value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} className="input-field">
              <option value="">Select Course</option>
              {courses.map((c) => <option key={c._id} value={c._id}>{c.title}</option>)}
            </select>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="input-field">
              <option value="pdf">PDF</option>
              <option value="note">Note</option>
              <option value="exercise">Exercise</option>
              <option value="reference">Reference Link</option>
              <option value="assignment">Assignment</option>
            </select>
          </div>
          <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" />
          <input placeholder="External URL (Optional)" value={form.externalUrl} onChange={(e) => setForm({ ...form, externalUrl: e.target.value })} className="input-field" />
          <textarea rows={3} placeholder="Text Content / Notes (Optional)" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="input-field" />
          <div>
            <label className="block text-xs text-slate-400 mb-1">Upload PDF / File (Optional, max 10MB)</label>
            <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="text-sm text-slate-300" />
          </div>
          <button type="submit" className="btn-primary text-sm">Upload Material</button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {materials.map((m) => (
          <div key={m._id} className="glass-card p-5 flex items-start justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase text-purple-300">{m.type} • {m.course?.title}</span>
              <h2 className="font-semibold text-white mt-1">{m.title}</h2>
              <p className="text-xs text-slate-400 mt-1">{m.description}</p>
            </div>
            <button onClick={() => handleDelete(m._id)} className="text-red-400 hover:text-red-300">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminMaterials;
