import { Request, Response } from 'express';
import { Service, ServiceStatus } from '../models/Service.model';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { Validators } from '../utils/validators';

export class ServiceController {
  static createService = asyncHandler(async (req: Request, res: Response) => {
    const { title, description, price, category, deliveryTime, tags, status } = req.body;

    Validators.validateRequired(req.body, [
      'title',
      'description',
      'price',
      'category',
      'deliveryTime',
    ]);

    const service = await Service.create({
      user_id: req.user?._id,
      title,
      description,
      price,
      category,
      deliveryTime,
      tags,
      status: status || ServiceStatus.ACTIVE,
    });

    res
      .status(201)
      .json(ApiResponse.created(service, 'Service created successfully'));
  });

  static getAllServices = asyncHandler(async (req: Request, res: Response) => {
    const { status, minPrice, maxPrice, search, page = 1, limit = 10 } = req.query;

    const filter: any = {};

    if (status) {
      filter.status = status;
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (search) {
      filter.$text = { $search: search as string };
    }

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const [services, total] = await Promise.all([
      Service.find(filter)
        .populate('user_id', 'name email profile_type')
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(limitNum),
      Service.countDocuments(filter),
    ]);

    res.json(
      ApiResponse.success({
        services,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum),
        },
      })
    );
  });

  static getServiceById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const service = await Service.findById(id).populate(
      'user_id',
      'name email profile_type phone'
    );

    if (!service) {
      throw ApiError.notFound('Service not found');
    }

    res.json(ApiResponse.success(service));
  });

  static getMyServices = asyncHandler(async (req: Request, res: Response) => {
    const services = await Service.find({ user_id: req.user?._id }).sort({
      created_at: -1,
    });

    res.json(
      ApiResponse.success({ services, count: services.length })
    );
  });

  static updateService = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { title, description, price, status } = req.body;

    const service = await Service.findById(id);

    if (!service) {
      throw ApiError.notFound('Service not found');
    }

    if (service.user_id.toString() !== req.user?._id) {
      throw ApiError.forbidden('You can only update your own services');
    }

    if (title) service.title = title;
    if (description) service.description = description;
    if (price !== undefined) service.price = price;
    if (status) service.status = status;

    await service.save();

    res.json(ApiResponse.success(service, 'Service updated successfully'));
  });

  static deleteService = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const service = await Service.findById(id);

    if (!service) {
      throw ApiError.notFound('Service not found');
    }

    if (service.user_id.toString() !== req.user?._id) {
      throw ApiError.forbidden('You can only delete your own services');
    }

    await service.deleteOne();

    res.json(ApiResponse.success(null, 'Service deleted successfully'));
  });
}
