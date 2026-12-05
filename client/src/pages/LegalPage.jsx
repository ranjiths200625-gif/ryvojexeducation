import SEO from '../components/SEO';

const legalContent = {
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy-policy',
    note: 'Requires legal review prior to commercial launch.',
    body: [
      'RYVOJEX collects student registration and enrollment information (such as name, email, mobile number, school/college, city, state, and parent/guardian contact where applicable) solely to deliver online programming courses, manage batches, and issue completion certificates.',
      'We do not sell or publicly expose private student data. Access to student records is restricted to authorized administrators.',
      'Authentication uses secure HTTP-only cookies. If you have questions about your data, contact contact@ryvojex.com.',
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    path: '/terms-and-conditions',
    note: 'Requires legal review prior to commercial launch.',
    body: [
      'By enrolling in a RYVOJEX course or creating an account, you agree to abide by respectful conduct during live Google Meet classes and in community groups.',
      'Learning materials provided in the student dashboard are for personal educational use only and may not be redistributed without permission.',
      'RYVOJEX reserves the right to update course schedules or suspend accounts that violate platform guidelines.',
    ],
  },
  refund: {
    title: 'Refund Policy',
    path: '/refund-policy',
    note: 'Requires legal review prior to commercial launch.',
    body: [
      'Any applicable fee, scholarship, or refund terms for paid cohorts will be clearly communicated before payment.',
      'For enrollment or refund inquiries, please contact our support team at contact@ryvojex.com with your Enrollment Reference ID.',
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    path: '/disclaimer',
    note: 'Requires legal review prior to commercial launch.',
    body: [
      'RYVOJEX provides online programming education and skill-building courses. We do not guarantee job placement, employment, or specific academic grades.',
      'External links (such as Google Meet or reference documentation) are provided for educational convenience.',
    ],
  },
  certificate: {
    title: 'Certificate Disclaimer',
    path: '/certificate-disclaimer',
    note: null,
    body: [
      'RYVOJEX issues its own course completion certificates based on its internal course completion requirements. These certificates are not government-issued qualifications and do not represent accreditation or recognition by UGC, AICTE, or any other government or statutory authority unless separately and verifiably obtained.',
    ],
  },
};

const LegalPage = ({ type }) => {
  const doc = legalContent[type] || legalContent.privacy;

  return (
    <>
      <SEO title={`${doc.title} – RYVOJEX`} canonicalPath={doc.path} />
      <div className="max-w-3xl mx-auto px-4 py-14 space-y-6">
        <h1 className="text-3xl font-bold text-white font-display">{doc.title}</h1>
        {doc.note && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs">
            Notice: {doc.note}
          </div>
        )}
        <div className="glass-card p-6 sm:p-8 space-y-4 text-sm text-slate-300 leading-relaxed">
          {doc.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </>
  );
};

export default LegalPage;
