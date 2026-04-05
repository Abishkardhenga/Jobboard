import { Router } from 'express';
import { ServiceApplicationController } from '../controllers/serviceApplication.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateObjectId, validateRequest } from '../middleware/validation.middleware';

const router = Router();

router.post(
  '/',
  authenticate,
  validateRequest(['service_id', 'proposal']),
  ServiceApplicationController.applyForService
);

router.get(
  '/my-applications',
  authenticate,
  ServiceApplicationController.getMyApplications
);

router.get(
  '/service-applications',
  authenticate,
  ServiceApplicationController.getApplicationsForMyServices
);

router.get(
  '/:id',
  authenticate,
  validateObjectId('id'),
  ServiceApplicationController.getApplicationById
);

router.put(
  '/:id/status',
  authenticate,
  validateObjectId('id'),
  validateRequest(['status']),
  ServiceApplicationController.updateApplicationStatus
);

export default router;
