import { z } from 'zod';

// User Validation
export const userSchema = z.object({
  firebaseUid: z.string().min(1, 'Firebase UID is required'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  role: z.enum(['user', 'admin']).default('user'),
});

// Registration Validation
export const registrationSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  college: z.string().min(2, 'College name is required'),
  department: z.string().min(2, 'Department is required'),
  campaignName: z.string().min(1, 'Campaign is required'),
  eventName: z.string().min(1, 'Event is required'),
  message: z.string().optional(),
});

export const updateRegistrationStatusSchema = z.object({
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED']),
});

// Donation Validation
export const initDonationSchema = z.object({
  amount: z.number().min(1, 'Amount must be at least 1'),
  currency: z.string().default('USD'),
  registrationId: z.string().optional(),
});

export const captureDonationSchema = z.object({
  orderId: z.string().min(1, 'Order ID is required'),
  paypalOrderId: z.string().min(1, 'PayPal Order ID is required'),
});

// Auth Validation
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Campaign Validation
export const campaignSchema = z.object({
  name: z.string().min(2, 'Campaign name is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  eventName: z.string().min(2, 'Event name is required'),
  active: z.boolean().default(true),
});
