import { Request, Response } from 'express';
import { Payment, PaymentStatus } from '../models/Payment.model';
import { Order } from '../models/Order.model';
import { Service } from '../models/Service.model';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export class PaymentController {
  static initiatePayment = asyncHandler(async (req: Request, res: Response) => {
    const { order_id } = req.body;

    if (!order_id) {
      throw ApiError.badRequest('Order ID is required');
    }

    const order = await Order.findById(order_id).populate('service_id');
    if (!order) {
      throw ApiError.notFound('Order not found');
    }

    if (order.client_id.toString() !== req.user?._id) {
      throw ApiError.forbidden('You can only pay for your own orders');
    }

    const existingPayment = await Payment.findOne({ order_id });
    if (existingPayment && existingPayment.payment_status === PaymentStatus.COMPLETED) {
      throw ApiError.conflict('Payment already completed for this order');
    }

    const service = order.service_id as any;

    const payment = await Payment.create({
      order_id,
      payer_id: req.user?._id,
      receiver_id: service.user_id,
      amount: service.price,
      payment_status: PaymentStatus.PENDING,
    });

    res.status(201).json(
      ApiResponse.created(
        {
          payment,
          esewaUrl: process.env.ESEWA_URL || 'https://esewa.com.np',
          merchantCode: process.env.ESEWA_MERCHANT_CODE,
        },
        'Payment initiated successfully'
      )
    );
  });

  static verifyPayment = asyncHandler(async (req: Request, res: Response) => {
    const { payment_id, transaction_id } = req.body;

    if (!payment_id || !transaction_id) {
      throw ApiError.badRequest('Payment ID and transaction ID are required');
    }

    const payment = await Payment.findById(payment_id);
    if (!payment) {
      throw ApiError.notFound('Payment not found');
    }

    if (payment.payer_id.toString() !== req.user?._id) {
      throw ApiError.forbidden('You can only verify your own payments');
    }

    payment.transaction_id = transaction_id;
    payment.payment_status = PaymentStatus.COMPLETED;
    payment.payment_date = new Date();

    await payment.save();

    res.json(ApiResponse.success(payment, 'Payment verified successfully'));
  });

  static getMyPayments = asyncHandler(async (req: Request, res: Response) => {
    const { type = 'sent' } = req.query;

    const filter: any =
      type === 'sent'
        ? { payer_id: req.user?._id }
        : { receiver_id: req.user?._id };

    const payments = await Payment.find(filter)
      .populate({
        path: 'order_id',
        populate: { path: 'service_id' },
      })
      .populate('payer_id', 'name email')
      .populate('receiver_id', 'name email')
      .sort({ payment_date: -1 });

    res.json(ApiResponse.success({ payments, count: payments.length }));
  });

  static getPaymentById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const payment = await Payment.findById(id)
      .populate({
        path: 'order_id',
        populate: { path: 'service_id' },
      })
      .populate('payer_id', 'name email')
      .populate('receiver_id', 'name email');

    if (!payment) {
      throw ApiError.notFound('Payment not found');
    }

    if (
      payment.payer_id._id.toString() !== req.user?._id &&
      payment.receiver_id._id.toString() !== req.user?._id
    ) {
      throw ApiError.forbidden('You do not have access to this payment');
    }

    res.json(ApiResponse.success(payment));
  });
}
