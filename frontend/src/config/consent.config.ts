import type { ConsentConfig } from '@/lib/consent.types';

const consentConfig: ConsentConfig = {
  /** Bump to force re-consent when categories change */
  version: 1,

  /** 'consent_mode_v2' = scripts load with denied defaults, cookieless pings
   *  'strict' = scripts fully blocked until consent granted */
  mode: 'strict',

  /** localStorage key for stored preferences */
  storageKey: 'ek-consent',

  categories: {
    necessary: {
      label: 'Necessary',
      description: 'Remembers your cookie choice and keeps the site working.',
      required: true,
      defaultEnabled: true,
      gcmTypes: ['security_storage'],
    },
    analytics: {
      label: 'Analytics',
      description: 'Counts visits and shows us which pages are read.',
      required: false,
      defaultEnabled: false,
      gcmTypes: ['analytics_storage'],
    },
    marketing: {
      label: 'Marketing',
      description: 'Measures our Facebook and Instagram campaigns and shows Empower Kiribati ads to people who have visited this site.',
      required: false,
      defaultEnabled: false,
      gcmTypes: ['ad_storage', 'ad_user_data', 'ad_personalization'],
    },
  },

  ui: {
    heading: 'Cookies on this site',
    description:
      'We use cookies and similar tools to measure visits and to show Empower Kiribati ads to people who have visited this site. They load only if you accept.',
    acceptAll: 'Accept',
    declineAll: 'Decline',
    customize: 'Choose',
    savePreferences: 'Save my choice',
    settingsHeading: 'Cookie settings',
    alwaysOnLabel: 'Always on',
    privacyPolicyLabel: 'Privacy Policy',
  },

  /** Milliseconds before banner slides in */
  showDelay: 500,
};

export default consentConfig;
