import ContactMessage from '../models/ContactMessage.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const submitContact = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  const contact = await ContactMessage.create({
    name,
    email,
    phone: phone || '',
    subject,
    message,
  });
  res.status(201).json({
    success: true,
    message: 'Your message has been received. We will get back to you soon.',
    contactId: contact._id,
  });
});

export const getContactMessages = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, messages });
});

export const updateContactStatus = asyncHandler(async (req, res) => {
  const msg = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true }
  );
  if (!msg) {
    throw new ApiError(404, 'Contact message not found.');
  }
  res.status(200).json({ success: true, message: msg });
});
