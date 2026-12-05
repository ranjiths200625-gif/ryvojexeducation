import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, MessageCircle } from 'lucide-react';
import api from '../../services/api';

const StudentCourses = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/enrollments/my').then(({ data }) => {
      setEnrollments(data.enrollments || []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-40 glass-card animate-pulse" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white font-display">My Courses</h1>

      {enrollments.length === 0 ? (
        <div className="glass-card p-10 text-center space-y-3">
          <BookOpen className="w-10 h-10 text-slate-500 mx-auto" />
          <p className="text-slate-400 text-sm">You have not enrolled in any courses yet.</p>
          <Link to="/courses" className="btn-primary text-sm">Browse Courses</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {enrollments.map((enr) => (
            <div key={enr._id} className="glass-card p-6 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold text-white">{enr.course?.title}</h2>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">Ref: {enr.referenceId}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-medium capitalize bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  {enr.status}
                </span>
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Progress</span>
                  <span>{enr.progress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                    style={{ width: `${enr.progress}%` }}
                  />
                </div>
              </div>

              {enr.batch && (
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-1">
                  <div className="text-slate-300 font-medium">
                    Batch: {enr.batch.name} ({enr.batch.code})
                  </div>
                  <div className="text-slate-400">Schedule: {enr.batch.scheduleText}</div>
                  {enr.batch.whatsappLink && (
                    <a
                      href={enr.batch.whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-emerald-400 hover:underline pt-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Join Batch WhatsApp Group
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentCourses;
