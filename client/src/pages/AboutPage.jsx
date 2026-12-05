import { Target, Eye, Compass, BookOpen, ShieldCheck, Users } from 'lucide-react';
import SEO from '../components/SEO';

const AboutPage = () => {
  return (
    <>
      <SEO
        title="About Us – RYVOJEX"
        description="Learn about RYVOJEX, our mission, vision, and commitment to accessible online programming education for school and college students."
        canonicalPath="/about"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl font-bold text-white font-display">About RYVOJEX</h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            RYVOJEX is an online programming education platform dedicated to helping school students, college students, and beginners build strong foundations in computer programming and software development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-7 space-y-3">
            <Target className="w-7 h-7 text-purple-400" />
            <h2 className="text-xl font-semibold text-white">Our Mission</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              To make structured, high-quality programming education accessible online through live interactive classes, practical exercises, and clear mentorship.
            </p>
          </div>
          <div className="glass-card p-7 space-y-3">
            <Eye className="w-7 h-7 text-blue-400" />
            <h2 className="text-xl font-semibold text-white">Our Vision</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              To empower students across schools and colleges with the problem-solving mindset and technical skills needed to build real software.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Compass,
              title: 'Educational Objectives',
              desc: 'Focus on core programming logic, clean code habits, and hands-on understanding rather than rote memorization.',
            },
            {
              icon: BookOpen,
              title: 'Our Learning Approach',
              desc: 'Live Google Meet sessions paired with organized notes, assignments, and batch-level community support.',
            },
            {
              icon: ShieldCheck,
              title: 'Commitment to Students',
              desc: 'Transparent communication, student data privacy, and structured progress tracking from enrollment to completion.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass-card p-6 space-y-3">
                <Icon className="w-6 h-6 text-cyan-400" />
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="glass-card p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Our Team</h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              RYVOJEX is operated by a dedicated team of programming educators, curriculum designers, and software engineers committed to guiding students through their coding journey.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
