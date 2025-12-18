import { Router } from 'express';
import { PaymentController } from '../controllers/payment.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateObjectId, validateRequest } from '../middleware/validation.middleware';

const router = Router();

router.post(
  '/initiate',
  authenticate,
  validateRequest(['order_id']),
  PaymentController.initiatePayment
);

router.post(
  '/verify',
  authenticate,
  validateRequest(['payment_id', 'transaction_id']),
  PaymentController.verifyPayment
);

router.get('/my-payments', authenticate, PaymentController.getMyPayments);

router.get(
  '/:id',
  authenticate,
  validateObjectId('id'),
  PaymentController.getPaymentById
);

export default router;
