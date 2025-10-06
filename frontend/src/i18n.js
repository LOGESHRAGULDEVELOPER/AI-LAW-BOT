import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: { translation: { appTitle: 'Appointment Booking', login: 'Login', register: 'Register' } },
  ta: { translation: { appTitle: 'நியமனம் முன்பதிவு', login: 'உள்நுழை', register: 'பதிவு' } }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;
