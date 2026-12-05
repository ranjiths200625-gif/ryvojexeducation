import { useEffect, useState, useCallback } from 'react';
import { Search } from 'lucide-react';
import api from '../../services/api';

const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/students', { params: { search } });
      setStudents(data.students || []);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const toggleStatus = async (id) => {
    await api.patch(`/admin/students/${id}/toggle`);
    fetchStudents();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-white font-display">Students</h1>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search students..."
            className="input-field pl-9 py-2 text-sm"
          />
        </div>
      </div>

      <div className="glass-card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 text-xs uppercase text-slate-400">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Institution</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {loading ? (
              <tr><td colSpan={5} className="p-6 text-center text-slate-400">Loading...</td></tr>
            ) : students.length === 0 ? (
              <tr><td colSpan={5} className="p-6 text-center text-slate-400">No students found.</td></tr>
            ) : (
              students.map((s) => (
                <tr key={s._id} className="hover:bg-slate-900/40">
                  <td className="p-4 font-medium text-white">{s.fullName}</td>
                  <td className="p-4 text-slate-300">{s.email}</td>
                  <td className="p-4 text-slate-400">{s.schoolOrCollege || '-'}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${s.isActive ? 'bg-emerald-500/15 text-emerald-300' : 'bg-red-500/15 text-red-300'}`}>
                      {s.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleStatus(s._id)}
                      className="text-xs text-blue-400 hover:underline"
                    >
                      {s.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminStudents;
