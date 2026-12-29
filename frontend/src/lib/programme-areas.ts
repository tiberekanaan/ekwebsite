import type { CollectionEntry } from 'astro:content';

/** Filter buttons on the Our Work page, in order. The keys are the area addresses the homepage links to. */
export const AREA_FILTERS = [
  { slug: 'empowering-leaders-and-communities', label: 'Leaders & Communities' },
  { slug: 'enabling-digital-participation', label: 'Digital Participation' },
  { slug: 'building-partnership-for-impact', label: 'Partnership for Impact' },
  { slug: 'creating-conditions-for-innovation', label: 'Conditions for Innovation' },
] as const;

/**
 * A programme's area of work. `strategy` is the source of truth; the older
 * `pillars` relation is the fallback for entries without one.
 */
export const areaOf = (
  programme: CollectionEntry<'projects'>,
  areas: CollectionEntry<'pillars'>[],
): { slug: string; title: string } | undefined => {
  const id = programme.data.strategy?.documentId ?? programme.data.pillars[0]?.documentId;
  return areas.find((area) => area.id === id)?.data;
};
