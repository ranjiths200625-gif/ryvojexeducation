import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, Megaphone, Award, Video, ArrowRight } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const StudentOverview = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [classes, setClasses] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/enrollments/my'),
      api.get('/classes/my'),
      api.get('/announcements/my'),
      api.get('/certificates/my'),
    ])
      .then(([eRes, clRes, aRes, ceRes]) => {
        setEnrollments(eRes.data.enrollments || []);
        setClasses(clRes.data.classes || []);
        setAnnouncements(aRes.data.announcements || []);
        setCertificates(ceRes.data.certificates || []);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="h-40 glass-card animate-pulse" />;
  }

  const upcomingClasses = classes.filter((c) => c.status === 'scheduled' || c.status === 'live').slice(0, 3);
  const completedCount = enrollments.filter((e) => e.status === 'completed').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white font-display">
          Welcome back, {user?.fullName}
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Track your courses, upcoming Google Meet classes, and certificates.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Enrolled Courses', value: enrollments.length, icon: BookOpen, color: 'text-purple-400' },
          { label: 'Upcoming Classes', value: upcomingClasses.length, icon: Calendar, color: 'text-blue-400' },
          { label: 'Completed Courses', value: completedCount, icon: Award, color: 'text-emerald-400' },
          { label: 'Certificates', value: certificates.length, icon: Award, color: 'text-cyan-400' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-card p-5 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-400">{stat.label}</div>
                <div className="text-2xl font-bold text-white mt-1">{stat.value}</div>
              </div>
              <Icon className={`w-7 h-7 ${stat.color}`} />
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <Video className="w-4 h-4 text-blue-400" />
              Upcoming Classes
            </h2>
            <Link to="/dashboard/schedule" className="text-xs text-purple-400 hover:underline">
              View All
            </Link>
          </div>
          {upcomingClasses.length === 0 ? (
            <p className="text-sm text-slate-400">No upcoming classes scheduled yet.</p>
          ) : (
            <div className="space-y-3">
              {upcomingClasses.map((cls) => (
                <div key={cls._id} className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-medium text-white text-sm">{cls.title}</div>
                    <div className="text-xs text-slate-400">
                      {cls.course?.title} • {new Date(cls.sessionDate).toLocaleDateString()} at {cls.startTime}
                    </div>
                  </div>
                  <a
                    href={cls.meetUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary text-xs py-1.5 px-3 shrink-0"
                  >
                    Join Meet
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-purple-400" />
              Recent Announcements
            </h2>
            <Link to="/dashboard/announcements" className="text-xs text-purple-400 hover:underline">
              View All
            </Link>
          </div>
          {announcements.length === 0 ? (
            <p className="text-sm text-slate-400">No announcements yet.</p>
          ) : (
            <div className="space-y-3">
              {announcements.slice(0, 3).map((a) => (
                <div key={a._id} className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                  <div className="font-medium text-white text-sm">{a.title}</div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{a.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {enrollments.length === 0 && (
        <div className="glass-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-white">Not enrolled in any course yet?</h3>
            <p className="text-sm text-slate-400">Explore our programming courses and submit your enrollment.</p>
          </div>
          <Link to="/courses" className="btn-primary text-sm">
            Explore Courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
};

export default StudentOverview;
