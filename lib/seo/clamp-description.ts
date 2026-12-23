/** One clean line for a meta description: no URLs, hashtags or line breaks, cut at a word. */
export function clampDescription(text: string, max = 155): string {
  const s = text
    .replace(/https?:\/\/\S+/g, '')
    .replace(/#[\p{L}\p{N}_]+/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (s.length <= max) return s;
  return `${s.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[\s,.;:–—-]+$/, '')}…`;
}
