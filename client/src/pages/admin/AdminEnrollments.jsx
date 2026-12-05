import { useEffect, useState, useCallback } from 'react';
import api from '../../services/api';

const AdminEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [batches, setBatches] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [eRes, bRes] = await Promise.all([
        api.get('/enrollments', { params: { status: statusFilter } }),
        api.get('/batches'),
      ]);
      setEnrollments(eRes.data.enrollments || []);
      setBatches(bRes.data.batches || []);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateEnrollment = async (id, payload) => {
    await api.put(`/enrollments/${id}`, payload);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-white font-display">Enrollments</h1>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field w-48 py-2 text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="completed">Completed</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="glass-card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 text-xs uppercase text-slate-400">
            <tr>
              <th className="p-4">Ref ID</th>
              <th className="p-4">Student</th>
              <th className="p-4">Course</th>
              <th className="p-4">Batch</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {loading ? (
              <tr><td colSpan={6} className="p-6 text-center text-slate-400">Loading...</td></tr>
            ) : enrollments.length === 0 ? (
              <tr><td colSpan={6} className="p-6 text-center text-slate-400">No enrollments found.</td></tr>
            ) : (
              enrollments.map((enr) => (
                <tr key={enr._id} className="hover:bg-slate-900/40">
                  <td className="p-4 font-mono text-xs text-purple-300">{enr.referenceId}</td>
                  <td className="p-4">
                    <div className="font-medium text-white">{enr.fullName}</div>
                    <div className="text-xs text-slate-400">{enr.email}</div>
                  </td>
                  <td className="p-4 text-slate-300">{enr.course?.title}</td>
                  <td className="p-4">
                    <select
                      value={enr.batch?._id || ''}
                      onChange={(e) => updateEnrollment(enr._id, { batchId: e.target.value })}
                      className="input-field py-1 px-2 text-xs w-40"
                    >
                      <option value="">Unassigned</option>
                      {batches
                        .filter((b) => b.course?._id === enr.course?._id)
                        .map((b) => (
                          <option key={b._id} value={b._id}>
                            {b.name} ({b.code})
                          </option>
                        ))}
                    </select>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded-full text-xs capitalize bg-blue-500/15 text-blue-300">
                      {enr.status}
                    </span>
                  </td>
                  <td className="p-4 flex flex-wrap gap-2">
                    {enr.status === 'pending' && (
                      <>
                        <button
                          onClick={() => updateEnrollment(enr._id, { status: 'approved' })}
                          className="text-xs text-emerald-400 hover:underline"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateEnrollment(enr._id, { status: 'rejected' })}
                          className="text-xs text-red-400 hover:underline"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {enr.status === 'approved' && (
                      <button
                        onClick={() => updateEnrollment(enr._id, { status: 'completed' })}
                        className="text-xs text-purple-400 hover:underline"
                      >
                        Mark Completed
                      </button>
                    )}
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

export default AdminEnrollments;
