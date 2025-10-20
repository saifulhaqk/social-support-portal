
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
    // Function to handle language change
  const handleChange = (lng: string) => i18n.changeLanguage(lng);

  return (
    <FormControl size="small" variant="outlined">
      <InputLabel id="lang-label">{t('language')}</InputLabel>
      <Select
        labelId="lang-label"
        label={t('language')}
        value={i18n.language.startsWith('ar') ? 'ar' : 'en'}// Set the current language value
        onChange={(e) => handleChange(e.target.value)}
        aria-label={t('language')}
      >
        <MenuItem value="en">{t('english')}</MenuItem> {/* English option */}
        <MenuItem value="ar">{t('arabic')}</MenuItem>{/* Arabic option */}
      </Select>
    </FormControl>
  );
}
