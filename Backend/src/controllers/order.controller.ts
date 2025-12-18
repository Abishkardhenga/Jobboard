import { Request, Response } from 'express';
import { Order, OrderStatus } from '../models/Order.model';
import { Service } from '../models/Service.model';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export class OrderController {
  static createOrder = asyncHandler(async (req: Request, res: Response) => {
    const { service_id } = req.body;

    if (!service_id) {
      throw ApiError.badRequest('Service ID is required');
    }

    const service = await Service.findById(service_id);
    if (!service) {
      throw ApiError.notFound('Service not found');
    }

    if (service.user_id.toString() === req.user?._id) {
      throw ApiError.badRequest('You cannot order your own service');
    }

    const existingOrder = await Order.findOne({
      service_id,
      client_id: req.user?._id,
    });

    if (existingOrder) {
      throw ApiError.conflict('You have already ordered this service');
    }

    const order = await Order.create({
      service_id,
      client_id: req.user?._id,
      status: OrderStatus.PENDING,
    });

    await order.populate([
      { path: 'service_id', populate: { path: 'user_id', select: 'name email' } },
      { path: 'client_id', select: 'name email' },
    ]);

    res
      .status(201)
      .json(ApiResponse.created(order, 'Order created successfully'));
  });

  static getMyOrders = asyncHandler(async (req: Request, res: Response) => {
    const { status } = req.query;
    const filter: any = { client_id: req.user?._id };

    if (status) {
      filter.status = status;
    }

    const orders = await Order.find(filter)
      .populate({
        path: 'service_id',
        populate: { path: 'user_id', select: 'name email phone' },
      })
      .sort({ order_date: -1 });

    res.json(ApiResponse.success({ orders, count: orders.length }));
  });

  static getOrdersForMyServices = asyncHandler(
    async (req: Request, res: Response) => {
      const { status } = req.query;

      const myServices = await Service.find({ user_id: req.user?._id }).select(
        '_id'
      );
      const serviceIds = myServices.map((s) => s._id);

      const filter: any = { service_id: { $in: serviceIds } };
      if (status) {
        filter.status = status;
      }

      const orders = await Order.find(filter)
        .populate('service_id')
        .populate('client_id', 'name email phone')
        .sort({ order_date: -1 });

      res.json(ApiResponse.success({ orders, count: orders.length }));
    }
  );

  static updateOrderStatus = asyncHandler(
    async (req: Request, res: Response) => {
      const { id } = req.params;
      const { status } = req.body;

      if (!status || !Object.values(OrderStatus).includes(status)) {
        throw ApiError.badRequest('Invalid order status');
      }

      const order = await Order.findById(id).populate('service_id');
      if (!order) {
        throw ApiError.notFound('Order not found');
      }

      const service = order.service_id as any;
      if (service.user_id.toString() !== req.user?._id) {
        throw ApiError.forbidden(
          'You can only update orders for your own services'
        );
      }

      order.status = status;
      await order.save();

      res.json(ApiResponse.success(order, 'Order status updated successfully'));
    }
  );

  static getOrderById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const order = await Order.findById(id)
      .populate({
        path: 'service_id',
        populate: { path: 'user_id', select: 'name email phone' },
      })
      .populate('client_id', 'name email phone');

    if (!order) {
      throw ApiError.notFound('Order not found');
    }

    const service = order.service_id as any;
    if (
      order.client_id._id.toString() !== req.user?._id &&
      service.user_id._id.toString() !== req.user?._id
    ) {
      throw ApiError.forbidden('You do not have access to this order');
    }

    res.json(ApiResponse.success(order));
  });
}
