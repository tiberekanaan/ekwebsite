import { STRAPI_URL } from 'astro:env/server';
import type { ImpactBlockData } from '@/components/blocks/ImpactBlock.astro';
import type { CloseBlockData } from '@/components/blocks/CloseBlock.astro';
import type { PartnerMarqueeBlockData } from '@/components/blocks/PartnerMarqueeBlock.astro';

export interface SharedHomepageBlocks {
  impact: ImpactBlockData;
  close: CloseBlockData;
  marquee: PartnerMarqueeBlockData;
}

const COMPONENTS = ['blocks.impact', 'blocks.close', 'blocks.partner-marquee'];

/**
 * The homepage entries that /partner-with-us shows too, so one edit in Strapi
 * updates both pages. A missing entry comes back as {} (component fallbacks apply).
 */
export async function fetchSharedHomepageBlocks(): Promise<SharedHomepageBlocks> {
  let blocks: Array<{ __component: string }> = [];
  try {
    const query = COMPONENTS.map((c) => `populate[blocks][on][${c}][populate]=*`).join('&');
    const res = await fetch(`${STRAPI_URL}/api/homepage?${query}`);
    if (res.ok) {
      const json = (await res.json()) as { data: { blocks?: typeof blocks } | null };
      blocks = json.data?.blocks ?? [];
    }
  } catch {
    // Strapi unreachable: every section falls back to its default copy.
  }
  const find = (component: string) => blocks.find((b) => b.__component === component) ?? {};
  return {
    impact: find('blocks.impact'),
    close: find('blocks.close'),
    marquee: find('blocks.partner-marquee'),
  };
}
