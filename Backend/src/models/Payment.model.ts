import mongoose, { Document, Schema } from 'mongoose';

export enum PaymentMethod {
  ESEWA = 'eSewa',
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

export interface IPayment extends Document {
  order_id: mongoose.Types.ObjectId;
  payer_id: mongoose.Types.ObjectId;
  receiver_id: mongoose.Types.ObjectId;
  amount: number;
  payment_method: PaymentMethod;
  transaction_id?: string;
  payment_status: PaymentStatus;
  payment_date: Date;
}

const paymentSchema = new Schema<IPayment>(
  {
    order_id: {
      type: Schema.Types.ObjectId,
      ref: 'Order',
      required: [true, 'Order ID is required'],
      unique: true,
      index: true,
    },
    payer_id: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Payer ID is required'],
      index: true,
    },
    receiver_id: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Receiver ID is required'],
      index: true,
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0, 'Amount cannot be negative'],
      validate: {
        validator: (value: number) => value > 0,
        message: 'Amount must be greater than 0',
      },
    },
    payment_method: {
      type: String,
      enum: Object.values(PaymentMethod),
      default: PaymentMethod.ESEWA,
      required: true,
    },
    transaction_id: {
      type: String,
      sparse: true,
      unique: true,
    },
    payment_status: {
      type: String,
      enum: Object.values(PaymentStatus),
      default: PaymentStatus.PENDING,
      index: true,
    },
    payment_date: {
      type: Date,
      default: Date.now,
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
paymentSchema.index({ payer_id: 1, payment_status: 1 });
paymentSchema.index({ receiver_id: 1, payment_status: 1 });
paymentSchema.index({ payment_date: -1 });
paymentSchema.index({ transaction_id: 1 }, { sparse: true });

export const Payment = mongoose.model<IPayment>('Payment', paymentSchema);
