import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import TableSortLabel from '@mui/material/TableSortLabel';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Alert from '@mui/material/Alert';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SearchBar from '../components/SearchBar';
import StatusBadge from '../components/StatusBadge';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import { useCases, useDeleteCase } from '../hooks/useCases';
import { CaseFilters, CaseStatus, DentalCase } from '../types';
import { formatDate, isOverdue } from '../utils/formatters';

const STATUS_OPTIONS: Array<{ value: CaseStatus | ''; label: string }> = [
  { value: '', label: 'All Statuses' },
  { value: 'NEW', label: 'New' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'COMPLETED', label: 'Completed' },
];

const CaseListPage: React.FC = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<CaseFilters>({
    page: 1,
    limit: 10,
    search: '',
    status: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });
  const [deleteTarget, setDeleteTarget] = useState<DentalCase | null>(null);

  const { data, isLoading, isError } = useCases(filters);
  const deleteMutation = useDeleteCase();

  const setFilter = useCallback(<K extends keyof CaseFilters>(key: K, value: CaseFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  }, []);

  const handleSort = (field: 'dueDate' | 'createdAt') => {
    setFilters((prev) => ({
      ...prev,
      sortBy: field,
      sortOrder: prev.sortBy === field && prev.sortOrder === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteMutation.mutateAsync(deleteTarget._id);
      toast.success(`Case for "${deleteTarget.patientName}" deleted successfully`);
      setDeleteTarget(null);
    } catch (error) {
      toast.error('Failed to delete case. Please try again.');
    }
  };

  const cases = data?.data ?? [];
  const pagination = data?.pagination;

  return (
    <Box>
      <PageHeader
        title="Dental Cases"
        subtitle={pagination ? `${pagination.total} cases total` : ''}
        action={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate('/cases/new')}
          >
            New Case
          </Button>
        }
      />

      {/* Filters */}
      <Box
        display="flex"
        flexDirection={{ xs: 'column', sm: 'row' }}
        gap={2}
        mb={3}
        alignItems={{ xs: 'stretch', sm: 'center' }}
      >
        <SearchBar
          value={filters.search || ''}
          onChange={(v) => setFilter('search', v)}
          placeholder="Search by patient or dentist..."
        />
        <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 160 }, maxWidth: { sm: 200 } }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={filters.status || ''}
            label="Status"
            onChange={(e) => setFilter('status', e.target.value as CaseStatus | '')}
          >
            {STATUS_OPTIONS.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Error */}
      {isError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Failed to load cases. Please try again.
        </Alert>
      )}

      {/* Table */}
      <Paper elevation={2} sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Patient Name</TableCell>
                <TableCell>Dentist Name</TableCell>
                <TableCell>Treatment Type</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>
                  <TableSortLabel
                    active={filters.sortBy === 'dueDate'}
                    direction={filters.sortBy === 'dueDate' ? filters.sortOrder : 'asc'}
                    onClick={() => handleSort('dueDate')}
                  >
                    Due Date
                  </TableSortLabel>
                </TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      {Array.from({ length: 6 }).map((__, j) => (
                        <TableCell key={j}>
                          <Skeleton variant="text" />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                : cases.length === 0
                ? (
                  <TableRow>
                    <TableCell colSpan={6}>
                      <EmptyState
                        title="No cases found"
                        description="Try adjusting your search or filters."
                        action={
                          <Button
                            variant="outlined"
                            startIcon={<AddIcon />}
                            onClick={() => navigate('/cases/new')}
                          >
                            Create First Case
                          </Button>
                        }
                      />
                    </TableCell>
                  </TableRow>
                )
                : cases.map((c) => (
                    <TableRow key={c._id} hover>
                      <TableCell>{c.patientName}</TableCell>
                      <TableCell>{c.dentistName}</TableCell>
                      <TableCell>{c.treatmentType}</TableCell>
                      <TableCell>
                        <StatusBadge status={c.status} />
                      </TableCell>
                      <TableCell>
                        <Typography
                          variant="body2"
                          color={isOverdue(c.dueDate) && c.status !== 'COMPLETED' ? 'error' : 'inherit'}
                          fontWeight={isOverdue(c.dueDate) && c.status !== 'COMPLETED' ? 600 : 400}
                        >
                          {formatDate(c.dueDate)}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Tooltip title="View">
                          <IconButton
                            size="small"
                            onClick={() => navigate(`/cases/${c._id}`)}
                            color="info"
                          >
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton
                            size="small"
                            onClick={() => navigate(`/cases/${c._id}/edit`)}
                            color="primary"
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            size="small"
                            onClick={() => setDeleteTarget(c)}
                            color="error"
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </TableContainer>

        {pagination && (
          <TablePagination
            component="div"
            count={pagination.total}
            page={(pagination.page || 1) - 1}
            rowsPerPage={pagination.limit}
            onPageChange={(_, newPage) => setFilter('page', newPage + 1)}
            onRowsPerPageChange={(e) => setFilter('limit', parseInt(e.target.value, 10))}
            rowsPerPageOptions={[5, 10, 25, 50]}
          />
        )}
      </Paper>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Case"
        message={`Are you sure you want to delete the case for "${deleteTarget?.patientName}"? This action cannot be undone.`}
        confirmLabel="Delete"
        danger
        loading={deleteMutation.isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </Box>
  );
};

export default CaseListPage;
