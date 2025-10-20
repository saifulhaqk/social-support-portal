
import { AppBar, Box, Container, Toolbar, Typography } from '@mui/material';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from 'react-i18next';// i18n for translations
import { FormProvider } from '../context/FormContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t } = useTranslation(); // Translation function for dynamic text
  return (
    <FormProvider>
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
         {/* AppBar for the header */}
        <AppBar position="static" color="primary">
          <Toolbar>
            <Typography variant="h6" component="h1" aria-label={t('appTitle')}>
              {t('appTitle')}
            </Typography>
            <Box sx={{ flexGrow: 1 }} />
            <LanguageSwitcher /> {/* Dropdown to switch languages */}
          </Toolbar>
        </AppBar>
         {/* Main content container */}
        <Container maxWidth="md" sx={{ py: 3 }}>
          {children}  {/* Render the child components */}
        </Container>
      </Box>
    </FormProvider>
  );
};

export default Layout;
