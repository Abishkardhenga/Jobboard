import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import { JWTService, TokenPayload } from '../utils/jwt';
import { asyncHandler } from '../utils/asyncHandler';
import { User, ProfileType } from '../models/User.model';

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload & { _id: string };
    }
  }
}

export const authenticate = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ')
      ? authHeader.substring(7)
      : req.cookies?.accessToken;

    if (!token) {
      throw ApiError.unauthorized('Access token is required');
    }

    const decoded = JWTService.verifyToken(token);

    const user = await User.findById(decoded.userId);
    if (!user) {
      throw ApiError.unauthorized('User not found');
    }

    req.user = {
      ...decoded,
      _id: decoded.userId,
    };

    next();
  }
);

export const authorize = (...allowedProfileTypes: ProfileType[]) => {
  return asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      throw ApiError.unauthorized('Authentication required');
    }

    if (
      allowedProfileTypes.length > 0 &&
      !allowedProfileTypes.includes(req.user.profile_type as ProfileType)
    ) {
      throw ApiError.forbidden(
        'You do not have permission to access this resource'
      );
    }

    next();
  });
};
