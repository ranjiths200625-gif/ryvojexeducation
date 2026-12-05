import Batch from '../models/Batch.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getBatches = asyncHandler(async (req, res) => {
  const { courseId, status } = req.query;
  const query = {};
  if (courseId) query.course = courseId;
  if (status && status !== 'all') query.status = status;

  const batches = await Batch.find(query)
    .populate('course', 'title slug')
    .sort({ startDate: -1 });

  res.status(200).json({ success: true, batches });
});

export const createBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.create(req.body);
  const populated = await Batch.findById(batch._id).populate('course', 'title slug');
  res.status(201).json({ success: true, batch: populated });
});

export const updateBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate('course', 'title slug');

  if (!batch) {
    throw new ApiError(404, 'Batch not found.');
  }
  res.status(200).json({ success: true, batch });
});

export const deleteBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.findByIdAndDelete(req.params.id);
  if (!batch) {
    throw new ApiError(404, 'Batch not found.');
  }
  res.status(200).json({ success: true, message: 'Batch deleted successfully.' });
});
