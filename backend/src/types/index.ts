import { Request } from 'express';
import { JwtPayload } from 'jsonwebtoken';

// ─── Auth ────────────────────────────────────────────────────────────────────

export interface ITokenPayload extends JwtPayload {
  userId: string;
  email: string;
}

export interface AuthenticatedRequest extends Request {
  user?: ITokenPayload;
}

// ─── User ────────────────────────────────────────────────────────────────────

export interface IUser {
  _id: string;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Case ────────────────────────────────────────────────────────────────────

export type CaseStatus = 'NEW' | 'IN_PROGRESS' | 'COMPLETED';
export type PatientGender = 'MALE' | 'FEMALE' | 'OTHER';

export interface IDentalCase {
  _id: string;
  patientName: string;
  patientAge: number;
  patientGender: PatientGender;
  dentistName: string;
  dentistClinic: string;
  treatmentType: string;
  status: CaseStatus;
  impressionFileUrl?: string;
  dueDate: Date;
  notes?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

// ─── API ─────────────────────────────────────────────────────────────────────

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationMeta;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

// ─── Query Params ─────────────────────────────────────────────────────────────

export interface CaseQueryParams {
  page?: string;
  limit?: string;
  search?: string;
  status?: CaseStatus;
  sortBy?: 'dueDate' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export interface DashboardStats {
  totalCases: number;
  newCases: number;
  inProgressCases: number;
  completedCases: number;
}
