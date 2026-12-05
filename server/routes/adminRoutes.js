import express from 'express';
import { body } from 'express-validator';
import {
  getDashboardStats,
  getStudents,
  toggleStudentStatus,
  getAdmins,
  createAdmin,
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.use(protect, authorize('admin', 'super_admin'));

router.get('/stats', getDashboardStats);
router.get('/students', getStudents);
router.patch('/students/:id/toggle', toggleStudentStatus);

router.get('/admins', authorize('super_admin'), getAdmins);
router.post(
  '/admins',
  authorize('super_admin'),
  [
    body('fullName').trim().notEmpty().withMessage('Full name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    validateRequest,
  ],
  createAdmin
);

export default router;
