import { Router } from 'express';
import { JobController } from '../controllers/job.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateObjectId, validateRequest } from '../middleware/validation.middleware';

const router = Router();

router.post(
  '/',
  authenticate,
  validateRequest(['title', 'description', 'location', 'salary', 'job_type']),
  JobController.createJob
);

router.get('/', JobController.getAllJobs);

router.get('/my-jobs', authenticate, JobController.getMyJobs);

router.get('/:id', validateObjectId('id'), JobController.getJobById);

router.put(
  '/:id',
  authenticate,
  validateObjectId('id'),
  JobController.updateJob
);

router.delete(
  '/:id',
  authenticate,
  validateObjectId('id'),
  JobController.deleteJob
);

export default router;
