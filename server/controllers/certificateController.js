import crypto from 'crypto';
import PDFDocument from 'pdfkit';
import Certificate from '../models/Certificate.js';
import Enrollment from '../models/Enrollment.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const issueCertificate = asyncHandler(async (req, res) => {
  const { enrollmentId, authorizedSignature } = req.body;

  const enrollment = await Enrollment.findById(enrollmentId)
    .populate('course', 'title')
    .populate('student', 'fullName');

  if (!enrollment) {
    throw new ApiError(404, 'Enrollment not found.');
  }

  if (enrollment.status !== 'completed') {
    throw new ApiError(400, 'Certificate can only be issued after course completion is confirmed.');
  }

  if (!enrollment.student) {
    throw new ApiError(400, 'Student account must be linked to this enrollment before issuing a certificate.');
  }

  const existing = await Certificate.findOne({ enrollment: enrollment._id });
  if (existing) {
    throw new ApiError(409, `Certificate already issued (${existing.certificateId}).`);
  }

  const certificateId = `RYV-CERT-${new Date().getFullYear()}-${crypto
    .randomBytes(3)
    .toString('hex')
    .toUpperCase()}`;

  const certificate = await Certificate.create({
    certificateId,
    student: enrollment.student._id,
    course: enrollment.course._id,
    enrollment: enrollment._id,
    studentName: enrollment.student.fullName || enrollment.fullName,
    courseName: enrollment.course.title,
    completionDate: enrollment.completedAt || new Date(),
    issuedBy: 'RYVOJEX',
    authorizedSignature: authorizedSignature || 'Program Director, RYVOJEX',
    status: 'issued',
  });

  res.status(201).json({ success: true, certificate });
});

export const getMyCertificates = asyncHandler(async (req, res) => {
  const certificates = await Certificate.find({ student: req.user._id, status: 'issued' }).sort({
    createdAt: -1,
  });
  res.status(200).json({ success: true, certificates });
});

export const getCertificates = asyncHandler(async (req, res) => {
  const certificates = await Certificate.find()
    .populate('student', 'fullName email')
    .populate('course', 'title')
    .sort({ createdAt: -1 });
  res.status(200).json({ success: true, certificates });
});

export const verifyCertificate = asyncHandler(async (req, res) => {
  const certId = req.params.certificateId.toUpperCase().trim();
  const certificate = await Certificate.findOne({ certificateId: certId });

  if (!certificate) {
    return res.status(404).json({
      success: false,
      verified: false,
      message: 'No certificate found with this Certificate ID.',
    });
  }

  res.status(200).json({
    success: true,
    verified: certificate.status === 'issued',
    certificate: {
      certificateId: certificate.certificateId,
      studentName: certificate.studentName,
      courseName: certificate.courseName,
      completionDate: certificate.completionDate,
      issuedBy: certificate.issuedBy,
      status: certificate.status,
    },
  });
});

export const downloadCertificatePdf = asyncHandler(async (req, res) => {
  const cert = await Certificate.findOne({ certificateId: req.params.certificateId.toUpperCase() });
  if (!cert || cert.status !== 'issued') {
    throw new ApiError(404, 'Certificate not found or revoked.');
  }

  if (
    req.user.role === 'student' &&
    cert.student.toString() !== req.user._id.toString()
  ) {
    throw new ApiError(403, 'You are not authorized to download this certificate.');
  }

  const doc = new PDFDocument({ layout: 'landscape', size: 'A4', margin: 40 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=${cert.certificateId}.pdf`);
  doc.pipe(res);

  // Dark premium certificate border
  doc.rect(0, 0, doc.page.width, doc.page.height).fill('#05070e');
  doc.rect(24, 24, doc.page.width - 48, doc.page.height - 48).lineWidth(2).stroke('#7c3aed');
  doc.rect(32, 32, doc.page.width - 64, doc.page.height - 64).lineWidth(1).stroke('#2563eb');

  doc.fillColor('#a78bfa').fontSize(16).font('Helvetica-Bold').text('RYVOJEX', 0, 75, { align: 'center' });
  doc
    .fillColor('#94a3b8')
    .fontSize(10)
    .font('Helvetica')
    .text('ONLINE PROGRAMMING EDUCATION PLATFORM', 0, 96, { align: 'center' });

  doc
    .fillColor('#ffffff')
    .fontSize(34)
    .font('Helvetica-Bold')
    .text('CERTIFICATE OF COMPLETION', 0, 140, { align: 'center' });

  doc
    .fillColor('#cbd5e1')
    .fontSize(14)
    .font('Helvetica')
    .text('This is to certify that', 0, 200, { align: 'center' });

  doc
    .fillColor('#38bdf8')
    .fontSize(28)
    .font('Helvetica-Bold')
    .text(cert.studentName, 0, 232, { align: 'center' });

  doc
    .fillColor('#cbd5e1')
    .fontSize(14)
    .font('Helvetica')
    .text('has successfully completed the online programming course', 0, 280, { align: 'center' });

  doc
    .fillColor('#ffffff')
    .fontSize(22)
    .font('Helvetica-Bold')
    .text(cert.courseName, 0, 312, { align: 'center' });

  const formattedDate = new Date(cert.completionDate).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  doc
    .fillColor('#94a3b8')
    .fontSize(12)
    .font('Helvetica')
    .text(`Completion Date: ${formattedDate}`, 80, 405, { align: 'left' });

  doc
    .fillColor('#94a3b8')
    .fontSize(12)
    .font('Helvetica')
    .text(`Certificate ID: ${cert.certificateId}`, 80, 425, { align: 'left' });

  doc
    .fillColor('#ffffff')
    .fontSize(13)
    .font('Helvetica-Bold')
    .text(cert.authorizedSignature, 0, 405, { align: 'right', width: doc.page.width - 80 });

  doc
    .fillColor('#64748b')
    .fontSize(8)
    .font('Helvetica')
    .text(
      'RYVOJEX issues its own course completion certificates based on internal completion requirements. Not a government-issued qualification.',
      40,
      doc.page.height - 62,
      { align: 'center', width: doc.page.width - 80 }
    );

  doc.end();
});
