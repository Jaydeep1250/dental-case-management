import React from 'react';
import Chip from '@mui/material/Chip';
import { CaseStatus } from '../types';

interface StatusBadgeProps {
  status: CaseStatus;
}

const statusConfig: Record<CaseStatus, { label: string; color: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info' | 'secondary' }> = {
  NEW: { label: 'New', color: 'info' },
  IN_PROGRESS: { label: 'In Progress', color: 'warning' },
  COMPLETED: { label: 'Completed', color: 'success' },
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const { label, color } = statusConfig[status] ?? { label: status, color: 'default' };
  return <Chip label={label} color={color} size="small" variant="filled" />;
};

export default StatusBadge;
