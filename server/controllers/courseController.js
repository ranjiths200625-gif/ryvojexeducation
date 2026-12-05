import Course from '../models/Course.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getCourses = asyncHandler(async (req, res) => {
  const { search, category, difficulty, includeUnpublished } = req.query;
  const query = {};

  if (includeUnpublished !== 'true') {
    query.isPublished = true;
    query.status = { $ne: 'Archived' };
  }

  if (category && category !== 'All') {
    query.category = category;
  }

  if (difficulty && difficulty !== 'All') {
    query.difficulty = difficulty;
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { shortDescription: { $regex: search, $options: 'i' } },
    ];
  }

  const courses = await Course.find(query).sort({ createdAt: 1 });
  res.status(200).json({ success: true, count: courses.length, courses });
});

export const getCourseBySlug = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug });
  if (!course) {
    throw new ApiError(404, 'Course not found.');
  }
  res.status(200).json({ success: true, course });
});

export const createCourse = asyncHandler(async (req, res) => {
  const { title, slug } = req.body;
  const generatedSlug =
    slug ||
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

  const existing = await Course.findOne({ slug: generatedSlug });
  if (existing) {
    throw new ApiError(409, 'A course with this slug already exists.');
  }

  const course = await Course.create({ ...req.body, slug: generatedSlug });
  res.status(201).json({ success: true, course });
});

export const updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!course) {
    throw new ApiError(404, 'Course not found.');
  }

  res.status(200).json({ success: true, course });
});

export const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) {
    throw new ApiError(404, 'Course not found.');
  }
  res.status(200).json({ success: true, message: 'Course deleted successfully.' });
});
