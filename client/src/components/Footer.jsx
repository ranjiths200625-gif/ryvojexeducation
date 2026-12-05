import { Link } from 'react-router-dom';
import { Code2, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04060c] text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <Code2 className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-white font-display">RYVOJEX</span>
          </Link>
          <p className="text-sm leading-relaxed">
            Learn Programming. Build Your Future. Online programming education for school students, college students, and beginners.
          </p>
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Mail className="w-4 h-4 text-purple-400" />
            <span>contact@ryvojex.com</span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Platform</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/courses" className="hover:text-white transition-colors">Courses</Link></li>
            <li><Link to="/enroll" className="hover:text-white transition-colors">Enroll Now</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/verify-certificate" className="hover:text-white transition-colors">Verify Certificate</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Student Portal</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/login" className="hover:text-white transition-colors">Student Login</Link></li>
            <li><Link to="/register" className="hover:text-white transition-colors">Create Account</Link></li>
            <li><Link to="/forgot-password" className="hover:text-white transition-colors">Reset Password</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
            <li><Link to="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link></li>
            <li><Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link></li>
            <li><Link to="/certificate-disclaimer" className="hover:text-white transition-colors">Certificate Disclaimer</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/60 py-5 px-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} RYVOJEX. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
