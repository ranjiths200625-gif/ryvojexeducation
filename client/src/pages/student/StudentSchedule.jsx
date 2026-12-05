import { useEffect, useState } from 'react';
import { Calendar, Video } from 'lucide-react';
import api from '../../services/api';

const StudentSchedule = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/classes/my').then(({ data }) => {
      setClasses(data.classes || []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-40 glass-card animate-pulse" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white font-display">Class Schedule</h1>

      {classes.length === 0 ? (
        <div className="glass-card p-10 text-center space-y-2">
          <Calendar className="w-10 h-10 text-slate-500 mx-auto" />
          <p className="text-sm text-slate-400">
            No classes scheduled yet. Class links appear once your enrollment is approved and assigned to a batch.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {classes.map((cls) => (
            <div key={cls._id} className="glass-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold text-white">{cls.title}</h2>
                  <span className="px-2 py-0.5 rounded-full text-[11px] capitalize bg-blue-500/15 text-blue-300">
                    {cls.status}
                  </span>
                </div>
                <div className="text-xs text-slate-400">
                  {cls.course?.title} • Batch: {cls.batch?.name} • Instructor: {cls.instructorName}
                </div>
                <div className="text-xs text-slate-300">
                  {new Date(cls.sessionDate).toLocaleDateString()} at {cls.startTime} ({cls.durationMinutes} mins)
                </div>
              </div>

              {cls.status !== 'cancelled' && (
                <a
                  href={cls.meetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary text-xs py-2 px-4 shrink-0"
                >
                  <Video className="w-4 h-4" />
                  Join Google Meet
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentSchedule;
