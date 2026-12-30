import { STRAPI_DRAFTS } from 'astro:env/server';
import copy from '@/data/get-involved-copy.json';

/**
 * Shows the Get involved copy on Vercel previews before it is in Strapi. The
 * live site never uses it: About has no drafts in Strapi, so saving there would
 * publish at once. Delete this file and its uses once
 * backend/apply-get-involved.js --publish has run.
 */
type Fields = Record<string, unknown>;

export const withPendingFields = <T extends object>(
  type: 'global' | 'basicPage' | 'partnersPage',
  data: T | null,
): T | null => (STRAPI_DRAFTS && data ? { ...data, ...copy[type] } : data);

export const withPendingHomepage = <T extends { blocks?: { __component: string }[] }>(
  data: T | null,
): T | null => {
  if (!STRAPI_DRAFTS || !data) return data;
  const { blocks, ...fields } = copy.homepage;
  const pending: Record<string, Fields | undefined> = blocks;
  return {
    ...data,
    ...fields,
    blocks: data.blocks?.map((block) => ({ ...block, ...pending[block.__component] })),
  };
};
