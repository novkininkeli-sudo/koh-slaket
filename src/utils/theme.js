/**
 * Converts a microsite theme configuration object into `--site-*` CSS custom properties.
 */
export function buildThemeVars(theme = {}) {
  return {
    '--site-primary': theme.primary,
    '--site-primary-deep': theme.primaryDeep,
    '--site-accent': theme.accent,
    '--site-accent-soft': theme.accentSoft,
    '--site-accent-on-dark': theme.accentOnDark,
    '--site-cta-bg': theme.ctaBg,
    '--site-cta-ink': theme.ctaInk,
    '--site-cta-on-dark-bg': theme.ctaOnDarkBg || theme.ctaBg,
    '--site-cta-on-dark-ink': theme.ctaOnDarkInk || theme.ctaInk,
    '--site-header-bg': theme.headerBg,
    '--site-header-text': theme.headerText,
    '--site-header-muted': theme.headerMuted,
    '--site-header-border': theme.headerBorder,
    '--site-page-bg': theme.pageBg,
    '--site-card-bg': theme.cardBg,
    '--site-alt-bg': theme.altBg,
    '--site-ink': theme.ink,
    '--site-ink-muted': theme.inkMuted,
    '--site-border': theme.border,
    '--site-eyebrow': theme.eyebrow,
  }
}

/**
 * Joins truthy title segments and safely updates `document.title`.
 */
export function setDocumentTitle(parts, separator = ' — ') {
  if (typeof document === 'undefined') return
  const text = (Array.isArray(parts) ? parts : [parts]).filter(Boolean).join(separator)
  if (text) {
    document.title = text
  }
}

/**
 * Checks whether the user prefers reduced motion via media query.
 */
export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}
