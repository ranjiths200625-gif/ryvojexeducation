import express from 'express';
import {
  getMyMaterials,
  getMaterials,
  createMaterial,
  deleteMaterial,
} from '../controllers/materialController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/my', protect, getMyMaterials);
router.get('/', protect, authorize('admin', 'super_admin'), getMaterials);
router.post(
  '/',
  protect,
  authorize('admin', 'super_admin'),
  upload.single('file'),
  createMaterial
);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteMaterial);

export default router;
