import { Request, Response } from 'express';
import { Job, JobType } from '../models/Job.model';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { Validators } from '../utils/validators';

export class JobController {
  static createJob = asyncHandler(async (req: Request, res: Response) => {
    const { title, description, location, salary, job_type, company, experienceLevel, salaryType } = req.body;

    Validators.validateRequired(req.body, [
      'title',
      'description',
      'location',
      'salary',
      'job_type',
      'company',
      'experienceLevel',
      'salaryType',
    ]);

    const job = await Job.create({
      posted_by: req.user?._id,
      title,
      description,
      location,
      salary,
      job_type,
      company,
      experienceLevel,
      salaryType,
    });

    res.status(201).json(ApiResponse.created(job, 'Job posted successfully'));
  });

  static getAllJobs = asyncHandler(async (req: Request, res: Response) => {
    const {
      job_type,
      location,
      minSalary,
      maxSalary,
      search,
      page = 1,
      limit = 10,
    } = req.query;

    const filter: any = {};

    if (job_type) {
      filter.job_type = job_type;
    }

    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }

    if (minSalary || maxSalary) {
      filter.salary = {};
      if (minSalary) filter.salary.$gte = Number(minSalary);
      if (maxSalary) filter.salary.$lte = Number(maxSalary);
    }

    if (search) {
      filter.$text = { $search: search as string };
    }

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const [jobs, total] = await Promise.all([
      Job.find(filter)
        .populate('posted_by', 'name email profile_type')
        .sort({ posted_date: -1 })
        .skip(skip)
        .limit(limitNum),
      Job.countDocuments(filter),
    ]);

    res.json(
      ApiResponse.success({
        jobs,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum),
        },
      })
    );
  });

  static getJobById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const job = await Job.findById(id).populate(
      'posted_by',
      'name email profile_type phone'
    );

    if (!job) {
      throw ApiError.notFound('Job not found');
    }

    res.json(ApiResponse.success(job));
  });

  static getMyJobs = asyncHandler(async (req: Request, res: Response) => {
    const jobs = await Job.find({ posted_by: req.user?._id }).sort({
      posted_date: -1,
    });

    res.json(ApiResponse.success({ jobs, count: jobs.length }));
  });

  static updateJob = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { title, description, location, salary, job_type } = req.body;

    const job = await Job.findById(id);

    if (!job) {
      throw ApiError.notFound('Job not found');
    }

    if (job.posted_by.toString() !== req.user?._id) {
      throw ApiError.forbidden('You can only update your own job posts');
    }

    if (title) job.title = title;
    if (description) job.description = description;
    if (location) job.location = location;
    if (salary !== undefined) job.salary = salary;
    if (job_type) job.job_type = job_type;

    await job.save();

    res.json(ApiResponse.success(job, 'Job updated successfully'));
  });

  static deleteJob = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const job = await Job.findById(id);

    if (!job) {
      throw ApiError.notFound('Job not found');
    }

    if (job.posted_by.toString() !== req.user?._id) {
      throw ApiError.forbidden('You can only delete your own job posts');
    }

    await job.deleteOne();

    res.json(ApiResponse.success(null, 'Job deleted successfully'));
  });
}
