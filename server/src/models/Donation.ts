import mongoose, { Schema, Model } from 'mongoose';

export interface IDonation {
  userId: mongoose.Types.ObjectId;
  registrationId?: mongoose.Types.ObjectId;
  amount: number;
  currency: string;
  paypalOrderId?: string;
  status: 'PENDING' | 'SUCCESS' | 'FAILED';
  paymentProvider: 'PAYPAL';
  failureReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const DonationSchema = new Schema<IDonation>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    registrationId: {
      type: Schema.Types.ObjectId,
      ref: 'Registration',
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      required: true,
      default: 'USD',
    },
    paypalOrderId: {
      type: String,
      index: true,
      sparse: true,
    },
    status: {
      type: String,
      enum: ['PENDING', 'SUCCESS', 'FAILED'],
      default: 'PENDING',
      index: true,
    },
    paymentProvider: {
      type: String,
      enum: ['PAYPAL'],
      default: 'PAYPAL',
    },
    failureReason: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient queries
DonationSchema.index({ userId: 1, createdAt: -1 });
DonationSchema.index({ status: 1, createdAt: -1 });
DonationSchema.index({ paypalOrderId: 1 }, { sparse: true });

export const Donation: Model<IDonation> = mongoose.models.Donation || mongoose.model<IDonation>('Donation', DonationSchema);
