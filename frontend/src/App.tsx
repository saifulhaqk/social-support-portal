
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';
import { useEffect, useMemo, useState } from 'react';
import { RouterProvider } from 'react-router-dom';
import router from './router';
import { useTranslation } from 'react-i18next';
import Layout from './components/Layout';

export default function App() {
  const { i18n } = useTranslation();
  const [direction, setDirection] = useState<'ltr' | 'rtl'>(() => (i18n.dir() as 'ltr' | 'rtl'));

  // Update the text direction (LTR/RTL) when the language changes
  useEffect(() => {
    const handler = () => setDirection(i18n.dir() as 'ltr' | 'rtl');
    i18n.on('languageChanged', handler);
    return () => {
      i18n.off('languageChanged', handler);
    };
  }, [i18n]);

// Create a Material-UI theme with dynamic direction (LTR/RTL)
  const theme = useMemo(
    () => createTheme({ direction, palette: { mode: 'light' } }),
    [direction]
  );

// Create an Emotion cache for styling, with RTL support if needed
  const cache = useMemo(
    () =>
      createCache({
        key: direction === 'rtl' ? 'mui-rtl' : 'mui', 
        stylisPlugins: direction === 'rtl' ? [rtlPlugin] : []
      }),
    [direction]
  );

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Layout>
          <RouterProvider router={router} />
        </Layout>
      </ThemeProvider>
    </CacheProvider>
  );
}
