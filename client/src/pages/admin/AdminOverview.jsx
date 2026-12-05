import { useEffect, useState } from 'react';
import { Users, ClipboardCheck, BookOpen, Layers, Award, CheckCircle2 } from 'lucide-react';
import api from '../../services/api';

const AdminOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats').then(({ data }) => {
      setStats(data.stats);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-48 glass-card animate-pulse" />;

  const cards = [
    { label: 'Total Students', value: stats?.totalStudents ?? 0, icon: Users, color: 'text-blue-400' },
    { label: 'Pending Enrollments', value: stats?.pendingEnrollments ?? 0, icon: ClipboardCheck, color: 'text-amber-400' },
    { label: 'Approved Enrollments', value: stats?.approvedEnrollments ?? 0, icon: CheckCircle2, color: 'text-emerald-400' },
    { label: 'Total Courses', value: stats?.totalCourses ?? 0, icon: BookOpen, color: 'text-purple-400' },
    { label: 'Active Batches', value: stats?.activeBatches ?? 0, icon: Layers, color: 'text-cyan-400' },
    { label: 'Completed Courses', value: stats?.completedCourses ?? 0, icon: Award, color: 'text-indigo-400' },
    { label: 'Certificates Issued', value: stats?.certificatesIssued ?? 0, icon: Award, color: 'text-pink-400' },
  ];

  const totalEnr = (stats?.enrollmentsByStatus || []).reduce((acc, s) => acc + s.count, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white font-display">Admin Overview</h1>
        <p className="text-sm text-slate-400">Live platform metrics from MongoDB.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="glass-card p-5 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-400">{c.label}</div>
                <div className="text-2xl font-bold text-white mt-1">{c.value}</div>
              </div>
              <Icon className={`w-6 h-6 ${c.color}`} />
            </div>
          );
        })}
      </div>

      <div className="glass-card p-6 space-y-4">
        <h2 className="font-semibold text-white">Enrollment Distribution</h2>
        {totalEnr === 0 ? (
          <p className="text-sm text-slate-400">No enrollments recorded yet.</p>
        ) : (
          <div className="space-y-3">
            {stats.enrollmentsByStatus.map((item) => {
              const pct = Math.round((item.count / totalEnr) * 100);
              return (
                <div key={item._id} className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-300 capitalize">
                    <span>{item._id}</span>
                    <span>{item.count} ({pct}%)</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOverview;
