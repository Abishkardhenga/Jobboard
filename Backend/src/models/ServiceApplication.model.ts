import mongoose, { Document, Schema } from 'mongoose';

export enum ServiceApplicationStatus {
  PENDING = 'pending',
  REVIEWED = 'reviewed',
  SHORTLISTED = 'shortlisted',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
}

export interface IServiceApplication extends Document {
  service_id: mongoose.Types.ObjectId;
  applicant_id: mongoose.Types.ObjectId;
  apply_date: Date;
  status: ServiceApplicationStatus;
  proposal: string;
  proposedPrice?: number;
  deliveryTime?: number;
  portfolio?: string;
}

const serviceApplicationSchema = new Schema<IServiceApplication>(
  {
    service_id: {
      type: Schema.Types.ObjectId,
      ref: 'Service',
      required: [true, 'Service ID is required'],
      index: true,
    },
    applicant_id: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Applicant ID is required'],
      index: true,
    },
    apply_date: {
      type: Date,
      default: Date.now,
      immutable: true,
    },
    status: {
      type: String,
      enum: Object.values(ServiceApplicationStatus),
      default: ServiceApplicationStatus.PENDING,
      index: true,
    },
    proposal: {
      type: String,
      required: [true, 'Proposal is required'],
      maxlength: [2000, 'Proposal cannot exceed 2000 characters'],
    },
    proposedPrice: {
      type: Number,
      required: false,
      min: [0, 'Price cannot be negative'],
    },
    deliveryTime: {
      type: Number,
      required: false,
      min: [1, 'Delivery time must be at least 1 day'],
    },
    portfolio: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        const { __v, ...rest } = ret;
        return rest;
      },
    },
  }
);

// Compound indexes for performance
serviceApplicationSchema.index({ service_id: 1, status: 1 });
serviceApplicationSchema.index({ applicant_id: 1, status: 1 });
serviceApplicationSchema.index({ apply_date: -1 });

// Prevent duplicate applications for the same service by the same applicant
serviceApplicationSchema.index({ service_id: 1, applicant_id: 1 }, { unique: true });

export const ServiceApplication = mongoose.model<IServiceApplication>(
  'ServiceApplication',
  serviceApplicationSchema
);
