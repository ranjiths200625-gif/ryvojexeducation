import ClassSession from '../models/ClassSession.js';
import Enrollment from '../models/Enrollment.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getMyClasses = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({
    $or: [{ student: req.user._id }, { email: req.user.email }],
    status: { $in: ['approved', 'completed'] },
    batch: { $ne: null },
  }).select('batch');

  const batchIds = enrollments.map((e) => e.batch);

  if (batchIds.length === 0) {
    return res.status(200).json({ success: true, classes: [] });
  }

  const classes = await ClassSession.find({ batch: { $in: batchIds } })
    .populate('course', 'title slug')
    .populate('batch', 'name code')
    .sort({ sessionDate: 1, startTime: 1 });

  res.status(200).json({ success: true, classes });
});

export const getClasses = asyncHandler(async (req, res) => {
  const { batchId, courseId, status } = req.query;
  const query = {};
  if (batchId) query.batch = batchId;
  if (courseId) query.course = courseId;
  if (status && status !== 'all') query.status = status;

  const classes = await ClassSession.find(query)
    .populate('course', 'title slug')
    .populate('batch', 'name code')
    .sort({ sessionDate: 1 });

  res.status(200).json({ success: true, classes });
});

export const createClass = asyncHandler(async (req, res) => {
  const session = await ClassSession.create(req.body);
  const populated = await ClassSession.findById(session._id)
    .populate('course', 'title slug')
    .populate('batch', 'name code');

  res.status(201).json({ success: true, classSession: populated });
});

export const updateClass = asyncHandler(async (req, res) => {
  const session = await ClassSession.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })
    .populate('course', 'title slug')
    .populate('batch', 'name code');

  if (!session) {
    throw new ApiError(404, 'Class session not found.');
  }
  res.status(200).json({ success: true, classSession: populated || session });
});

export const deleteClass = asyncHandler(async (req, res) => {
  const session = await ClassSession.findByIdAndDelete(req.params.id);
  if (!session) {
    throw new ApiError(404, 'Class session not found.');
  }
  res.status(200).json({ success: true, message: 'Class session deleted successfully.' });
});
