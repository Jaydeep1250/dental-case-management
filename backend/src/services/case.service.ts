import { CaseRepository } from '../repositories/case.repository';
import { IDentalCaseDocument } from '../models/DentalCase';
import { CaseQueryParams, PaginatedResponse, DashboardStats } from '../types';
import { AppError } from '../utils/AppError';
import mongoose from 'mongoose';

const caseRepo = new CaseRepository();

export class CaseService {
  async createCase(
    data: Partial<IDentalCaseDocument>,
    userId: string
  ): Promise<IDentalCaseDocument> {
    return caseRepo.create({
      ...data,
      createdBy: new mongoose.Types.ObjectId(userId) as unknown as IDentalCaseDocument['createdBy'],
    });
  }

  async getCases(
    params: CaseQueryParams,
    userId: string
  ): Promise<PaginatedResponse<IDentalCaseDocument>> {
    return caseRepo.findAll(params, userId);
  }

  async getCaseById(id: string): Promise<IDentalCaseDocument> {
    const dentalCase = await caseRepo.findById(id);
    if (!dentalCase) throw new AppError('Case not found', 404);
    return dentalCase;
  }

  async updateCase(
    id: string,
    data: Partial<IDentalCaseDocument>,
    userId: string
  ): Promise<IDentalCaseDocument> {
    const updated = await caseRepo.update(id, data, userId);
    // null means either not found or not owned by this user
    if (!updated) throw new AppError('Case not found', 404);
    return updated;
  }

  async deleteCase(id: string, userId: string): Promise<void> {
    const deleted = await caseRepo.delete(id, userId);
    if (!deleted) throw new AppError('Case not found', 404);
  }

  async getDashboardStats(userId: string): Promise<DashboardStats> {
    return caseRepo.getDashboardStats(userId);
  }
}
