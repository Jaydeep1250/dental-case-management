import { Response, NextFunction } from 'express';
import { CaseService } from '../services/case.service';
import { AuthenticatedRequest } from '../types';
import { sendSuccess } from '../utils/apiResponse';
import { AppError } from '../utils/AppError';

const caseService = new CaseService();

export class DashboardController {
  async getStats(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user?.userId) { next(new AppError('Unauthorized', 401)); return; }
      const stats = await caseService.getDashboardStats(req.user.userId);
      sendSuccess(res, stats, 'Dashboard stats retrieved successfully');
    } catch (err) {
      next(err);
    }
  }
}
