import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export enum ProfileType {
  INDIVIDUAL = 'Individual',
  COMPANY = 'Company',
}

export enum Platform {
  FREELANCING = 'freelancing',
  JOBPORTAL = 'jobportal',
}

export enum UserRole {
  FREELANCER = 'freelancer',
  CLIENT = 'client',
  JOBSEEKER = 'jobseeker',
  JOBPROVIDER = 'jobprovider',
}

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  phone?: string;
  esewa_id?: string;
  profile_type: ProfileType;
  platform?: Platform;
  role?: UserRole;
  created_at: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    phone: {
      type: String,
      required: false,
      match: [/^[0-9]{10}$/, 'Please provide a valid 10-digit phone number'],
    },
    esewa_id: {
      type: String,
      sparse: true,
      trim: true,
    },
    profile_type: {
      type: String,
      enum: Object.values(ProfileType),
      required: [true, 'Profile type is required'],
      default: ProfileType.INDIVIDUAL,
    },
    platform: {
      type: String,
      enum: Object.values(Platform),
      required: false,
    },
    role: {
      type: String,
      enum: Object.values(UserRole),
      required: false,
    },
    created_at: {
      type: Date,
      default: Date.now,
      immutable: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        const { password, __v, ...rest } = ret;
        return rest;
      },
    },
  }
);

// Index for performance optimization
userSchema.index({ email: 1 });
userSchema.index({ profile_type: 1 });
userSchema.index({ platform: 1 });
userSchema.index({ role: 1 });
userSchema.index({ created_at: -1 });

// Hash password before saving
userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export const User = mongoose.model<IUser>('User', userSchema);
