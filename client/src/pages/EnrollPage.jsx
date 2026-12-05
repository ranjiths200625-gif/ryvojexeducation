import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import api from '../services/api';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext';

const enrollSchema = z.object({
  courseId: z.string().min(1, 'Please select a course'),
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email address is required'),
  mobile: z.string().min(10, 'Valid mobile number is required').max(15),
  dob: z.string().optional(),
  schoolOrCollege: z.string().min(2, 'School or college name is required'),
  educationLevel: z.enum(['School Student', 'College Student', 'Graduate', 'Other']),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  parentContact: z.string().optional(),
  consentAccepted: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the Terms and Privacy Policy' }),
  }),
});

const EnrollPage = () => {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [serverError, setServerError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(enrollSchema),
    defaultValues: {
      courseId: searchParams.get('course') || '',
      fullName: user?.fullName || '',
      email: user?.email || '',
      mobile: user?.mobile || '',
      schoolOrCollege: user?.schoolOrCollege || '',
      educationLevel: 'School Student',
      city: user?.city || '',
      state: user?.state || '',
    },
  });

  useEffect(() => {
    api.get('/courses').then(({ data }) => {
      setCourses(data.courses || []);
      const preselected = searchParams.get('course');
      if (preselected) setValue('courseId', preselected);
    });
  }, [searchParams, setValue]);

  const onSubmit = async (values) => {
    setServerError('');
    try {
      const { data } = await api.post('/enrollments', values);
      setConfirmation(data.enrollment);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to submit enrollment.');
    }
  };

  if (confirmation) {
    return (
      <>
        <SEO title="Enrollment Confirmed – RYVOJEX" canonicalPath="/enroll" />
        <div className="max-w-xl mx-auto px-4 py-20">
          <div className="glass-card p-8 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-white font-display">Enrollment Submitted!</h1>
            <p className="text-sm text-slate-300">
              Your enrollment request for <strong className="text-white">{confirmation.courseTitle}</strong> has been received.
            </p>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-xs text-slate-400 uppercase tracking-wider">Reference ID</div>
              <div className="text-xl font-mono font-bold text-purple-400 mt-1">{confirmation.referenceId}</div>
            </div>
            <p className="text-xs text-slate-400">
              Our team will review your request and assign your batch. If you haven&apos;t created a student account yet, register using the same email to track your status.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link to="/courses" className="btn-secondary flex-1">
                Browse More Courses
              </Link>
              <Link to={user ? '/dashboard/courses' : '/register'} className="btn-primary flex-1">
                {user ? 'Go to Dashboard' : 'Create Student Account'}
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Enroll Now – RYVOJEX"
        description="Enroll in RYVOJEX online programming courses for school and college students."
        canonicalPath="/enroll"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-bold text-white font-display">Student Enrollment</h1>
          <p className="text-slate-400 text-sm">
            Fill out the form below to request enrollment in a RYVOJEX programming course.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-6 sm:p-8 space-y-5">
          {serverError && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
              {serverError}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-200 mb-1.5">Select Course *</label>
            <select {...register('courseId')} className="input-field">
              <option value="">-- Choose a course --</option>
              {courses.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.title} ({c.difficulty} • {c.duration})
                </option>
              ))}
            </select>
            {errors.courseId && <p className="text-xs text-red-400 mt-1">{errors.courseId.message}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">Full Name *</label>
              <input {...register('fullName')} className="input-field" placeholder="Student full name" />
              {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">Email Address *</label>
              <input type="email" {...register('email')} className="input-field" placeholder="you@example.com" />
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">Mobile Number *</label>
              <input {...register('mobile')} className="input-field" placeholder="10-digit mobile number" />
              {errors.mobile && <p className="text-xs text-red-400 mt-1">{errors.mobile.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">Date of Birth</label>
              <input type="date" {...register('dob')} className="input-field" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">School / College Name *</label>
              <input {...register('schoolOrCollege')} className="input-field" placeholder="Institution name" />
              {errors.schoolOrCollege && (
                <p className="text-xs text-red-400 mt-1">{errors.schoolOrCollege.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">Education Level *</label>
              <select {...register('educationLevel')} className="input-field">
                <option value="School Student">School Student</option>
                <option value="College Student">College Student</option>
                <option value="Graduate">Graduate</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">City *</label>
              <input {...register('city')} className="input-field" placeholder="City" />
              {errors.city && <p className="text-xs text-red-400 mt-1">{errors.city.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">State *</label>
              <input {...register('state')} className="input-field" placeholder="State" />
              {errors.state && <p className="text-xs text-red-400 mt-1">{errors.state.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-200 mb-1.5">
              Parent / Guardian Contact (for minors)
            </label>
            <input
              {...register('parentContact')}
              className="input-field"
              placeholder="Parent/guardian phone number (recommended for school students)"
            />
          </div>

          <div className="flex items-start gap-2.5 pt-2">
            <input
              type="checkbox"
              id="consentAccepted"
              {...register('consentAccepted')}
              className="mt-1 rounded border-slate-700 bg-slate-900 text-purple-600 focus:ring-purple-500"
            />
            <label htmlFor="consentAccepted" className="text-xs text-slate-300 leading-relaxed">
              I agree to the{' '}
              <Link to="/terms-and-conditions" className="text-purple-400 underline">
                Terms & Conditions
              </Link>{' '}
              and{' '}
              <Link to="/privacy-policy" className="text-purple-400 underline">
                Privacy Policy
              </Link>
              .
            </label>
          </div>
          {errors.consentAccepted && (
            <p className="text-xs text-red-400">{errors.consentAccepted.message}</p>
          )}

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3">
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Submit Enrollment'}
          </button>
        </form>
      </div>
    </>
  );
};

export default EnrollPage;
