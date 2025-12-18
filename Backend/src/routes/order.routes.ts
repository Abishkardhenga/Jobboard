import { Router } from 'express';
import { OrderController } from '../controllers/order.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateObjectId, validateRequest } from '../middleware/validation.middleware';

const router = Router();

router.post(
  '/',
  authenticate,
  validateRequest(['service_id']),
  OrderController.createOrder
);

router.get('/my-orders', authenticate, OrderController.getMyOrders);

router.get(
  '/service-orders',
  authenticate,
  OrderController.getOrdersForMyServices
);

router.get(
  '/:id',
  authenticate,
  validateObjectId('id'),
  OrderController.getOrderById
);

router.put(
  '/:id/status',
  authenticate,
  validateObjectId('id'),
  validateRequest(['status']),
  OrderController.updateOrderStatus
);

export default router;
