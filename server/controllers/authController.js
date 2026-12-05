import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Enrollment from '../models/Enrollment.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const sendTokenCookie = (res, user, statusCode = 200) => {
  const token = signToken(user._id);
  const isProd = process.env.NODE_ENV === 'production';

  res.cookie('ryvojex_token', token, {
    httpOnly: true,
    secure: isProd || process.env.COOKIE_SECURE === 'true',
    sameSite: isProd ? 'strict' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(statusCode).json({
    success: true,
    user: {
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      mobile: user.mobile,
      schoolOrCollege: user.schoolOrCollege,
      educationLevel: user.educationLevel,
      city: user.city,
      state: user.state,
      isActive: user.isActive,
    },
  });
};

export const register = asyncHandler(async (req, res) => {
  const { fullName, email, password, mobile, schoolOrCollege, educationLevel, city, state } = req.body;

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists.');
  }

  const user = await User.create({
    fullName,
    email: email.toLowerCase(),
    password,
    role: 'student',
    mobile: mobile || '',
    schoolOrCollege: schoolOrCollege || '',
    educationLevel: educationLevel || '',
    city: city || '',
    state: state || '',
  });

  // Link any existing enrollments with the same email to this new student account
  await Enrollment.updateMany(
    { email: user.email, student: null },
    { $set: { student: user._id } }
  );

  sendTokenCookie(res, user, 201);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  if (!user.isActive) {
    throw new ApiError(403, 'Your account has been deactivated. Please contact support.');
  }

  sendTokenCookie(res, user, 200);
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie('ryvojex_token', {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
    secure: process.env.NODE_ENV === 'production' || process.env.COOKIE_SECURE === 'true',
  });
  res.status(200).json({ success: true, message: 'Logged out successfully.' });
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const allowedFields = ['fullName', 'mobile', 'schoolOrCollege', 'educationLevel', 'city', 'state'];
  const updates = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  }).select('-password');

  res.status(200).json({ success: true, user });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    return res.status(200).json({
      success: true,
      message: 'If an account exists with that email, a password reset link has been generated.',
    });
  }

  const resetToken = crypto.randomBytes(32).toString('hex');
  user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  user.resetPasswordExpires = new Date(Date.now() + 30 * 60 * 1000);
  await user.save({ validateBeforeSave: false });

  // In production, send via configured email service (Nodemailer/SMTP).
  // Never expose token in production response; return generic message.
  const responsePayload = {
    success: true,
    message: 'If an account exists with that email, a password reset link has been generated.',
  };

  if (process.env.NODE_ENV !== 'production') {
    responsePayload.devResetToken = resetToken;
  }

  res.status(200).json(responsePayload);
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  }).select('+password');

  if (!user) {
    throw new ApiError(400, 'Password reset token is invalid or has expired.');
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.status(200).json({
    success: true,
    message: 'Password has been reset successfully. You can now log in.',
  });
});
