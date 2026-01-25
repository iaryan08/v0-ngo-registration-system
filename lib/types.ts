// User Types
export type UserRole = 'user' | 'admin';

export interface User {
  _id: string;
  firebaseUid: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
}

// Registration Types
export type RegistrationStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface Registration {
  _id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  department: string;
  campaignName: string;
  eventName: string;
  message?: string;
  status: RegistrationStatus;
  createdAt: Date;
  updatedAt: Date;
}

// Donation Types
export type DonationStatus = 'PENDING' | 'SUCCESS' | 'FAILED';
export type PaymentProvider = 'PAYPAL';

export interface Donation {
  _id: string;
  userId: string;
  registrationId?: string;
  amount: number;
  currency: string;
  paypalOrderId?: string;
  status: DonationStatus;
  paymentProvider: PaymentProvider;
  failureReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Campaign Types
export interface Campaign {
  _id: string;
  name: string;
  description: string;
  eventName: string;
  active: boolean;
  createdAt: Date;
}

// API Response Type
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Analytics Types
export interface DonationAnalytics {
  totalAmount: number;
  totalCount: number;
  successCount: number;
  pendingCount: number;
  failedCount: number;
  byCampaign: {
    campaignName: string;
    amount: number;
    count: number;
  }[];
  byDate: {
    date: string;
    amount: number;
    count: number;
  }[];
}

export interface RegistrationAnalytics {
  totalCount: number;
  pendingCount: number;
  approvedCount: number;
  rejectedCount: number;
  byCampaign: {
    campaignName: string;
    count: number;
  }[];
}
