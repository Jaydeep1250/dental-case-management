import React from 'react';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import FolderIcon from '@mui/icons-material/Folder';
import FiberNewIcon from '@mui/icons-material/FiberNew';
import HourglassTopIcon from '@mui/icons-material/HourglassTop';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useDashboardStats } from '../hooks/useDashboard';
import PageHeader from '../components/PageHeader';

interface StatCardProps {
  title: string;
  value: number | undefined;
  loading: boolean;
  icon: React.ReactNode;
  iconColor: string;
  iconBg: string;
  valueColor: string;
  delta?: string;
  deltaColor?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, loading, icon, iconColor, iconBg, valueColor, delta, deltaColor }) => (
  <Card elevation={0} sx={{ height: '100%', border: '0.5px solid rgba(0,0,0,0.07)' }}>
    <CardContent sx={{ p: '18px !important' }}>
      <Box display="flex" alignItems="flex-start" justifyContent="space-between" gap={1}>
        <Box flex={1}>
          <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, color: '#6b7a99', display: 'block', mb: 0.75 }}>
            {title}
          </Typography>
          {loading ? (
            <Skeleton variant="text" width={64} height={44} />
          ) : (
            <Typography sx={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1, color: valueColor }}>
              {value ?? 0}
            </Typography>
          )}
          {delta && !loading && (
            <Typography variant="caption" sx={{ color: deltaColor ?? '#6b7a99', mt: 0.5, display: 'block' }}>
              {delta}
            </Typography>
          )}
        </Box>
        <Box sx={{ width: 44, height: 44, borderRadius: 2, bgcolor: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: iconColor, flexShrink: 0, '& svg': { fontSize: 22 } }}>
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const DashboardPage: React.FC = () => {
  const { data: stats, isLoading } = useDashboardStats();

  const cards = [
    { title: 'Total Cases',  value: stats?.totalCases,       icon: <FolderIcon />,       iconColor: '#185FA5', iconBg: '#E6F1FB', valueColor: '#0C2D5A', delta: 'All time',       deltaColor: '#6b7a99' },
    { title: 'New Cases',    value: stats?.newCases,          icon: <FiberNewIcon />,     iconColor: '#185FA5', iconBg: '#E6F1FB', valueColor: '#185FA5', delta: 'Awaiting start', deltaColor: '#185FA5' },
    { title: 'In Progress',  value: stats?.inProgressCases,  icon: <HourglassTopIcon />, iconColor: '#BA7517', iconBg: '#FAEEDA', valueColor: '#BA7517', delta: 'Active cases',   deltaColor: '#BA7517' },
    { title: 'Completed',    value: stats?.completedCases,   icon: <CheckCircleIcon />,  iconColor: '#3B6D11', iconBg: '#EAF3DE', valueColor: '#3B6D11', delta: 'Delivered',      deltaColor: '#3B6D11' },
  ];

  return (
    <Box>
      <PageHeader title="Dashboard" subtitle="Overview of all dental lab cases" />
      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid item xs={12} sm={6} lg={3} key={card.title}>
            <StatCard {...card} loading={isLoading} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default DashboardPage;
