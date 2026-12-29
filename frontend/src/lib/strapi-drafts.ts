import { STRAPI_DRAFTS } from 'astro:env/server';

/** Adds Strapi's draft flag to a request on Vercel previews; unchanged on the live site. */
export const withDrafts = (path: string): string =>
  STRAPI_DRAFTS ? `${path}${path.includes('?') ? '&' : '?'}status=draft` : path;
