interface SummarySource {
  card_summary?: string | null;
  description?: string | null;
}

const stripMarkdown = (text: string): string =>
  text
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*(?:[-*+>]|\d+\.)\s+/gm, '')
    .replace(/[*_`#]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Plain text for cards and search results: the "Card summary" field, or the
 * first paragraph of the page text while a programme has no summary.
 */
export function programmeSummary({ card_summary, description }: SummarySource): string {
  if (card_summary?.trim()) return card_summary.trim();
  const firstParagraph = (description ?? '')
    .split(/\n\s*\n/)
    .find((block) => block.trim() && !block.trim().startsWith('#'));
  return stripMarkdown(firstParagraph ?? '');
}
