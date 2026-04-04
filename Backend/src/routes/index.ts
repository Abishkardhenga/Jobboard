import { Router } from 'express';
import authRoutes from './auth.routes';
import serviceRoutes from './service.routes';
import orderRoutes from './order.routes';
import paymentRoutes from './payment.routes';
import jobRoutes from './job.routes';
import applicationRoutes from './application.routes';
import serviceApplicationRoutes from './serviceApplication.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/services', serviceRoutes);
router.use('/orders', orderRoutes);
router.use('/payments', paymentRoutes);
router.use('/jobs', jobRoutes);
router.use('/applications', applicationRoutes);
router.use('/service-applications', serviceApplicationRoutes);

export default router;
