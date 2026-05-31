import { body, ValidationChain } from 'express-validator';

export const createCaseValidation: ValidationChain[] = [
  body('patientName').trim().notEmpty().withMessage('Patient name is required'),
  body('patientAge')
    .notEmpty().withMessage('Patient age is required')
    .isInt({ min: 0, max: 150 }).withMessage('Patient age must be between 0 and 150'),
  body('patientGender')
    .notEmpty().withMessage('Patient gender is required')
    .isIn(['MALE', 'FEMALE', 'OTHER']).withMessage('Gender must be MALE, FEMALE, or OTHER'),
  body('dentistName').trim().notEmpty().withMessage('Dentist name is required'),
  body('dentistClinic').trim().notEmpty().withMessage('Dentist clinic is required'),
  body('treatmentType').trim().notEmpty().withMessage('Treatment type is required'),
  body('status')
    .optional()
    .isIn(['NEW', 'IN_PROGRESS', 'COMPLETED']).withMessage('Invalid status value'),
  body('dueDate')
    .notEmpty().withMessage('Due date is required')
    .isISO8601().withMessage('Due date must be a valid date'),
  body('impressionFileUrl').optional().isURL().withMessage('Impression file URL must be a valid URL'),
  body('notes').optional().isLength({ max: 2000 }).withMessage('Notes cannot exceed 2000 characters'),
];

export const updateCaseValidation: ValidationChain[] = [
  body('patientName').optional().trim().notEmpty().withMessage('Patient name cannot be empty'),
  body('patientAge')
    .optional()
    .isInt({ min: 0, max: 150 }).withMessage('Patient age must be between 0 and 150'),
  body('patientGender')
    .optional()
    .isIn(['MALE', 'FEMALE', 'OTHER']).withMessage('Gender must be MALE, FEMALE, or OTHER'),
  body('dentistName').optional().trim().notEmpty().withMessage('Dentist name cannot be empty'),
  body('dentistClinic').optional().trim().notEmpty().withMessage('Dentist clinic cannot be empty'),
  body('treatmentType').optional().trim().notEmpty().withMessage('Treatment type cannot be empty'),
  body('status')
    .optional()
    .isIn(['NEW', 'IN_PROGRESS', 'COMPLETED']).withMessage('Invalid status value'),
  body('dueDate').optional().isISO8601().withMessage('Due date must be a valid date'),
  body('impressionFileUrl').optional().isURL().withMessage('Impression file URL must be a valid URL'),
  body('notes').optional().isLength({ max: 2000 }).withMessage('Notes cannot exceed 2000 characters'),
];
