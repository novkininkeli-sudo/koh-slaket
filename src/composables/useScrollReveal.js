import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

/**
 * Progressive scroll-reveal observer for `[data-reveal]` elements inside `rootRef`.
 * Adds `.reveal-ready` only when IntersectionObserver is available and reduced motion is off.
 * Optional `watchSource` re-binds targets when dynamic route/content changes.
 */
export function useScrollReveal(rootRef, options = {}) {
  const {
    watchSource = null,
    threshold = 0.14,
    rootMargin = '0px 0px -48px 0px',
    repeat = false,
  } = options

  const revealReady = ref(false)
  let observer = null

  function disconnect() {
    observer?.disconnect()
    observer = null
  }

  function bind() {
    disconnect()
    const rootEl = rootRef.value
    if (!rootEl || typeof window === 'undefined') return

    const targets = Array.from(rootEl.querySelectorAll('[data-reveal]'))
    if (!targets.length) return

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      revealReady.value = false
      targets.forEach((el) => el.classList.add('is-visible'))
      return
    }

    revealReady.value = true

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            if (!repeat && !el.hasAttribute('data-reveal-repeat')) {
              observer?.unobserve(el)
            }
          } else if (
            (repeat || el.hasAttribute('data-reveal-repeat')) &&
            (entry.boundingClientRect.top > window.innerHeight || entry.boundingClientRect.bottom < 0)
          ) {
            el.classList.remove('is-visible')
          }
        })
      },
      { threshold, rootMargin },
    )

    targets.forEach((el) => {
      el.classList.remove('is-visible')
      observer.observe(el)
    })
  }

  onMounted(() => {
    nextTick(bind)
  })

  if (watchSource) {
    watch(watchSource, () => {
      nextTick(bind)
    })
  }

  onBeforeUnmount(disconnect)

  return { revealReady, rebindReveal: bind }
}
