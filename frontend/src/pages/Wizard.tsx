
import { Box, Paper, Stack } from '@mui/material';
import { Outlet, useLocation } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';

const stepIndexMap: Record<string, number> = {
  '/': 1,
  '/step-2': 2,
  '/step-3': 3,
  '/review': 4
};

export default function Wizard() {
  const { pathname } = useLocation();
  const step = stepIndexMap[pathname] ?? 1;
  return (
    <Stack spacing={2}>
      <ProgressBar step={step} total={4} />
      <Paper elevation={1} sx={{ p: 2 }}>
        <Box>
          <Outlet />
        </Box>
      </Paper>
    </Stack>
  );
}
