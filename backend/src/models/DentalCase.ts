import mongoose, { Document, Schema } from 'mongoose';
import { CaseStatus, PatientGender } from '../types';

export interface IDentalCaseDocument extends Document {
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
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const DentalCaseSchema = new Schema<IDentalCaseDocument>(
  {
    patientName: {
      type: String,
      required: [true, 'Patient name is required'],
      trim: true,
      maxlength: [150, 'Patient name cannot exceed 150 characters'],
      index: true,
    },
    patientAge: {
      type: Number,
      required: [true, 'Patient age is required'],
      min: [0, 'Age cannot be negative'],
      max: [150, 'Age cannot exceed 150'],
    },
    patientGender: {
      type: String,
      required: [true, 'Patient gender is required'],
      enum: {
        values: ['MALE', 'FEMALE', 'OTHER'],
        message: 'Gender must be MALE, FEMALE, or OTHER',
      },
    },
    dentistName: {
      type: String,
      required: [true, 'Dentist name is required'],
      trim: true,
      maxlength: [150, 'Dentist name cannot exceed 150 characters'],
      index: true,
    },
    dentistClinic: {
      type: String,
      required: [true, 'Dentist clinic is required'],
      trim: true,
      maxlength: [200, 'Clinic name cannot exceed 200 characters'],
    },
    treatmentType: {
      type: String,
      required: [true, 'Treatment type is required'],
      trim: true,
      maxlength: [200, 'Treatment type cannot exceed 200 characters'],
    },
    status: {
      type: String,
      enum: {
        values: ['NEW', 'IN_PROGRESS', 'COMPLETED'],
        message: 'Status must be NEW, IN_PROGRESS, or COMPLETED',
      },
      default: 'NEW',
    },
    impressionFileUrl: {
      type: String,
      trim: true,
    },
    dueDate: {
      type: Date,
      required: [true, 'Due date is required'],
    },
    notes: {
      type: String,
      maxlength: [2000, 'Notes cannot exceed 2000 characters'],
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

// Compound indexes for common queries
DentalCaseSchema.index({ status: 1, createdAt: -1 });
DentalCaseSchema.index({ dueDate: 1 });
DentalCaseSchema.index({ patientName: 'text', dentistName: 'text' });

export const DentalCase = mongoose.model<IDentalCaseDocument>(
  'DentalCase',
  DentalCaseSchema
);
