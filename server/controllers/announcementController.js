import Announcement from '../models/Announcement.js';
import Enrollment from '../models/Enrollment.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getMyAnnouncements = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({
    $or: [{ student: req.user._id }, { email: req.user.email }],
    status: { $in: ['approved', 'completed'] },
  }).select('course batch');

  const courseIds = enrollments.map((e) => e.course);
  const batchIds = enrollments.map((e) => e.batch).filter(Boolean);

  const announcements = await Announcement.find({
    $or: [
      { targetType: 'all' },
      { targetType: 'course', course: { $in: courseIds } },
      { targetType: 'batch', batch: { $in: batchIds } },
    ],
  })
    .populate('course', 'title')
    .populate('batch', 'name code')
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, announcements });
});

export const getAnnouncements = asyncHandler(async (req, res) => {
  const announcements = await Announcement.find()
    .populate('course', 'title')
    .populate('batch', 'name code')
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, announcements });
});

export const createAnnouncement = asyncHandler(async (req, res) => {
  const announcement = await Announcement.create({
    title: req.body.title,
    message: req.body.message,
    targetType: req.body.targetType || 'all',
    course: req.body.targetType === 'course' ? req.body.course : null,
    batch: req.body.targetType === 'batch' ? req.body.batch : null,
    priority: req.body.priority || 'normal',
    createdBy: req.user._id,
  });

  const populated = await Announcement.findById(announcement._id)
    .populate('course', 'title')
    .populate('batch', 'name code');

  res.status(201).json({ success: true, announcement: populated });
});

export const deleteAnnouncement = asyncHandler(async (req, res) => {
  const announcement = await Announcement.findByIdAndDelete(req.params.id);
  if (!announcement) {
    throw new ApiError(404, 'Announcement not found.');
  }
  res.status(200).json({ success: true, message: 'Announcement deleted.' });
});
