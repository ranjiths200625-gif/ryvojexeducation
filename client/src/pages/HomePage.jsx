import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Video,
  BookOpen,
  Award,
  CheckCircle2,
  ChevronDown,
  Terminal,
  Laptop,
  Users,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/SEO';

const languages = [
  'Python',
  'C Programming',
  'C++',
  'Java',
  'JavaScript',
  'HTML & CSS',
  'React.js',
  'Node.js',
  'SQL',
  'MERN Stack',
];

const faqs = [
  {
    q: 'Who can join RYVOJEX programming courses?',
    a: 'Our courses are designed for school students, college students, and complete beginners who want to build a strong foundation in programming and web development.',
  },
  {
    q: 'How are classes conducted?',
    a: 'Classes are conducted live online via Google Meet, accompanied by structured learning materials, notes, and coding exercises in your student dashboard.',
  },
  {
    q: 'Do I need prior coding experience?',
    a: 'No prior coding experience is required for our beginner courses such as Python, C Programming, HTML & CSS, and SQL.',
  },
  {
    q: 'Will I receive a certificate after completing a course?',
    a: 'Yes. RYVOJEX issues its own course completion certificate once you meet the internal course completion requirements, verifiable online via your Certificate ID.',
  },
];

const HomePage = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'RYVOJEX',
    description: 'Online Programming Education Platform for school students, college students, and beginners.',
    url: 'https://ryvojex.com',
  };

  return (
    <>
      <SEO
        title="RYVOJEX – Learn Programming. Build Your Future."
        description="Online programming education platform offering live Google Meet coding classes in Python, C, C++, Java, JavaScript, React, Node.js, and SQL for school and college students."
        canonicalPath="/"
        jsonLd={jsonLd}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.16),transparent_45%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              Online Programming Education Platform
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-tight">
              Learn Programming. <span className="gradient-text">Build Your Future.</span>
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Structured, beginner-friendly online coding classes for school students, college students, and aspiring developers. Learn through live Google Meet sessions, guided exercises, and real projects.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link to="/courses" className="btn-primary w-full sm:w-auto px-7 py-3.5 text-base">
                Explore Courses
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/enroll" className="btn-secondary w-full sm:w-auto px-7 py-3.5 text-base">
                Enroll Now
              </Link>
            </div>
          </div>

          {/* Language Showcase */}
          <div className="mt-16 pt-10 border-t border-slate-800/70">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6">
              Technologies & Languages You Can Learn
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {languages.map((lang) => (
                <span
                  key={lang}
                  className="px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-sm font-medium text-slate-200 hover:border-purple-500/40 transition-colors"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose RYVOJEX */}
      <section className="py-16 lg:py-24 bg-[#070b16] border-y border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-white font-display">Why Choose RYVOJEX?</h2>
            <p className="mt-3 text-slate-400">
              Built specifically for students who want clear explanations, structured practice, and real programming skills.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Video,
                title: 'Live Google Meet Classes',
                desc: 'Interactive online sessions where you can ask questions and learn concepts step by step.',
              },
              {
                icon: BookOpen,
                title: 'Structured Materials',
                desc: 'Access curated notes, PDFs, programming exercises, and assignments in your dashboard.',
              },
              {
                icon: Users,
                title: 'Batch & Community Access',
                desc: 'Learn alongside peers in organized batches with dedicated WhatsApp community support.',
              },
              {
                icon: Award,
                title: 'Completion Certificates',
                desc: 'Earn a verifiable RYVOJEX course completion certificate upon meeting course requirements.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="glass-card p-6 space-y-3 hover:border-purple-500/40 transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-purple-600/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Process */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-white font-display">How Learning Works</h2>
            <p className="mt-3 text-slate-400">A simple, transparent path from enrollment to certification.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Choose a Course', desc: 'Browse our programming catalogue and pick a course matching your level.' },
              { step: '02', title: 'Submit Enrollment', desc: 'Complete the enrollment form and receive your unique reference ID.' },
              { step: '03', title: 'Join Live Classes', desc: 'Get assigned to a batch, access Google Meet links, and study materials.' },
              { step: '04', title: 'Earn Certificate', desc: 'Complete coursework and download your verifiable completion certificate.' },
            ].map((s) => (
              <div key={s.step} className="glass-card p-6 relative">
                <span className="text-3xl font-extrabold gradient-text font-display">{s.step}</span>
                <h3 className="mt-3 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beginner Friendly + Categories */}
      <section className="py-16 lg:py-20 bg-[#070b16] border-y border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 text-blue-400 text-sm font-medium">
              <Terminal className="w-4 h-4" />
              Beginner-Friendly Approach
            </div>
            <h2 className="text-3xl font-bold text-white font-display">
              Designed for School & College Students
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Starting programming can feel overwhelming. At RYVOJEX, we break down complex topics into clear, practical lessons—starting from basic logic and syntax all the way to full-stack web applications.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {[
                'Step-by-step explanations without jargon',
                'Practical coding exercises and mini-projects',
                'Dedicated student portal for schedules and materials',
              ].map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Programming Languages', desc: 'Python, C, C++, Java', icon: Code2 },
              { title: 'Web Development', desc: 'HTML, CSS, JavaScript, React.js', icon: Laptop },
              { title: 'Database & Backend', desc: 'Node.js, SQL & Databases', icon: Terminal },
              { title: 'Full Stack', desc: 'Complete MERN Stack', icon: Sparkles },
            ].map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.title}
                  to={`/courses?category=${encodeURIComponent(cat.title)}`}
                  className="glass-card p-5 hover:border-blue-500/40 transition-all group"
                >
                  <Icon className="w-6 h-6 text-blue-400 mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-white">{cat.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{cat.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white font-display text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={faq.q} className="glass-card overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-medium text-white"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-4 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto glass-card p-8 sm:p-12 text-center bg-gradient-to-br from-purple-900/30 via-[#0b1021] to-blue-900/30 border-purple-500/30">
          <h2 className="text-3xl font-bold text-white font-display">Ready to Start Coding?</h2>
          <p className="mt-3 text-slate-300 max-w-xl mx-auto">
            Explore our programming courses or submit your enrollment request today.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/enroll" className="btn-primary px-8 py-3">
              Enroll Now
            </Link>
            <Link to="/courses" className="btn-secondary px-8 py-3">
              View All Courses
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
