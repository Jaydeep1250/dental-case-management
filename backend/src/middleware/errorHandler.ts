import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { AppError } from '../utils/AppError';

interface LegacyError extends Error {
  statusCode?: number;
  code?: number;
}

export const errorHandler = (
  err: LegacyError | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = 500;
  let message = 'Internal Server Error';

  // Structured AppError (preferred path)
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }
  // Mongoose validation error
  else if (err instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }
  // Mongoose invalid ObjectId
  else if (err instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = `Invalid value for field: ${err.path}`;
  }
  // MongoDB duplicate key
  else if ((err as LegacyError).code === 11000) {
    statusCode = 409;
    message = 'A record with this value already exists.';
  }
  // Fallback for plain Error objects with a statusCode property
  else if (err.message) {
    statusCode = (err as LegacyError).statusCode || 500;
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

export const notFound = (_req: Request, res: Response): void => {
  res.status(404).json({ success: false, message: 'Route not found' });
};
