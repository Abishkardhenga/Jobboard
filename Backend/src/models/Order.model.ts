import mongoose, { Document, Schema } from 'mongoose';

export enum OrderStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

export interface IOrder extends Document {
  service_id: mongoose.Types.ObjectId;
  client_id: mongoose.Types.ObjectId;
  order_date: Date;
  status: OrderStatus;
}

const orderSchema = new Schema<IOrder>(
  {
    service_id: {
      type: Schema.Types.ObjectId,
      ref: 'Service',
      required: [true, 'Service ID is required'],
      index: true,
    },
    client_id: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Client ID is required'],
      index: true,
    },
    order_date: {
      type: Date,
      default: Date.now,
      immutable: true,
    },
    status: {
      type: String,
      enum: Object.values(OrderStatus),
      default: OrderStatus.PENDING,
      index: true,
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
orderSchema.index({ client_id: 1, status: 1 });
orderSchema.index({ service_id: 1, status: 1 });
orderSchema.index({ order_date: -1 });

// Virtual for payment
orderSchema.virtual('payment', {
  ref: 'Payment',
  localField: '_id',
  foreignField: 'order_id',
  justOne: true,
});

// Prevent duplicate orders for the same service by the same client
orderSchema.index({ service_id: 1, client_id: 1 }, { unique: true });

export const Order = mongoose.model<IOrder>('Order', orderSchema);
