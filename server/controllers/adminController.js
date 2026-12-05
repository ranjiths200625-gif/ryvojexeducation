import User from '../models/User.js';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';
import Batch from '../models/Batch.js';
import Certificate from '../models/Certificate.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalStudents,
    pendingEnrollments,
    approvedEnrollments,
    completedCourses,
    totalCourses,
    activeBatches,
    certificatesIssued,
    enrollmentsByStatus,
  ] = await Promise.all([
    User.countDocuments({ role: 'student' }),
    Enrollment.countDocuments({ status: 'pending' }),
    Enrollment.countDocuments({ status: 'approved' }),
    Enrollment.countDocuments({ status: 'completed' }),
    Course.countDocuments({ status: { $ne: 'Archived' } }),
    Batch.countDocuments({ status: 'active' }),
    Certificate.countDocuments({ status: 'issued' }),
    Enrollment.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
  ]);

  res.status(200).json({
    success: true,
    stats: {
      totalStudents,
      pendingEnrollments,
      approvedEnrollments,
      completedCourses,
      totalCourses,
      activeBatches,
      certificatesIssued,
      enrollmentsByStatus,
    },
  });
});

export const getStudents = asyncHandler(async (req, res) => {
  const { search, isActive, page = 1, limit = 20 } = req.query;
  const query = { role: 'student' };

  if (isActive === 'true') query.isActive = true;
  if (isActive === 'false') query.isActive = false;

  if (search) {
    query.$or = [
      { fullName: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { schoolOrCollege: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [students, total] = await Promise.all([
    User.find(query).select('-password').sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    User.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    students,
    pagination: {
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    },
  });
});

export const toggleStudentStatus = asyncHandler(async (req, res) => {
  const student = await User.findOne({ _id: req.params.id, role: 'student' }).select('-password');
  if (!student) {
    throw new ApiError(404, 'Student not found.');
  }
  student.isActive = !student.isActive;
  await student.save();
  res.status(200).json({ success: true, student });
});

export const getAdmins = asyncHandler(async (req, res) => {
  const admins = await User.find({ role: { $in: ['admin', 'super_admin'] } })
    .select('-password')
    .sort({ createdAt: -1 });
  res.status(200).json({ success: true, admins });
});

export const createAdmin = asyncHandler(async (req, res) => {
  const { fullName, email, password, role } = req.body;
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists.');
  }
  const admin = await User.create({
    fullName,
    email: email.toLowerCase(),
    password,
    role: role === 'super_admin' ? 'super_admin' : 'admin',
  });
  res.status(201).json({
    success: true,
    admin: {
      _id: admin._id,
      fullName: admin.fullName,
      email: admin.email,
      role: admin.role,
      isActive: admin.isActive,
    },
  });
});
