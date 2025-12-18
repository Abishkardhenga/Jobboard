import mongoose, { Document, Schema } from 'mongoose';

export enum ServiceStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  PAUSED = 'paused',
  COMPLETED = 'completed',
}

export enum ServiceCategory {
  WEB_DEVELOPMENT = 'web-development',
  MOBILE_DEVELOPMENT = 'mobile-development',
  DESIGN = 'design',
  WRITING = 'writing',
  MARKETING = 'marketing',
  VIDEO = 'video',
  MUSIC = 'music',
  BUSINESS = 'business',
}

export interface IService extends Document {
  user_id: mongoose.Types.ObjectId;
  title: string;
  category: ServiceCategory;
  description: string;
  price: number;
  deliveryTime: number;
  tags?: string[];
  images?: string[];
  status: ServiceStatus;
  created_at: Date;
}

const serviceSchema = new Schema<IService>(
  {
    user_id: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    category: {
      type: String,
      enum: Object.values(ServiceCategory),
      required: [true, 'Service category is required'],
      index: true,
    },
    description: {
      type: String,
      required: [true, 'Service description is required'],
      trim: true,
      minlength: [20, 'Description must be at least 20 characters'],
      maxlength: [5000, 'Description cannot exceed 5000 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
      validate: {
        validator: (value: number) => value >= 0,
        message: 'Price must be a positive number',
      },
    },
    deliveryTime: {
      type: Number,
      required: [true, 'Delivery time is required'],
      min: [1, 'Delivery time must be at least 1 day'],
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: (tags: string[]) => tags.length <= 10,
        message: 'Cannot have more than 10 tags',
      },
    },
    images: {
      type: [String],
      default: [],
      validate: {
        validator: (images: string[]) => images.length <= 5,
        message: 'Cannot have more than 5 images',
      },
    },
    status: {
      type: String,
      enum: Object.values(ServiceStatus),
      default: ServiceStatus.ACTIVE,
      index: true,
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
        const { __v, ...rest } = ret;
        return rest;
      },
    },
  }
);

// Indexes for performance
serviceSchema.index({ user_id: 1, status: 1 });
serviceSchema.index({ created_at: -1 });
serviceSchema.index({ price: 1 });
serviceSchema.index({ category: 1 });
serviceSchema.index({ deliveryTime: 1 });
serviceSchema.index({ tags: 1 });
serviceSchema.index({ title: 'text', description: 'text' });

// Virtual for orders
serviceSchema.virtual('orders', {
  ref: 'Order',
  localField: '_id',
  foreignField: 'service_id',
});

export const Service = mongoose.model<IService>('Service', serviceSchema);
