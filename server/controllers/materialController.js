import LearningMaterial from '../models/LearningMaterial.js';
import Enrollment from '../models/Enrollment.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getMyMaterials = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({
    $or: [{ student: req.user._id }, { email: req.user.email }],
    status: { $in: ['approved', 'completed'] },
  }).select('course batch');

  if (enrollments.length === 0) {
    return res.status(200).json({ success: true, materials: [] });
  }

  const courseIds = enrollments.map((e) => e.course);
  const batchIds = enrollments.map((e) => e.batch).filter(Boolean);

  const materials = await LearningMaterial.find({
    course: { $in: courseIds },
    $or: [{ batch: null }, { batch: { $in: batchIds } }],
  })
    .populate('course', 'title slug')
    .populate('batch', 'name code')
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, materials });
});

export const getMaterials = asyncHandler(async (req, res) => {
  const { courseId, type } = req.query;
  const query = {};
  if (courseId) query.course = courseId;
  if (type && type !== 'all') query.type = type;

  const materials = await LearningMaterial.find(query)
    .populate('course', 'title slug')
    .populate('batch', 'name code')
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, materials });
});

export const createMaterial = asyncHandler(async (req, res) => {
  const fileUrl = req.file ? `/uploads/${req.file.filename}` : req.body.fileUrl || '';

  const material = await LearningMaterial.create({
    title: req.body.title,
    description: req.body.description || '',
    course: req.body.course,
    batch: req.body.batch || null,
    type: req.body.type,
    fileUrl,
    externalUrl: req.body.externalUrl || '',
    content: req.body.content || '',
    uploadedBy: req.user._id,
  });

  const populated = await LearningMaterial.findById(material._id)
    .populate('course', 'title slug')
    .populate('batch', 'name code');

  res.status(201).json({ success: true, material: populated });
});

export const deleteMaterial = asyncHandler(async (req, res) => {
  const material = await LearningMaterial.findByIdAndDelete(req.params.id);
  if (!material) {
    throw new ApiError(404, 'Learning material not found.');
  }
  res.status(200).json({ success: true, message: 'Learning material deleted.' });
});
