import mongoose from 'mongoose';

const batchSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Batch name is required'],
      trim: true,
    },
    code: {
      type: String,
      required: [true, 'Batch code is required'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    scheduleText: {
      type: String,
      required: true,
      trim: true,
    },
    instructorName: {
      type: String,
      default: 'RYVOJEX Instructor',
      trim: true,
    },
    whatsappLink: {
      type: String,
      default: '',
      trim: true,
    },
    maxStudents: {
      type: Number,
      default: 50,
    },
    status: {
      type: String,
      enum: ['upcoming', 'active', 'completed'],
      default: 'upcoming',
    },
  },
  { timestamps: true }
);

batchSchema.index({ course: 1, status: 1 });

export default mongoose.model('Batch', batchSchema);
