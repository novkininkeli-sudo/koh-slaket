import { stripHash } from './format'

/**
 * Returns true if the URL targets an external origin or protocol (`http`, `https`, `mailto`, `tel`).
 */
export function isExternalUrl(url) {
  return typeof url === 'string' && /^(https?:\/\/|mailto:|tel:)/.test(url)
}

/**
 * Determines whether a microsite navigation item (or any nested child/sub-item) matches the current route path.
 */
export function isNavItemActive(item, basePath, currentPath) {
  const target = `${basePath}${item.path}`
  if (item.path === '') {
    return currentPath === basePath || currentPath === `${basePath}/`
  }
  if (currentPath === target) return true
  if (item.children?.length) {
    return item.children.some((child) => {
      const childPath = `${basePath}${stripHash(child.path)}`
      if (currentPath === childPath) return true
      return child.items?.some((sub) => currentPath === `${basePath}${stripHash(sub.path)}`)
    })
  }
  return false
}

/**
 * Finds the localized label object from a microsite's nav tree matching the active section key.
 */
export function findNavLabel(nav = [], currentSection = 'home', formPageKey = '') {
  for (const item of nav) {
    if (currentSection === 'home' && item.path === '') {
      return item.label
    }
    if (currentSection === 'form' && item.key === formPageKey) {
      return item.label
    }
    if (item.key === currentSection) {
      return item.label
    }
    const childMatch = item.children?.find((c) => c.key === currentSection)
    if (childMatch) {
      return childMatch.label
    }
    for (const child of item.children || []) {
      const subMatch = child.items?.find((sub) => sub.key === currentSection)
      if (subMatch) {
        return subMatch.label
      }
    }
  }
  return null
}
