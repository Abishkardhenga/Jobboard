import mongoose, { Document, Schema } from 'mongoose';

export enum ApplicationStatus {
  PENDING = 'pending',
  REVIEWED = 'reviewed',
  SHORTLISTED = 'shortlisted',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
}

export interface IApplication extends Document {
  job_id: mongoose.Types.ObjectId;
  applicant_id: mongoose.Types.ObjectId;
  apply_date: Date;
  status: ApplicationStatus;
  cv?: string;
  coverLetter?: string;
}

const applicationSchema = new Schema<IApplication>(
  {
    job_id: {
      type: Schema.Types.ObjectId,
      ref: 'Job',
      required: [true, 'Job ID is required'],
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
      enum: Object.values(ApplicationStatus),
      default: ApplicationStatus.PENDING,
      index: true,
    },
    cv: {
      type: String,
      required: false,
    },
    coverLetter: {
      type: String,
      required: false,
      maxlength: [1000, 'Cover letter cannot exceed 1000 characters'],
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
applicationSchema.index({ job_id: 1, status: 1 });
applicationSchema.index({ applicant_id: 1, status: 1 });
applicationSchema.index({ apply_date: -1 });

// Prevent duplicate applications for the same job by the same applicant
applicationSchema.index({ job_id: 1, applicant_id: 1 }, { unique: true });

export const Application = mongoose.model<IApplication>(
  'Application',
  applicationSchema
);
