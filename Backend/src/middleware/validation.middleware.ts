import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import { Validators } from '../utils/validators';

export const validateRequest = (requiredFields: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      Validators.validateRequired(req.body, requiredFields);
      next();
    } catch (error) {
      next(error);
    }
  };
};

export const validateObjectId = (paramName: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const id = req.params[paramName];
    if (!Validators.validateObjectId(id)) {
      return next(ApiError.badRequest(`Invalid ${paramName}`));
    }
    next();
  };
};
