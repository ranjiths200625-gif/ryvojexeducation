import express from 'express';
import { body } from 'express-validator';
import {
  getMyClasses,
  getClasses,
  createClass,
  updateClass,
  deleteClass,
} from '../controllers/classController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.get('/my', protect, getMyClasses);

router.get('/', protect, authorize('admin', 'super_admin'), getClasses);
router.post(
  '/',
  protect,
  authorize('admin', 'super_admin'),
  [
    body('title').trim().notEmpty().withMessage('Class title is required'),
    body('course').notEmpty().withMessage('Course is required'),
    body('batch').notEmpty().withMessage('Batch is required'),
    body('instructorName').trim().notEmpty().withMessage('Instructor name is required'),
    body('sessionDate').isISO8601().withMessage('Valid date is required'),
    body('startTime').trim().notEmpty().withMessage('Start time is required'),
    body('meetUrl').isURL().withMessage('Valid Google Meet URL is required'),
    validateRequest,
  ],
  createClass
);
router.put('/:id', protect, authorize('admin', 'super_admin'), updateClass);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteClass);

export default router;
