import { Request, Response } from 'express';
import { Application, ApplicationStatus } from '../models/Application.model';
import { Job } from '../models/Job.model';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export class ApplicationController {
  static applyForJob = asyncHandler(async (req: Request, res: Response) => {
    const { job_id, cv, coverLetter } = req.body;

    if (!job_id) {
      throw ApiError.badRequest('Job ID is required');
    }

    const job = await Job.findById(job_id);
    if (!job) {
      throw ApiError.notFound('Job not found');
    }

    if (job.posted_by.toString() === req.user?._id) {
      throw ApiError.badRequest('You cannot apply to your own job posting');
    }

    const existingApplication = await Application.findOne({
      job_id,
      applicant_id: req.user?._id,
    });

    if (existingApplication) {
      throw ApiError.conflict('You have already applied for this job');
    }

    const application = await Application.create({
      job_id,
      applicant_id: req.user?._id,
      status: ApplicationStatus.PENDING,
      cv,
      coverLetter,
    });

    await application.populate([
      { path: 'job_id', populate: { path: 'posted_by', select: 'name email' } },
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

      const applications = await Application.find(filter)
        .populate({
          path: 'job_id',
          populate: { path: 'posted_by', select: 'name email phone' },
        })
        .sort({ apply_date: -1 });

      res.json(
        ApiResponse.success({ applications, count: applications.length })
      );
    }
  );

  static getApplicationsForMyJobs = asyncHandler(
    async (req: Request, res: Response) => {
      const { status, job_id } = req.query;

      const jobFilter: any = { posted_by: req.user?._id };
      if (job_id) {
        jobFilter._id = job_id;
      }

      const myJobs = await Job.find(jobFilter).select('_id');
      const jobIds = myJobs.map((j) => j._id);

      const filter: any = { job_id: { $in: jobIds } };
      if (status) {
        filter.status = status;
      }

      const applications = await Application.find(filter)
        .populate('job_id')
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

      if (!status || !Object.values(ApplicationStatus).includes(status)) {
        throw ApiError.badRequest('Invalid application status');
      }

      const application = await Application.findById(id).populate('job_id');
      if (!application) {
        throw ApiError.notFound('Application not found');
      }

      const job = application.job_id as any;
      if (job.posted_by.toString() !== req.user?._id) {
        throw ApiError.forbidden(
          'You can only update applications for your own job postings'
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

      const application = await Application.findById(id)
        .populate({
          path: 'job_id',
          populate: { path: 'posted_by', select: 'name email phone' },
        })
        .populate('applicant_id', 'name email phone');

      if (!application) {
        throw ApiError.notFound('Application not found');
      }

      const job = application.job_id as any;
      if (
        application.applicant_id._id.toString() !== req.user?._id &&
        job.posted_by._id.toString() !== req.user?._id
      ) {
        throw ApiError.forbidden('You do not have access to this application');
      }

      res.json(ApiResponse.success(application));
    }
  );
}
