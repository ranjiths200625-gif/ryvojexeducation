import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import api from '../../services/api';

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '',
    shortDescription: '',
    description: '',
    category: 'Programming Languages',
    difficulty: 'Beginner',
    duration: '8 Weeks',
  });

  const loadCourses = async () => {
    const { data } = await api.get('/courses', { params: { includeUnpublished: 'true' } });
    setCourses(data.courses || []);
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/courses', form);
    setForm({
      title: '',
      shortDescription: '',
      description: '',
      category: 'Programming Languages',
      difficulty: 'Beginner',
      duration: '8 Weeks',
    });
    setShowForm(false);
    loadCourses();
  };

  const togglePublish = async (course) => {
    await api.put(`/courses/${course._id}`, { isPublished: !course.isPublished });
    loadCourses();
  };

  const handleDelete = async (id) => {
    await api.delete(`/courses/${id}`);
    loadCourses();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white font-display">Courses</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm py-2 px-4">
          <Plus className="w-4 h-4" />
          Add Course
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="glass-card p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Course Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input-field"
            />
            <input
              required
              placeholder="Duration (e.g., 8 Weeks)"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="input-field"
            >
              <option>Programming Languages</option>
              <option>Web Development</option>
              <option>Database & Backend</option>
              <option>Full Stack</option>
            </select>
            <select
              value={form.difficulty}
              onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
              className="input-field"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
          <input
            required
            placeholder="Short Description"
            value={form.shortDescription}
            onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            className="input-field"
          />
          <textarea
            required
            rows={3}
            placeholder="Full Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="input-field"
          />
          <button type="submit" className="btn-primary text-sm">Save Course</button>
        </form>
      )}

      <div className="glass-card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 text-xs uppercase text-slate-400">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Level</th>
              <th className="p-4">Published</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {courses.map((c) => (
              <tr key={c._id} className="hover:bg-slate-900/40">
                <td className="p-4 font-medium text-white">{c.title}</td>
                <td className="p-4 text-slate-300">{c.category}</td>
                <td className="p-4 text-slate-400">{c.difficulty}</td>
                <td className="p-4">
                  <button
                    onClick={() => togglePublish(c)}
                    className={`px-2 py-0.5 rounded-full text-xs ${
                      c.isPublished ? 'bg-emerald-500/15 text-emerald-300' : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {c.isPublished ? 'Published' : 'Hidden'}
                  </button>
                </td>
                <td className="p-4">
                  <button onClick={() => handleDelete(c._id)} className="text-red-400 hover:text-red-300">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCourses;
