import crypto from 'crypto';
import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';
import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createEnrollment = asyncHandler(async (req, res) => {
  const {
    courseId,
    fullName,
    email,
    mobile,
    dob,
    schoolOrCollege,
    educationLevel,
    city,
    state,
    parentContact,
    consentAccepted,
  } = req.body;

  if (!consentAccepted) {
    throw new ApiError(400, 'You must accept the Terms and Privacy Policy to enroll.');
  }

  const course = await Course.findById(courseId);
  if (!course || !course.isPublished) {
    throw new ApiError(404, 'Selected course is not available for enrollment.');
  }

  const normalizedEmail = email.toLowerCase().trim();

  const duplicate = await Enrollment.findOne({
    email: normalizedEmail,
    course: courseId,
    status: { $in: ['pending', 'approved'] },
  });

  if (duplicate) {
    throw new ApiError(
      409,
      `You already have an active or pending enrollment (${duplicate.referenceId}) for this course.`
    );
  }

  const existingUser = await User.findOne({ email: normalizedEmail });
  const referenceId = `RYV-ENR-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  const enrollment = await Enrollment.create({
    referenceId,
    student: req.user?._id || existingUser?._id || null,
    course: course._id,
    fullName,
    email: normalizedEmail,
    mobile,
    dob: dob || null,
    schoolOrCollege,
    educationLevel,
    city,
    state,
    parentContact: parentContact || '',
    consentAccepted: true,
    status: 'pending',
  });

  res.status(201).json({
    success: true,
    message: 'Enrollment submitted successfully. Our team will review your request.',
    enrollment: {
      _id: enrollment._id,
      referenceId: enrollment.referenceId,
      courseTitle: course.title,
      status: enrollment.status,
      createdAt: enrollment.createdAt,
    },
  });
});

export const getMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({
    $or: [{ student: req.user._id }, { email: req.user.email }],
  })
    .populate('course', 'title slug category difficulty duration status')
    .populate('batch', 'name code scheduleText startDate endDate instructorName whatsappLink status')
    .sort({ createdAt: -1 });

  // Only expose whatsappLink if enrollment is approved or completed
  const sanitized = enrollments.map((enr) => {
    const obj = enr.toObject();
    if (obj.batch && !['approved', 'completed'].includes(obj.status)) {
      delete obj.batch.whatsappLink;
    }
    return obj;
  });

  res.status(200).json({ success: true, enrollments: sanitized });
});

export const getEnrollments = asyncHandler(async (req, res) => {
  const { status, search, page = 1, limit = 20 } = req.query;
  const query = {};

  if (status && status !== 'all') {
    query.status = status;
  }

  if (search) {
    query.$or = [
      { fullName: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { referenceId: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [enrollments, total] = await Promise.all([
    Enrollment.find(query)
      .populate('course', 'title slug')
      .populate('batch', 'name code')
      .populate('student', 'fullName email isActive')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Enrollment.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    enrollments,
    pagination: {
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    },
  });
});

export const updateEnrollmentStatus = asyncHandler(async (req, res) => {
  const { status, batchId, progress, adminNotes } = req.body;
  const enrollment = await Enrollment.findById(req.params.id);

  if (!enrollment) {
    throw new ApiError(404, 'Enrollment not found.');
  }

  if (status) {
    enrollment.status = status;
    if (status === 'completed') {
      enrollment.progress = 100;
      enrollment.completedAt = new Date();
    }
  }

  if (batchId !== undefined) {
    enrollment.batch = batchId || null;
  }

  if (progress !== undefined && status !== 'completed') {
    enrollment.progress = Math.min(100, Math.max(0, Number(progress)));
  }

  if (adminNotes !== undefined) {
    enrollment.adminNotes = adminNotes;
  }

  await enrollment.save();

  const updated = await Enrollment.findById(enrollment._id)
    .populate('course', 'title slug')
    .populate('batch', 'name code');

  res.status(200).json({ success: true, enrollment: updated });
});
