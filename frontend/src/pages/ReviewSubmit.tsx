import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Divider, List, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useFormData } from '../context/FormContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { submitApplication } from '../services/api';

export default function ReviewSubmit() {
  const { t } = useTranslation();
  const { data, reset } = useFormData();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSubmit = async () => {
    try {
      setStatus('idle');
      await submitApplication(data);
      setStatus('success');
      setDialogOpen(true); 
      reset();
    } catch (e) {
      setStatus('error');
    }
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    navigate('/'); // Navigate to Step 1 when the dialog is closed
  };

  return (
    <Stack spacing={2} aria-label={t('reviewSubmit')}>
      <Typography variant="h6">{t('reviewSubmit')}</Typography>
      {status === 'success' && <Alert severity="success">{t('submitted')}</Alert>}
      {status === 'error' && <Alert severity="error">{t('error')}</Alert>}

      <Divider />
      <Typography variant="subtitle1">{t('personalInformation')}</Typography>
      <List dense>
        {Object.entries(data.personal).map(([k, v]) => (
          <ListItem key={k}>
            <ListItemText primary={`${k}: ${v}`} />
          </ListItem>
        ))}
      </List>

      <Typography variant="subtitle1">{t('familyFinancialInfo')}</Typography>
      <List dense>
        {Object.entries(data.family).map(([k, v]) => (
          <ListItem key={k}>
            <ListItemText primary={`${k}: ${v}`} />
          </ListItem>
        ))}
      </List>

      <Typography variant="subtitle1">{t('situationDescriptions')}</Typography>
      <List dense>
        {Object.entries(data.situation).map(([k, v]) => (
          <ListItem key={k}>
            <ListItemText primary={`${k}: ${v}`} />
          </ListItem>
        ))}
      </List>

      <Box display="flex" gap={2}>
        <Button onClick={() => navigate('/step-3')} variant="outlined" aria-label={t('back')}>
          {t('back')}
        </Button>
        <Button onClick={handleSubmit} variant="contained" aria-label={t('submit')}>
          {t('submit')}
        </Button>
      </Box>

      {/* Dialog for submission confirmation */}
      <Dialog open={dialogOpen} onClose={handleDialogClose}>
        <DialogContent>
          <DialogContentText>{t('submitted')}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose} autoFocus>
            {t('ok')}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}