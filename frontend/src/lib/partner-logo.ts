import { absoluteUrl } from '@/lib/strapi-image';

const PARTNER_PLACEHOLDER = '/images/partner-placeholder.svg';

/**
 * A partner's logo, or the "Temporary Logo" placeholder for light backgrounds.
 * The placeholder does not name the partner, so always show the name as text too.
 */
export const partnerLogoSrc = (logo?: { url: string } | null): string =>
  logo ? absoluteUrl(logo.url) : PARTNER_PLACEHOLDER;
