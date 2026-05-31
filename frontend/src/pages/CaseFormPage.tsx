import { getApiErrorMessage } from '../utils/apiError';
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { toast } from 'react-toastify';
import { useCase, useCreateCase, useUpdateCase } from '../hooks/useCases';
import { caseSchema, CaseFormValues } from '../utils/caseSchema';
import { DentalCase } from '../types';
import PageHeader from '../components/PageHeader';
import Loader from '../components/Loader';

const GENDER_OPTIONS = [
  { value: 'MALE', label: 'Male' },
  { value: 'FEMALE', label: 'Female' },
  { value: 'OTHER', label: 'Other' },
];

const STATUS_OPTIONS = [
  { value: 'NEW', label: 'New' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'COMPLETED', label: 'Completed' },
];

const TREATMENT_OPTIONS = [
  'Crown',
  'Bridge',
  'Denture',
  'Implant',
  'Veneer',
  'Inlay/Onlay',
  'Orthodontic Appliance',
  'Night Guard',
  'Other',
];

// ─── Inner form — receives fully-resolved initial values ──────────────────────
// Splitting into a separate component ensures defaultValues are set once on
// mount. MUI Select (a controlled input) doesn't reliably pick up values that
// arrive later via reset(), causing the "not auto-selected" bug.
interface CaseFormInnerProps {
  isEdit: boolean;
  initialValues: CaseFormValues;
}

