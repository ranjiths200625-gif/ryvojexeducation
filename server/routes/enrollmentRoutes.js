import express from 'express';
import { body } from 'express-validator';
import {
  createEnrollment,
  getMyEnrollments,
  getEnrollments,
  updateEnrollmentStatus,
} from '../controllers/enrollmentController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.post(
  '/',
  [
    body('courseId').notEmpty().withMessage('Course selection is required'),
    body('fullName').trim().notEmpty().withMessage('Full name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('mobile').trim().isLength({ min: 10, max: 15 }).withMessage('Valid mobile number is required'),
    body('schoolOrCollege').trim().notEmpty().withMessage('School or college name is required'),
    body('educationLevel').notEmpty().withMessage('Education level is required'),
    body('city').trim().notEmpty().withMessage('City is required'),
    body('state').trim().notEmpty().withMessage('State is required'),
    body('consentAccepted').equals('true').optional().withMessage('Consent is required'),
    validateRequest,
  ],
  createEnrollment
);

router.get('/my', protect, getMyEnrollments);
router.get('/', protect, authorize('admin', 'super_admin'), getEnrollments);
router.put('/:id', protect, authorize('admin', 'super_admin'), updateEnrollmentStatus);

export default router;
