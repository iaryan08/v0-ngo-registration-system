import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('[v0] Error:', error);

  // Zod validation errors
  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: error.errors[0].message,
      details: error.errors,
    });
  }

  // MongoDB duplicate key error
  if ((error as any).code === 11000) {
    return res.status(409).json({
      success: false,
      error: 'Resource already exists',
      message: 'A record with this information already exists',
    });
  }

  // Default error
  return res.status(500).json({
    success: false,
    error: error.message || 'Internal server error',
  });
};
