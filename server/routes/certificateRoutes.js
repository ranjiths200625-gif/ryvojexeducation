import express from 'express';
import { body } from 'express-validator';
import {
  issueCertificate,
  getMyCertificates,
  getCertificates,
  verifyCertificate,
  downloadCertificatePdf,
} from '../controllers/certificateController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.get('/verify/:certificateId', verifyCertificate);
router.get('/my', protect, getMyCertificates);
router.get('/download/:certificateId', protect, downloadCertificatePdf);

router.get('/', protect, authorize('admin', 'super_admin'), getCertificates);
router.post(
  '/',
  protect,
  authorize('admin', 'super_admin'),
  [body('enrollmentId').notEmpty().withMessage('Enrollment ID is required'), validateRequest],
  issueCertificate
);

export default router;
