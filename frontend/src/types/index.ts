// ─── Auth ────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

// ─── Case ────────────────────────────────────────────────────────────────────

export type CaseStatus = 'NEW' | 'IN_PROGRESS' | 'COMPLETED';
export type PatientGender = 'MALE' | 'FEMALE' | 'OTHER';

export interface DentalCase {
  _id: string;
  patientName: string;
  patientAge: number;
  patientGender: PatientGender;
  dentistName: string;
  dentistClinic: string;
  treatmentType: string;
  status: CaseStatus;
  impressionFileUrl?: string;
  dueDate: string;
  notes?: string;
  createdBy: { _id: string; name: string; email: string } | string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCaseInput {
  patientName: string;
  patientAge: number;
  patientGender: PatientGender;
  dentistName: string;
  dentistClinic: string;
  treatmentType: string;
  status?: CaseStatus;
  impressionFileUrl?: string;
  dueDate: string;
  notes?: string;
}

export type UpdateCaseInput = Partial<CreateCaseInput>;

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

// ─── Dashboard ────────────────────────────────────────────────────────────────

export interface DashboardStats {
  totalCases: number;
  newCases: number;
  inProgressCases: number;
  completedCases: number;
}

// ─── Query Params ─────────────────────────────────────────────────────────────

export interface CaseFilters {
  page?: number;
  limit?: number;
  search?: string;
  status?: CaseStatus | '';
  sortBy?: 'dueDate' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}
