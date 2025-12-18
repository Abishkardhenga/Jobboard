import { Router } from 'express';
import { ApplicationController } from '../controllers/application.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateObjectId, validateRequest } from '../middleware/validation.middleware';

const router = Router();

router.post(
  '/',
  authenticate,
  validateRequest(['job_id']),
  ApplicationController.applyForJob
);

router.get(
  '/my-applications',
  authenticate,
  ApplicationController.getMyApplications
);

router.get(
  '/job-applications',
  authenticate,
  ApplicationController.getApplicationsForMyJobs
);

router.get(
  '/:id',
  authenticate,
  validateObjectId('id'),
  ApplicationController.getApplicationById
);

router.put(
  '/:id/status',
  authenticate,
  validateObjectId('id'),
  validateRequest(['status']),
  ApplicationController.updateApplicationStatus
);

export default router;
