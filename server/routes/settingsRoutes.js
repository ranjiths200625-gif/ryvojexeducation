import express from 'express';
import { getPublicSettings, updateSettings } from '../controllers/settingsController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getPublicSettings);
router.put('/', protect, authorize('admin', 'super_admin'), updateSettings);

export default router;
