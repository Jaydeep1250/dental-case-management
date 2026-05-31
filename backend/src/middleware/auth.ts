import { RequestHandler, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { AuthenticatedRequest } from '../types';
import { sendError } from '../utils/apiResponse';

/**
 * Middleware: validates JWT from Authorization header and attaches payload to req.user
 */
export const authenticate: RequestHandler = (
  req,
  res: Response,
  next: NextFunction
): void => {
  const authenticatedReq = req as AuthenticatedRequest;
  const authHeader = authenticatedReq.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    sendError(res, 'Access denied. No token provided.', 401);
    return;
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = verifyToken(token);
    authenticatedReq.user = payload;
    next();
  } catch {
    sendError(res, 'Invalid or expired token.', 401);
  }
};
