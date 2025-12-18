import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import mongoose from 'mongoose';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    // Handle Mongoose validation errors
    if (err instanceof mongoose.Error.ValidationError) {
      const message = Object.values(err.errors)
        .map((e) => e.message)
        .join(', ');
      error = ApiError.badRequest(message);
    }
    // Handle Mongoose duplicate key errors
    else if ((err as any).code === 11000) {
      const field = Object.keys((err as any).keyPattern)[0];
      error = ApiError.conflict(`${field} already exists`);
    }
    // Handle Mongoose cast errors
    else if (err instanceof mongoose.Error.CastError) {
      error = ApiError.badRequest(`Invalid ${err.path}: ${err.value}`);
    }
    // Handle other errors
    else {
      error = ApiError.internal(
        process.env.NODE_ENV === 'production'
          ? 'Internal server error'
          : err.message
      );
    }
  }

  const apiError = error as ApiError;
  const statusCode = apiError.statusCode || 500;

  const response: any = {
    success: false,
    statusCode,
    message: apiError.message,
  };

  if (process.env.NODE_ENV === 'development') {
    response.stack = apiError.stack;
  }

  res.status(statusCode).json(response);
};

export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const error = ApiError.notFound(`Route ${req.originalUrl} not found`);
  next(error);
};