const CaseFormInner: React.FC<CaseFormInnerProps> = ({ isEdit, initialValues }) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const createMutation = useCreateCase();
  const updateMutation = useUpdateCase();
  const [apiError, setApiError] = React.useState('');

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CaseFormValues>({
    resolver: zodResolver(caseSchema),
    // All values set here from the start — no async reset() needed
    defaultValues: initialValues,
  });

  const onSubmit = async (data: CaseFormValues) => {
    setApiError('');
    try {
      const payload = {
        ...data,
        impressionFileUrl: data.impressionFileUrl || undefined,
        notes: data.notes || undefined,
      };

      if (isEdit && id) {
        await updateMutation.mutateAsync({ id, data: payload });
        toast.success('Case updated successfully!');
      } else {
        await createMutation.mutateAsync(payload);
        toast.success('Case created successfully!');
      }
      navigate('/cases');
    } catch (err: unknown) {
      const msg = getApiErrorMessage(err, 'Operation failed. Please try again.');
      setApiError(msg);
      toast.error(msg);
    }
  };

  return (
    <Box>
      <PageHeader
        title={isEdit ? 'Edit Case' : 'New Case'}
        subtitle={
          isEdit
            ? 'Update the case details below'
            : 'Fill in the details to create a new dental case'
        }
        action={
          <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/cases')}>
            Back to Cases
          </Button>
        }
      />

      <Card elevation={2}>
        <CardContent sx={{ p: 3 }}>
          {apiError && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {apiError}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Patient */}
            <Typography variant="subtitle1" fontWeight={600} mb={2} color="primary">
              Patient Information
            </Typography>
            <Grid container spacing={2} mb={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('patientName')}
                  label="Patient Name *"
                  fullWidth
                  error={!!errors.patientName}
                  helperText={errors.patientName?.message}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  {...register('patientAge', { valueAsNumber: true })}
                  label="Patient Age *"
                  type="number"
                  fullWidth
                  error={!!errors.patientAge}
                  helperText={errors.patientAge?.message}
                  inputProps={{ min: 0, max: 150 }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Controller
                  name="patientGender"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      select
                      label="Gender *"
                      fullWidth
                      error={!!errors.patientGender}
                      helperText={errors.patientGender?.message}
                    >
                      {GENDER_OPTIONS.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                />
              </Grid>
            </Grid>

            {/* Dentist */}
            <Typography variant="subtitle1" fontWeight={600} mb={2} color="primary">
              Dentist Information
            </Typography>
            <Grid container spacing={2} mb={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('dentistName')}
                  label="Dentist Name *"
                  fullWidth
                  error={!!errors.dentistName}
                  helperText={errors.dentistName?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('dentistClinic')}
                  label="Dentist Clinic *"
                  fullWidth
                  error={!!errors.dentistClinic}
                  helperText={errors.dentistClinic?.message}
                />
              </Grid>
            </Grid>

            {/* Case Details */}
            <Typography variant="subtitle1" fontWeight={600} mb={2} color="primary">
              Case Details
            </Typography>
            <Grid container spacing={2} mb={3}>
              <Grid item xs={12} md={6}>
                <Controller
                  name="treatmentType"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      select
                      label="Treatment Type *"
                      fullWidth
                      error={!!errors.treatmentType}
                      helperText={errors.treatmentType?.message}
                    >
                      {TREATMENT_OPTIONS.map((opt) => (
                        <MenuItem key={opt} value={opt}>
                          {opt}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      select
                      label="Status *"
                      fullWidth
                      error={!!errors.status}
                      helperText={errors.status?.message}
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  {...register('dueDate')}
                  label="Due Date *"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  error={!!errors.dueDate}
                  helperText={errors.dueDate?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...register('impressionFileUrl')}
                  label="Digital Impression File URL"
                  fullWidth
                  placeholder="https://example.com/impression.stl"
                  error={!!errors.impressionFileUrl}
                  helperText={errors.impressionFileUrl?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...register('notes')}
                  label="Notes"
                  fullWidth
                  multiline
                  rows={4}
                  placeholder="Any additional notes about the case..."
                  error={!!errors.notes}
                  helperText={errors.notes?.message}
                />
              </Grid>
            </Grid>

            <Box
              display="flex"
              gap={2}
              justifyContent={{ xs: 'stretch', sm: 'flex-end' }}
              flexDirection={{ xs: 'column-reverse', sm: 'row' }}
            >
              <Button variant="outlined" onClick={() => navigate('/cases')} fullWidth={false} sx={{ width: { xs: '100%', sm: 'auto' } }}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={isSubmitting}
                sx={{ width: { xs: '100%', sm: 'auto' } }}
                startIcon={
                  isSubmitting ? <CircularProgress size={16} color="inherit" /> : undefined
                }
              >
                {isSubmitting
                  ? isEdit
                    ? 'Updating...'
                    : 'Creating...'
                  : isEdit
                  ? 'Update Case'
                  : 'Create Case'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

// ─── Outer shell — handles data fetching before rendering the form ────────────
const toFormValues = (c: DentalCase): CaseFormValues => ({
  patientName: c.patientName,
  patientAge: c.patientAge,
  patientGender: c.patientGender,
  dentistName: c.dentistName,
  dentistClinic: c.dentistClinic,
  treatmentType: c.treatmentType,
  status: c.status,
  impressionFileUrl: c.impressionFileUrl || '',
  dueDate: c.dueDate ? new Date(c.dueDate).toISOString().split('T')[0] : '',
  notes: c.notes || '',
});

const EMPTY_VALUES: CaseFormValues = {
  patientName: '',
  patientAge: 0,
  patientGender: 'MALE',
  dentistName: '',
  dentistClinic: '',
  treatmentType: '',
  status: 'NEW',
  impressionFileUrl: '',
  dueDate: '',
  notes: '',
};

const CaseFormPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const isEdit = !!id;
  const { data: existingCase, isLoading } = useCase(id || '');

  // For edit: wait until data is fetched before mounting the form.
  // This guarantees defaultValues are complete on first render — fixing the
  // MUI Select auto-select bug caused by undefined → value transitions.
  if (isEdit && isLoading) return <Loader message="Loading case..." />;
  if (isEdit && !existingCase) return <Loader message="Loading case..." />;

  const initialValues = isEdit && existingCase ? toFormValues(existingCase) : EMPTY_VALUES;

  // key={id ?? 'new'} ensures the inner form fully remounts when switching
  // between create and edit routes without a page reload
  return <CaseFormInner key={id ?? 'new'} isEdit={isEdit} initialValues={initialValues} />;
};

export default CaseFormPage;
