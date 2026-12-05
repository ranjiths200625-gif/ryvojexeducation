import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, MessageCircle, Send, CheckCircle2, Loader2 } from 'lucide-react';
import api from '../services/api';
import SEO from '../components/SEO';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional(),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

const ContactPage = () => {
  const [settings, setSettings] = useState(null);
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(contactSchema) });

  useEffect(() => {
    api.get('/settings').then(({ data }) => setSettings(data.settings)).catch(() => {});
  }, []);

  const onSubmit = async (values) => {
    setServerError('');
    try {
      await api.post('/contact', values);
      setSent(true);
      reset();
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to send message.');
    }
  };

  return (
    <>
      <SEO
        title="Contact Us – RYVOJEX"
        description="Get in touch with RYVOJEX for course inquiries, student support, or enrollment assistance."
        canonicalPath="/contact"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-white font-display">Contact Us</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Have questions about our programming courses, schedules, or enrollment? Send us a message and our team will respond.
          </p>

          <div className="glass-card p-5 space-y-4 text-sm">
            <div className="flex items-center gap-3 text-slate-300">
              <Mail className="w-5 h-5 text-purple-400" />
              <span>{settings?.officialEmail || 'contact@ryvojex.com'}</span>
            </div>
            {settings?.whatsappCommunityLink && (
              <a
                href={settings.whatsappCommunityLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-emerald-400 hover:underline"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Join WhatsApp Community</span>
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-6 sm:p-8 space-y-5">
            {sent && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Thank you! Your message has been received.
              </div>
            )}
            {serverError && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
                {serverError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">Your Name *</label>
                <input {...register('name')} className="input-field" placeholder="Full name" />
                {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">Email *</label>
                <input type="email" {...register('email')} className="input-field" placeholder="you@example.com" />
                {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">Phone (Optional)</label>
                <input {...register('phone')} className="input-field" placeholder="Mobile number" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">Subject *</label>
                <input {...register('subject')} className="input-field" placeholder="Course inquiry" />
                {errors.subject && <p className="text-xs text-red-400 mt-1">{errors.subject.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">Message *</label>
              <textarea
                rows={4}
                {...register('message')}
                className="input-field"
                placeholder="Write your message here..."
              />
              {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting} className="btn-primary px-6 py-3">
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              Send Message
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
