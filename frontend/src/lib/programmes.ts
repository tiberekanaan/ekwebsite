import type { CollectionEntry } from 'astro:content';
import { isUpcoming } from './programme-status';

type Programme = CollectionEntry<'projects'>;

/** The parts of a programme that have their own page, such as its workshops, oldest entry first. */
export const componentsOf = (programme: Programme, all: Programme[]): Programme[] =>
  all
    .filter((p) => p.data.component_of?.documentId === programme.id)
    .sort((a, b) => (a.data.createdAt?.valueOf() ?? 0) - (b.data.createdAt?.valueOf() ?? 0));

/** Programmes in their own right: components are left out of lists and counts. */
export const mainProgrammes = (all: Programme[]): Programme[] =>
  all.filter((p) => !p.data.component_of);

/** Main programmes that have started, so they can be linked to and counted. */
export const publicProgrammes = (all: Programme[]): Programme[] =>
  mainProgrammes(all).filter((p) => !isUpcoming(p.data.project_status));

/**
 * Where a programme's links go. Upcoming programmes have no page, and a
 * completed programme with components is a panel on the Our Work page.
 */
export const programmeHref = (programme: Programme, all: Programme[]): string | undefined => {
  const { project_status, slug } = programme.data;
  if (isUpcoming(project_status)) return undefined;
  const isPanel = project_status === 'completed' && componentsOf(programme, all).length > 0;
  return isPanel ? `/our-programs#${slug}` : `/our-programs/${slug}`;
};
