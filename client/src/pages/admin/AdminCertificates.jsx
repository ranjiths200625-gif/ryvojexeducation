import { useEffect, useState } from 'react';
import { Award } from 'lucide-react';
import api from '../../services/api';

const AdminCertificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [completedEnrollments, setCompletedEnrollments] = useState([]);
  const [selectedEnrollment, setSelectedEnrollment] = useState('');
  const [msg, setMsg] = useState('');

  const loadData = async () => {
    const [cRes, eRes] = await Promise.all([
      api.get('/certificates'),
      api.get('/enrollments', { params: { status: 'completed' } }),
    ]);
    setCertificates(cRes.data.certificates || []);
    setCompletedEnrollments(eRes.data.enrollments || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleIssue = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      await api.post('/certificates', { enrollmentId: selectedEnrollment });
      setSelectedEnrollment('');
      setMsg('Certificate issued successfully.');
      loadData();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Failed to issue certificate.');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white font-display">Certificates</h1>

      <form onSubmit={handleIssue} className="glass-card p-6 space-y-4">
        <h2 className="font-semibold text-white">Issue Certificate for Completed Enrollment</h2>
        {msg && <div className="text-sm text-blue-300">{msg}</div>}
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            required
            value={selectedEnrollment}
            onChange={(e) => setSelectedEnrollment(e.target.value)}
            className="input-field flex-1"
          >
            <option value="">-- Select Completed Enrollment --</option>
            {completedEnrollments.map((enr) => (
              <option key={enr._id} value={enr._id}>
                {enr.fullName} — {enr.course?.title} ({enr.referenceId})
              </option>
            ))}
          </select>
          <button type="submit" className="btn-primary text-sm px-6">
            <Award className="w-4 h-4" />
            Issue Certificate
          </button>
        </div>
      </form>

      <div className="glass-card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 text-xs uppercase text-slate-400">
            <tr>
              <th className="p-4">Certificate ID</th>
              <th className="p-4">Student</th>
              <th className="p-4">Course</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {certificates.map((c) => (
              <tr key={c._id}>
                <td className="p-4 font-mono text-purple-300">{c.certificateId}</td>
                <td className="p-4 text-white">{c.studentName}</td>
                <td className="p-4 text-slate-300">{c.courseName}</td>
                <td className="p-4 text-slate-400">{new Date(c.completionDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCertificates;
