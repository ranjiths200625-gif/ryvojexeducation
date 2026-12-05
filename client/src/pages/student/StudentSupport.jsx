import { Link } from 'react-router-dom';
import { Mail, HelpCircle } from 'lucide-react';

const StudentSupport = () => {
  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-white font-display">Help & Support</h1>
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-3 text-purple-400">
          <HelpCircle className="w-6 h-6" />
          <h2 className="font-semibold text-white">Need Assistance?</h2>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          If you have questions about your batch assignment, Google Meet links, or learning materials, reach out to our support team.
        </p>
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <Mail className="w-4 h-4 text-blue-400" />
          <span>contact@ryvojex.com</span>
        </div>
        <Link to="/contact" className="btn-secondary text-sm inline-flex">
          Open Contact Form
        </Link>
      </div>
    </div>
  );
};

export default StudentSupport;
