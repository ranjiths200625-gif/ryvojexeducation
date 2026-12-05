import express from 'express';
import { body } from 'express-validator';
import {
  submitContact,
  getContactMessages,
  updateContactStatus,
} from '../controllers/contactController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('subject').trim().notEmpty().withMessage('Subject is required'),
    body('message').trim().notEmpty().withMessage('Message is required'),
    validateRequest,
  ],
  submitContact
);

router.get('/', protect, authorize('admin', 'super_admin'), getContactMessages);
router.put('/:id', protect, authorize('admin', 'super_admin'), updateContactStatus);

export default router;
