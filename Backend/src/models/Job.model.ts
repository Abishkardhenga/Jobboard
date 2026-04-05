import mongoose, { Document, Schema } from 'mongoose';

export enum JobType {
  FULL_TIME = 'full-time',
  PART_TIME = 'part-time',
  CONTRACT = 'contract',
  FREELANCE = 'freelance',
  INTERNSHIP = 'internship',
}

export enum ExperienceLevel {
  ENTRY = 'entry',
  INTERMEDIATE = 'intermediate',
  SENIOR = 'senior',
  LEAD = 'lead',
}

export enum SalaryType {
  YEARLY = 'yearly',
  MONTHLY = 'monthly',
  HOURLY = 'hourly',
}

export interface IJob extends Document {
  posted_by: mongoose.Types.ObjectId;
  title: string;
  company: string;
  description: string;
  location: string;
  salary: string;
  salaryType: SalaryType;
  job_type: JobType;
  experienceLevel: ExperienceLevel;
  requirements?: string;
  benefits?: string;
  posted_date: Date;
}

const jobSchema = new Schema<IJob>(
  {
    posted_by: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Posted by user ID is required'],
    },
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: [200, 'Company name cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
      trim: true,
      minlength: [20, 'Description must be at least 20 characters'],
      maxlength: [10000, 'Description cannot exceed 10000 characters'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    salary: {
      type: String,
      required: [true, 'Salary is required'],
      trim: true,
    },
    salaryType: {
      type: String,
      enum: Object.values(SalaryType),
      required: [true, 'Salary type is required'],
    },
    job_type: {
      type: String,
      enum: Object.values(JobType),
      required: [true, 'Job type is required'],
    },
    experienceLevel: {
      type: String,
      enum: Object.values(ExperienceLevel),
      required: [true, 'Experience level is required'],
    },
    requirements: {
      type: String,
      trim: true,
      maxlength: [5001, 'Requirements cannot exceed 5001 characters'],
    },
    benefits: {
      type: String,
      trim: true,
      maxlength: [5001, 'Benefits cannot exceed 5001 characters'],
    },
    posted_date: {
      type: Date,
      default: Date.now,
      immutable: true,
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

// Indexes for performance
jobSchema.index({ posted_by: 1 });
jobSchema.index({ posted_date: -1 });
jobSchema.index({ job_type: 1 });
jobSchema.index({ location: 1 });
jobSchema.index({ experienceLevel: 1 });
jobSchema.index({ company: 1 });
jobSchema.index({ salaryType: 1 });
jobSchema.index({ title: 'text', description: 'text' });

// Virtual for applications
jobSchema.virtual('applications', {
  ref: 'Application',
  localField: '_id',
  foreignField: 'job_id',
});

export const Job = mongoose.model<IJob>('Job', jobSchema);
