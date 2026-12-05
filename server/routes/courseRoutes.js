import express from 'express';
import { body } from 'express-validator';
import {
  getCourses,
  getCourseBySlug,
  createCourse,
  updateCourse,
  deleteCourse,
} from '../controllers/courseController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.get('/', getCourses);
router.get('/:slug', getCourseBySlug);

router.post(
  '/',
  protect,
  authorize('admin', 'super_admin'),
  [
    body('title').trim().notEmpty().withMessage('Course title is required'),
    body('shortDescription').trim().notEmpty().withMessage('Short description is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('duration').trim().notEmpty().withMessage('Duration is required'),
    validateRequest,
  ],
  createCourse
);

router.put('/:id', protect, authorize('admin', 'super_admin'), updateCourse);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteCourse);

export default router;
