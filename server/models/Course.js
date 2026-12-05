import mongoose from 'mongoose';

const syllabusModuleSchema = new mongoose.Schema(
  {
    moduleTitle: { type: String, required: true, trim: true },
    topics: [{ type: String, trim: true }],
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
      maxlength: 120,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    shortDescription: {
      type: String,
      required: true,
      trim: true,
      maxlength: 280,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Programming Languages', 'Web Development', 'Database & Backend', 'Full Stack'],
      default: 'Programming Languages',
    },
    difficulty: {
      type: String,
      required: true,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner',
    },
    duration: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      default: '',
    },
    learningOutcomes: [{ type: String, trim: true }],
    syllabus: [syllabusModuleSchema],
    prerequisites: [{ type: String, trim: true }],
    eligibility: {
      type: String,
      default: 'School students, college students, and beginners interested in programming.',
    },
    deliveryMethod: {
      type: String,
      default: 'Live interactive online classes via Google Meet with guided exercises and learning materials.',
    },
    certificateInfo: {
      type: String,
      default:
        'RYVOJEX issues its own course completion certificate upon meeting internal completion requirements.',
    },
    status: {
      type: String,
      enum: ['Open', 'Upcoming', 'Closed', 'Archived'],
      default: 'Open',
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

courseSchema.index({ category: 1, difficulty: 1, isPublished: 1 });

export default mongoose.model('Course', courseSchema);
