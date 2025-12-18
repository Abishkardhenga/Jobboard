import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';

const router = Router();

router.post(
  '/register',
  validateRequest(['name', 'email', 'password', 'phone', 'profile_type']),
  AuthController.register
);

router.post(
  '/login',
  validateRequest(['email', 'password']),
  AuthController.login
);

router.post('/logout', authenticate, AuthController.logout);

router.post('/refresh-token', AuthController.refreshToken);

router.get('/profile', authenticate, AuthController.getProfile);

export default router;
