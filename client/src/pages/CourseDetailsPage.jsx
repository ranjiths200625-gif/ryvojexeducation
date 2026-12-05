import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, BarChart, CheckCircle2, Video, Award, ArrowLeft, ArrowRight } from 'lucide-react';
import api from '../services/api';
import SEO from '../components/SEO';

const CourseDetailsPage = () => {
  const { slug } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourse = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/courses/${slug}`);
        setCourse(data.course);
      } catch (err) {
        setError(err.response?.data?.message || 'Course not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 space-y-6 animate-pulse">
        <div className="h-8 w-48 bg-slate-800 rounded" />
        <div className="h-12 w-3/4 bg-slate-800 rounded" />
        <div className="h-40 bg-slate-800/70 rounded-2xl" />
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-white">Course Not Found</h1>
        <p className="text-slate-400">{error}</p>
        <Link to="/courses" className="btn-secondary">
          <ArrowLeft className="w-4 h-4" />
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${course.title} – RYVOJEX`}
        description={course.shortDescription}
        canonicalPath={`/courses/${course.slug}`}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <Link to="/courses" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
          <ArrowLeft className="w-4 h-4" />
          Back to Courses
        </Link>

        <div className="glass-card p-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/15 text-purple-300 border border-purple-500/30">
              {course.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-slate-300">
              <BarChart className="w-3.5 h-3.5 text-blue-400" />
              {course.difficulty}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-slate-300">
              <Clock className="w-3.5 h-3.5 text-purple-400" />
              {course.duration}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-white font-display">{course.title}</h1>
          <p className="text-slate-300 leading-relaxed">{course.description}</p>

          <div className="pt-2">
            <Link to={`/enroll?course=${course._id}`} className="btn-primary px-7 py-3">
              Enroll in this Course
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6 space-y-4">
            <h2 className="text-xl font-semibold text-white">Learning Outcomes</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {course.learningOutcomes?.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-6 space-y-4">
            <h2 className="text-xl font-semibold text-white">Prerequisites & Eligibility</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              {course.prerequisites?.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-400 pt-2 border-t border-slate-800">{course.eligibility}</p>
          </div>
        </div>

        <div className="glass-card p-6 space-y-4">
          <h2 className="text-xl font-semibold text-white">Course Syllabus</h2>
          <div className="space-y-4">
            {course.syllabus?.map((mod) => (
              <div key={mod.moduleTitle} className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                <h3 className="font-semibold text-white">{mod.moduleTitle}</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {mod.topics?.map((t) => (
                    <li
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 text-xs text-slate-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6 space-y-2">
            <div className="flex items-center gap-2 text-blue-400 font-semibold">
              <Video className="w-5 h-5" />
              Course Delivery
            </div>
            <p className="text-sm text-slate-300">{course.deliveryMethod}</p>
          </div>
          <div className="glass-card p-6 space-y-2">
            <div className="flex items-center gap-2 text-purple-400 font-semibold">
              <Award className="w-5 h-5" />
              Certificate Information
            </div>
            <p className="text-sm text-slate-300">{course.certificateInfo}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default CourseDetailsPage;
