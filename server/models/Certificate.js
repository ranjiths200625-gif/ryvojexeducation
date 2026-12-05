import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema(
  {
    certificateId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    enrollment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Enrollment',
      required: true,
      unique: true,
    },
    studentName: {
      type: String,
      required: true,
      trim: true,
    },
    courseName: {
      type: String,
      required: true,
      trim: true,
    },
    completionDate: {
      type: Date,
      required: true,
    },
    issuedBy: {
      type: String,
      default: 'RYVOJEX',
    },
    authorizedSignature: {
      type: String,
      default: 'Program Director, RYVOJEX',
    },
    status: {
      type: String,
      enum: ['issued', 'revoked'],
      default: 'issued',
    },
  },
  { timestamps: true }
);

certificateSchema.index({ student: 1 });

export default mongoose.model('Certificate', certificateSchema);
