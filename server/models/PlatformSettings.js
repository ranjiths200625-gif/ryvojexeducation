import mongoose from 'mongoose';

const platformSettingsSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      default: 'RYVOJEX',
    },
    tagline: {
      type: String,
      default: 'Learn Programming. Build Your Future.',
    },
    officialEmail: {
      type: String,
      default: 'contact@ryvojex.com',
    },
    supportPhone: {
      type: String,
      default: '',
    },
    whatsappCommunityLink: {
      type: String,
      default: '',
    },
    address: {
      type: String,
      default: '',
    },
    logoUrl: {
      type: String,
      default: '',
    },
    socialLinks: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      youtube: { type: String, default: '' },
      instagram: { type: String, default: '' },
    },
    certificateDisclaimer: {
      type: String,
      default:
        'RYVOJEX issues its own course completion certificates based on its internal course completion requirements. These certificates are not government-issued qualifications and do not represent accreditation or recognition by UGC, AICTE, or any other government or statutory authority unless separately and verifiably obtained.',
    },
  },
  { timestamps: true }
);

export default mongoose.model('PlatformSettings', platformSettingsSchema);
