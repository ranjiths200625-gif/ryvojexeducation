import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Clock, BarChart, ArrowRight, BookOpen } from 'lucide-react';
import api from '../services/api';
import SEO from '../components/SEO';

const categories = ['All', 'Programming Languages', 'Web Development', 'Database & Backend', 'Full Stack'];
const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const CoursesPage = () => {
  const [searchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [difficulty, setDifficulty] = useState('All');

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get('/courses', {
          params: { search, category, difficulty },
        });
        setCourses(data.courses || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load courses.');
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [search, category, difficulty]);

  return (
    <>
      <SEO
        title="Programming Courses – RYVOJEX"
        description="Browse online programming courses in Python, C, C++, Java, JavaScript, HTML & CSS, React.js, Node.js, Full Stack Web Development, and SQL."
        canonicalPath="/courses"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-white font-display">Programming Courses</h1>
          <p className="text-slate-400 max-w-2xl">
            Explore our structured online courses designed for school students, college students, and beginners.
          </p>
        </div>

        {/* Filters */}
        <div className="glass-card p-4 flex flex-col md:flex-row gap-4 items-stretch md:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses (e.g., Python, React, SQL)..."
              className="input-field pl-10"
              aria-label="Search courses"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-field md:w-56"
            aria-label="Filter by category"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Categories' : c}
              </option>
            ))}
          </select>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="input-field md:w-44"
            aria-label="Filter by difficulty"
          >
            {difficulties.map((d) => (
              <option key={d} value={d}>
                {d === 'All' ? 'All Levels' : d}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="glass-card p-6 h-64 animate-pulse space-y-4">
                <div className="h-5 w-24 bg-slate-800 rounded" />
                <div className="h-6 w-3/4 bg-slate-800 rounded" />
                <div className="h-16 bg-slate-800/70 rounded" />
              </div>
            ))}
          </div>
        ) : courses.length === 0 ? (
          <div className="glass-card p-12 text-center space-y-3">
            <BookOpen className="w-10 h-10 text-slate-500 mx-auto" />
            <h2 className="text-lg font-semibold text-white">No courses found</h2>
            <p className="text-sm text-slate-400">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course._id}
                className="glass-card p-6 flex flex-col justify-between hover:border-purple-500/40 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-purple-500/15 text-purple-300 border border-purple-500/30">
                      {course.category}
                    </span>
                    <span className="text-xs font-medium text-emerald-400">{course.status}</span>
                  </div>

                  <h2 className="text-xl font-bold text-white font-display">{course.title}</h2>
                  <p className="text-sm text-slate-400 line-clamp-3">{course.shortDescription}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <BarChart className="w-3.5 h-3.5 text-blue-400" />
                      {course.difficulty}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-purple-400" />
                      {course.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link to={`/courses/${course.slug}`} className="btn-secondary text-xs py-2 flex-1">
                      View Details
                    </Link>
                    <Link to={`/enroll?course=${course._id}`} className="btn-primary text-xs py-2 flex-1">
                      Enroll
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default CoursesPage;
