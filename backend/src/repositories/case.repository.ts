import { DentalCase, IDentalCaseDocument } from '../models/DentalCase';
import { CaseQueryParams, PaginatedResponse, DashboardStats } from '../types';
import mongoose from 'mongoose';

/**
 * Escape special regex characters to prevent ReDoS attacks.
 * Raw user input must never be placed directly into a $regex query.
 */
const escapeRegex = (str: string): string =>
  str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class CaseRepository {
  async create(data: Partial<IDentalCaseDocument>): Promise<IDentalCaseDocument> {
    const dentalCase = new DentalCase(data);
    return dentalCase.save();
  }

  async findById(id: string): Promise<IDentalCaseDocument | null> {
    if (!mongoose.isValidObjectId(id)) return null;
    return DentalCase.findById(id).populate('createdBy', 'name email');
  }

  async findAll(
    params: CaseQueryParams,
    createdBy?: string
  ): Promise<PaginatedResponse<IDentalCaseDocument>> {
    const page = Math.max(parseInt(params.page || '1', 10), 1);
    // Clamp: minimum 1, maximum 100. Prevents limit=0 returning all documents.
    const limit = Math.min(Math.max(parseInt(params.limit || '10', 10), 1), 100);
    const skip = (page - 1) * limit;

    const filter: mongoose.FilterQuery<IDentalCaseDocument> = {};

    // Scope results to the requesting user (multi-user data isolation)
    if (createdBy) {
      filter.createdBy = new mongoose.Types.ObjectId(createdBy);
    }

    if (params.status) {
      filter.status = params.status;
    }

    if (params.search) {
      const safe = escapeRegex(params.search.trim());
      filter.$or = [
        { patientName: { $regex: safe, $options: 'i' } },
        { dentistName: { $regex: safe, $options: 'i' } },
      ];
    }

    const sortField = params.sortBy === 'dueDate' ? 'dueDate' : 'createdAt';
    const sortOrder = params.sortOrder === 'asc' ? 1 : -1;
    const sort: Record<string, 1 | -1> = { [sortField]: sortOrder };

    const [data, total] = await Promise.all([
      DentalCase.find(filter)
        .populate('createdBy', 'name email')
        .sort(sort)
        .skip(skip)
        .limit(limit),
      DentalCase.countDocuments(filter),
    ]);

    return {
      data,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async update(
    id: string,
    data: Partial<IDentalCaseDocument>,
    createdBy?: string
  ): Promise<IDentalCaseDocument | null> {
    if (!mongoose.isValidObjectId(id)) return null;
    const filter: mongoose.FilterQuery<IDentalCaseDocument> = { _id: id };
    if (createdBy) filter.createdBy = new mongoose.Types.ObjectId(createdBy);

    return DentalCase.findOneAndUpdate(filter, data, {
      new: true,
      runValidators: true,
    }).populate('createdBy', 'name email');
  }

  async delete(id: string, createdBy?: string): Promise<IDentalCaseDocument | null> {
    if (!mongoose.isValidObjectId(id)) return null;
    const filter: mongoose.FilterQuery<IDentalCaseDocument> = { _id: id };
    if (createdBy) filter.createdBy = new mongoose.Types.ObjectId(createdBy);
    return DentalCase.findOneAndDelete(filter);
  }

  async getDashboardStats(createdBy?: string): Promise<DashboardStats> {
    const matchStage = createdBy
      ? { $match: { createdBy: new mongoose.Types.ObjectId(createdBy) } }
      : { $match: {} };

    const stats = await DentalCase.aggregate<{ _id: string; count: number }>([
      matchStage,
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const result: DashboardStats = {
      totalCases: 0,
      newCases: 0,
      inProgressCases: 0,
      completedCases: 0,
    };

    for (const item of stats) {
      result.totalCases += item.count;
      if (item._id === 'NEW') result.newCases = item.count;
      if (item._id === 'IN_PROGRESS') result.inProgressCases = item.count;
      if (item._id === 'COMPLETED') result.completedCases = item.count;
    }

    return result;
  }
}
