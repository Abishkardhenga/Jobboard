import { Request, Response } from 'express';
import { ServiceApplication, ServiceApplicationStatus } from '../models/ServiceApplication.model';
import { Service } from '../models/Service.model';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export class ServiceApplicationController {
  static applyForService = asyncHandler(async (req: Request, res: Response) => {
    const { service_id, proposal, proposedPrice, deliveryTime, portfolio } = req.body;

    if (!service_id) {
      throw ApiError.badRequest('Service ID is required');
    }

    if (!proposal) {
      throw ApiError.badRequest('Proposal is required');
    }

    const service = await Service.findById(service_id);
    if (!service) {
      throw ApiError.notFound('Service not found');
    }

    if (service.user_id.toString() === req.user?._id) {
      throw ApiError.badRequest('You cannot apply to your own service');
    }

    const existingApplication = await ServiceApplication.findOne({
      service_id,
      applicant_id: req.user?._id,
    });

    if (existingApplication) {
      throw ApiError.conflict('You have already applied for this service');
    }

    const application = await ServiceApplication.create({
      service_id,
      applicant_id: req.user?._id,
      status: ServiceApplicationStatus.PENDING,
      proposal,
      proposedPrice,
      deliveryTime,
      portfolio,
    });

    await application.populate([
      { path: 'service_id', populate: { path: 'user_id', select: 'name email' } },
      { path: 'applicant_id', select: 'name email' },
    ]);

    res
      .status(201)
      .json(
        ApiResponse.created(application, 'Application submitted successfully')
      );
  });

  static getMyApplications = asyncHandler(
    async (req: Request, res: Response) => {
      const { status } = req.query;
      const filter: any = { applicant_id: req.user?._id };

      if (status) {
        filter.status = status;
      }

      const applications = await ServiceApplication.find(filter)
        .populate({
          path: 'service_id',
          populate: { path: 'user_id', select: 'name email phone' },
        })
        .sort({ apply_date: -1 });

      res.json(
        ApiResponse.success({ applications, count: applications.length })
      );
    }
  );

  static getApplicationsForMyServices = asyncHandler(
    async (req: Request, res: Response) => {
      const { status, service_id } = req.query;

      const serviceFilter: any = { user_id: req.user?._id };
      if (service_id) {
        serviceFilter._id = service_id;
      }

      const myServices = await Service.find(serviceFilter).select('_id');
      const serviceIds = myServices.map((s) => s._id);

      const filter: any = { service_id: { $in: serviceIds } };
      if (status) {
        filter.status = status;
      }

      const applications = await ServiceApplication.find(filter)
        .populate('service_id')
        .populate('applicant_id', 'name email phone')
        .sort({ apply_date: -1 });

      res.json(
        ApiResponse.success({ applications, count: applications.length })
      );
    }
  );

  static updateApplicationStatus = asyncHandler(
    async (req: Request, res: Response) => {
      const { id } = req.params;
      const { status } = req.body;

      if (!status || !Object.values(ServiceApplicationStatus).includes(status)) {
        throw ApiError.badRequest('Invalid application status');
      }

      const application = await ServiceApplication.findById(id).populate('service_id');
      if (!application) {
        throw ApiError.notFound('Application not found');
      }

      const service = application.service_id as any;
      if (service.user_id.toString() !== req.user?._id) {
        throw ApiError.forbidden(
          'You can only update applications for your own services'
        );
      }

      application.status = status;
      await application.save();

      res.json(
        ApiResponse.success(
          application,
          'Application status updated successfully'
        )
      );
    }
  );

  static getApplicationById = asyncHandler(
    async (req: Request, res: Response) => {
      const { id } = req.params;

      const application = await ServiceApplication.findById(id)
        .populate({
          path: 'service_id',
          populate: { path: 'user_id', select: 'name email phone' },
        })
        .populate('applicant_id', 'name email phone');

      if (!application) {
        throw ApiError.notFound('Application not found');
      }

      const service = application.service_id as any;
      if (
        application.applicant_id._id.toString() !== req.user?._id &&
        service.user_id._id.toString() !== req.user?._id
      ) {
        throw ApiError.forbidden('You do not have access to this application');
      }

      res.json(ApiResponse.success(application));
    }
  );
}
