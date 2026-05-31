import { Response, NextFunction } from 'express';
import { CaseService } from '../services/case.service';
import { AuthenticatedRequest, CaseQueryParams } from '../types';
import { sendSuccess, sendCreated } from '../utils/apiResponse';
import { AppError } from '../utils/AppError';

const caseService = new CaseService();

export class CaseController {
  async create(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user?.userId) { next(new AppError('Unauthorized', 401)); return; }
      const dentalCase = await caseService.createCase(req.body, req.user.userId);
      sendCreated(res, dentalCase, 'Case created successfully');
    } catch (err) {
      next(err);
    }
  }

  async getAll(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user?.userId) { next(new AppError('Unauthorized', 401)); return; }
      const params = req.query as unknown as CaseQueryParams;
      const result = await caseService.getCases(params, req.user.userId);
      sendSuccess(res, result, 'Cases retrieved successfully');
    } catch (err) {
      next(err);
    }
  }

  async getById(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const dentalCase = await caseService.getCaseById(req.params.id);
      sendSuccess(res, dentalCase, 'Case retrieved successfully');
    } catch (err) {
      next(err);
    }
  }

  async update(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user?.userId) { next(new AppError('Unauthorized', 401)); return; }
      const updated = await caseService.updateCase(req.params.id, req.body, req.user.userId);
      sendSuccess(res, updated, 'Case updated successfully');
    } catch (err) {
      next(err);
    }
  }

  async delete(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user?.userId) { next(new AppError('Unauthorized', 401)); return; }
      await caseService.deleteCase(req.params.id, req.user.userId);
      sendSuccess(res, null, 'Case deleted successfully');
    } catch (err) {
      next(err);
    }
  }
}
