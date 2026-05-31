import { z } from 'zod';

export const caseSchema = z.object({
  patientName: z.string().min(1, 'Patient name is required').max(150),
  patientAge: z
    .number({ invalid_type_error: 'Age must be a number' })
    .int()
    .min(0, 'Age cannot be negative')
    .max(150, 'Age cannot exceed 150'),
  patientGender: z.enum(['MALE', 'FEMALE', 'OTHER'], {
    errorMap: () => ({ message: 'Please select a gender' }),
  }),
  dentistName: z.string().min(1, 'Dentist name is required').max(150),
  dentistClinic: z.string().min(1, 'Dentist clinic is required').max(200),
  treatmentType: z.string().min(1, 'Treatment type is required').max(200),
  status: z.enum(['NEW', 'IN_PROGRESS', 'COMPLETED']).default('NEW'),
  impressionFileUrl: z
    .string()
    .url('Must be a valid URL')
    .optional()
    .or(z.literal('')),
  dueDate: z.string().min(1, 'Due date is required'),
  notes: z.string().max(2000, 'Notes cannot exceed 2000 characters').optional(),
});

export type CaseFormValues = z.infer<typeof caseSchema>;
