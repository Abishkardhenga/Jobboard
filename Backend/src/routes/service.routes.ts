import { Router } from 'express';
import { ServiceController } from '../controllers/service.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateObjectId, validateRequest } from '../middleware/validation.middleware';

const router = Router();

router.post(
  '/',
  authenticate,
  validateRequest(['title', 'description', 'price']),
  ServiceController.createService
);

router.get('/', ServiceController.getAllServices);

router.get('/my-services', authenticate, ServiceController.getMyServices);

router.get('/:id', validateObjectId('id'), ServiceController.getServiceById);

router.put(
  '/:id',
  authenticate,
  validateObjectId('id'),
  ServiceController.updateService
);

router.delete(
  '/:id',
  authenticate,
  validateObjectId('id'),
  ServiceController.deleteService
);

export default router;
