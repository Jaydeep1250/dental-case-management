import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import AppRouter from './routes/AppRouter';

const theme = createTheme({
  palette: {
    primary: { main: '#0C2D5A', light: '#185FA5', dark: '#081d3b', contrastText: '#ffffff' },
    secondary: { main: '#1D9E75', light: '#5DCAA5', dark: '#0F6E56', contrastText: '#ffffff' },
    error:   { main: '#E24B4A' },
    warning: { main: '#BA7517' },
    success: { main: '#3B6D11' },
    info:    { main: '#185FA5' },
    background: { default: '#F0F2F5', paper: '#ffffff' },
    text: { primary: '#1a2332', secondary: '#6b7a99', disabled: '#a0aec0' },
    divider: 'rgba(0,0,0,0.08)',
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h5: { fontWeight: 600, color: '#1a2332' },
    h6: { fontWeight: 600, color: '#1a2332' },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600, color: '#6b7a99' },
    body2: { color: '#6b7a99' },
    caption: { color: '#6b7a99', letterSpacing: '0.04em' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 600, borderRadius: 8, boxShadow: 'none', '&:hover': { boxShadow: 'none' } },
        containedPrimary: { background: '#0C2D5A', '&:hover': { background: '#185FA5' } },
        outlinedPrimary: { borderColor: '#0C2D5A', color: '#0C2D5A', '&:hover': { background: '#E6F1FB', borderColor: '#185FA5' } },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: '0.5px solid rgba(0,0,0,0.06)' },
      },
    },
    MuiCardContent: {
      styleOverrides: { root: { padding: '20px', '&:last-child': { paddingBottom: 20 } } },
    },
    MuiPaper: {
      styleOverrides: {
        root: { boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: '0.5px solid rgba(0,0,0,0.06)' },
        elevation2: { boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { background: '#ffffff', color: '#1a2332', boxShadow: 'none', borderBottom: '0.5px solid rgba(0,0,0,0.08)' },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { background: '#0C2D5A', color: '#ffffff', borderRight: 'none' },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          margin: '2px 8px',
          color: 'rgba(255,255,255,0.65)',
          '& .MuiListItemIcon-root': { color: 'rgba(255,255,255,0.5)', minWidth: 36 },
          '&:hover': { background: 'rgba(255,255,255,0.08)', color: '#ffffff', '& .MuiListItemIcon-root': { color: '#ffffff' } },
          '&.Mui-selected': {
            background: '#185FA5', color: '#ffffff',
            '& .MuiListItemIcon-root': { color: '#ffffff' },
            '&:hover': { background: '#1e73c0' },
          },
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            fontWeight: 600, fontSize: '0.72rem', textTransform: 'uppercase',
            letterSpacing: '0.05em', color: '#6b7a99',
            backgroundColor: '#F8FAFC', borderBottom: '1px solid rgba(0,0,0,0.08)',
          },
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: { '&:hover td': { background: '#F8FAFC' }, '&:last-child td': { borderBottom: 0 } },
      },
    },
    MuiTableCell: {
      styleOverrides: { root: { borderColor: 'rgba(0,0,0,0.06)', fontSize: '0.82rem' } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#185FA5' },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#0C2D5A', borderWidth: 1.5 },
        },
        notchedOutline: { borderColor: 'rgba(0,0,0,0.18)' },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { fontSize: '0.85rem', color: '#6b7a99', '&.Mui-focused': { color: '#0C2D5A' } },
      },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 6, fontWeight: 500, fontSize: '0.72rem' } },
    },
    MuiTooltip: {
      styleOverrides: { tooltip: { background: '#1a2332', fontSize: '0.75rem', borderRadius: 6 } },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: 8, fontSize: '0.82rem' } },
    },
  },
});

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
});

const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="colored"
    />
    <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>
);

export default App;
