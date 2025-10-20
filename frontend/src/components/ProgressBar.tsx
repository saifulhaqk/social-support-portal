
import { Box, LinearProgress, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function ProgressBar({ step, total }: { step: number; total: number }) {
  const { t } = useTranslation();
  // Calculate the progress percentage
  const value = (step / total) * 100;
  return (
    <Box role="progressbar" aria-valuenow={Math.round(value)} aria-label={t('progress')}>
     {/* Display the current step and total steps */}
      <Typography variant="body2" sx={{ mb: 1 }}>
        {t('step')} {step} {t('of')} {total}
      </Typography>
       {/* Render the progress bar */}
      <LinearProgress variant="determinate" value={value} />
    </Box>
  );
}
