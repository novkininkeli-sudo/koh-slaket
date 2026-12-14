/**
 * Formats a zero-based index into a fixed-width 1-based ordinal string (e.g. 0 -> '01').
 */
export function formatIndex(index, width = 2) {
  return String(index + 1).padStart(width, '0')
}

/**
 * Strips any `#hash` fragment from a route path for base path comparison.
 */
export function stripHash(path = '') {
  return String(path || '').split('#')[0]
}

/**
 * Splits a section's paragraphs (or fallback lead + items) across two columns,
 * choosing the break point that best balances total character length.
 */
export function balanceStoryColumns(section, translate) {
  if (!section) return { left: [], right: [] }

  const paragraphs =
    Array.isArray(section.story) && section.story.length
      ? section.story
      : [
          ...(section.lead ? [section.lead] : []),
          ...(section.items || []).map((item) => ({
            en: `${item.title.en} — ${item.description.en}`,
            km: `${item.title.km} — ${item.description.km}`,
          })),
        ]

  if (paragraphs.length <= 1) {
    return { left: paragraphs, right: [] }
  }

  const lengths = paragraphs.map((p) => translate(p).length)
  const totalLen = lengths.reduce((sum, len) => sum + len, 0)
  let bestSplit = Math.ceil(paragraphs.length / 2)
  let bestDiff = Infinity
  let running = 0

  for (let i = 1; i < paragraphs.length; i++) {
    running += lengths[i - 1]
    const diff = Math.abs(totalLen - 2 * running)
    if (diff < bestDiff) {
      bestDiff = diff
      bestSplit = i
    }
  }

  return {
    left: paragraphs.slice(0, bestSplit),
    right: paragraphs.slice(bestSplit),
  }
}
