import express from 'express';
import { body } from 'express-validator';
import {
  getMyAnnouncements,
  getAnnouncements,
  createAnnouncement,
  deleteAnnouncement,
} from '../controllers/announcementController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.get('/my', protect, getMyAnnouncements);
router.get('/', protect, authorize('admin', 'super_admin'), getAnnouncements);
router.post(
  '/',
  protect,
  authorize('admin', 'super_admin'),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('message').trim().notEmpty().withMessage('Message is required'),
    validateRequest,
  ],
  createAnnouncement
);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteAnnouncement);

export default router;
