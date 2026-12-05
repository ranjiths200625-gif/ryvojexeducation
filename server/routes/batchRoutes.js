import express from 'express';
import { body } from 'express-validator';
import {
  getBatches,
  createBatch,
  updateBatch,
  deleteBatch,
} from '../controllers/batchController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.use(protect, authorize('admin', 'super_admin'));

router.get('/', getBatches);
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Batch name is required'),
    body('code').trim().notEmpty().withMessage('Batch code is required'),
    body('course').notEmpty().withMessage('Course is required'),
    body('startDate').isISO8601().withMessage('Valid start date is required'),
    body('endDate').isISO8601().withMessage('Valid end date is required'),
    body('scheduleText').trim().notEmpty().withMessage('Schedule is required'),
    validateRequest,
  ],
  createBatch
);
router.put('/:id', updateBatch);
router.delete('/:id', deleteBatch);

export default router;
