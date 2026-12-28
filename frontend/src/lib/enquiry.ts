/** Where the contact and partnership forms are emailed, and the address shown when a form cannot send. */
export const ENQUIRY_EMAIL = 'external-affairs@empower.org.ki';

/** Keys match the `enquiry_type` enumeration on Strapi's web-form. */
export const ENQUIRY_TYPES = {
  funding: 'Funding',
  delivery_partnership: 'Delivery partnership',
  community_request: 'Community request',
  other: 'Other',
} as const;

export type EnquiryType = keyof typeof ENQUIRY_TYPES;

export const ENQUIRY_TYPE_KEYS = Object.keys(ENQUIRY_TYPES) as [EnquiryType, ...EnquiryType[]];
