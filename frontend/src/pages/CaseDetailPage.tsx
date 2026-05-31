import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';
import { useCase, useDeleteCase } from '../hooks/useCases';
import StatusBadge from '../components/StatusBadge';
import ConfirmDialog from '../components/ConfirmDialog';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import { formatDate, formatDateTime, isOverdue } from '../utils/formatters';

interface DetailRowProps {
  label: string;
  value: React.ReactNode;
}

const DetailRow: React.FC<DetailRowProps> = ({ label, value }) => (
  <Box>
    <Typography variant="caption" color="text.secondary" textTransform="uppercase" letterSpacing={0.5}>
      {label}
    </Typography>
    <Typography variant="body1" mt={0.25}>
      {value}
    </Typography>
  </Box>
);

const CaseDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { data: dentalCase, isLoading } = useCase(id || '');
  const deleteMutation = useDeleteCase();

  const handleDelete = async () => {
    if (!id) return;
    try {
      await deleteMutation.mutateAsync(id);
      toast.success('Case deleted successfully');
      navigate('/cases');
    } catch {
      toast.error('Failed to delete case. Please try again.');
      setDeleteOpen(false);
    }
  };

  if (isLoading) return <Loader message="Loading case details..." />;
  if (!dentalCase) return (
    <Box textAlign="center" py={8}>
      <Typography variant="h6" color="text.secondary">Case not found</Typography>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/cases')} sx={{ mt: 2 }}>
        Back to Cases
      </Button>
    </Box>
  );

  const overdue = isOverdue(dentalCase.dueDate) && dentalCase.status !== 'COMPLETED';

  return (
    <Box>
      <PageHeader
        title="Case Details"
        action={
          <Box display="flex" gap={1} flexWrap="wrap">
            <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/cases')}>
              Back
            </Button>
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={() => navigate(`/cases/${id}/edit`)}
            >
              Edit
            </Button>
            <Button
              variant="contained"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={() => setDeleteOpen(true)}
            >
              Delete
            </Button>
          </Box>
        }
      />

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box display="flex" alignItems="center" gap={2} flexWrap="wrap">
            <StatusBadge status={dentalCase.status} />
            {overdue && <Chip label="OVERDUE" color="error" size="small" variant="outlined" />}
            <Typography variant="body2" color="text.secondary">
              Created: {formatDateTime(dentalCase.createdAt)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Last Updated: {formatDateTime(dentalCase.updatedAt)}
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} color="primary" mb={2}>Patient Information</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <DetailRow label="Patient Name" value={dentalCase.patientName} />
                </Grid>
                <Grid item xs={6}>
                  <DetailRow label="Age" value={`${dentalCase.patientAge} years`} />
                </Grid>
                <Grid item xs={6}>
                  <DetailRow
                    label="Gender"
                    value={dentalCase.patientGender.charAt(0) + dentalCase.patientGender.slice(1).toLowerCase()}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} color="primary" mb={2}>Dentist Information</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <DetailRow label="Dentist Name" value={dentalCase.dentistName} />
                </Grid>
                <Grid item xs={12}>
                  <DetailRow label="Clinic" value={dentalCase.dentistClinic} />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} color="primary" mb={2}>Case Details</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <DetailRow label="Treatment Type" value={dentalCase.treatmentType} />
                </Grid>
                <Grid item xs={12} md={4}>
                  <DetailRow
                    label="Due Date"
                    value={
                      <Typography
                        component="span"
                        color={overdue ? 'error.main' : 'inherit'}
                        fontWeight={overdue ? 600 : 400}
                      >
                        {formatDate(dentalCase.dueDate)}
                        {overdue && ' (Overdue)'}
                      </Typography>
                    }
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <DetailRow
                    label="Digital Impression"
                    value={
                      dentalCase.impressionFileUrl ? (
                        <Link href={dentalCase.impressionFileUrl} target="_blank" rel="noopener">
                          View File
                        </Link>
                      ) : (
                        <Typography color="text.disabled">Not provided</Typography>
                      )
                    }
                  />
                </Grid>
                {dentalCase.notes && (
                  <Grid item xs={12}>
                    <Divider sx={{ my: 1 }} />
                    <DetailRow label="Notes" value={dentalCase.notes} />
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <ConfirmDialog
        open={deleteOpen}
        title="Delete Case"
        message={`Are you sure you want to delete the case for "${dentalCase.patientName}"? This action cannot be undone.`}
        confirmLabel="Delete"
        danger
        loading={deleteMutation.isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </Box>
  );
};

export default CaseDetailPage;
