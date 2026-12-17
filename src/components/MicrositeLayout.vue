<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { BaseIcon, BaseLanguageSwitcher, BaseLink } from '@/components/base'
import { micrositeList } from '@/data/microsites'
import { useLanguage } from '@/composables/useLanguage'
import { buildThemeVars, formatIndex, isNavItemActive } from '@/utils'

const props = defineProps({
  site: {
    type: Object,
    required: true,
  },
})

const route = useRoute()
const { lang, t } = useLanguage()
const mobileOpen = ref(false)
const isScrolled = ref(false)

const navRef = ref(null)
const navLinkEls = ref([])
const activeIndicator = ref({ left: 0, width: 0, ready: false })
const hoverIndicator = ref({ left: 0, width: 0, visible: false })
const openDropdownKey = ref(null)
const activeDropdownChildKey = ref(null)
const expandedVenueKey = ref(null)
const expandedMobileKey = ref(null)

const siblingSites = computed(() => micrositeList.filter((s) => s.id !== props.site.id))

const themeVars = computed(() => buildThemeVars(props.site.theme))

function isNavActive(item) {
  return isNavItemActive(item, props.site.basePath, route.path)
}

function setNavLinkRef(el, idx) {
  if (el) {
    navLinkEls.value[idx] = el.$el || el
  }
}

function measureActiveNav() {
  const activeIdx = props.site.nav.findIndex((item) => isNavActive(item))
  const el = navLinkEls.value[activeIdx]
  if (!el) {
    activeIndicator.value = { ...activeIndicator.value, ready: false }
    return
  }
  activeIndicator.value = {
    left: el.offsetLeft,
    width: el.offsetWidth,
    ready: true,
  }
}

function handleNavHover(idx, item) {
  const el = navLinkEls.value[idx]
  if (el) {
    hoverIndicator.value = {
      left: el.offsetLeft,
      width: el.offsetWidth,
      visible: true,
    }
  }
  const nextKey = item?.children?.length ? item.key : null
  const isSwitchingDropdown = openDropdownKey.value !== nextKey
  if (isSwitchingDropdown) {
    expandedVenueKey.value = null
  }
  openDropdownKey.value = nextKey
  if (
    item?.dropdownLayout === 'two-col' &&
    item.children?.length &&
    (isSwitchingDropdown || !item.children.some((c) => c.key === activeDropdownChildKey.value))
  ) {
    activeDropdownChildKey.value = item.children[0].key
  }
}

function selectDropdownChild(key) {
  if (activeDropdownChildKey.value !== key) {
    activeDropdownChildKey.value = key
    expandedVenueKey.value = null
  }
}

function toggleVenueSub(key) {
  expandedVenueKey.value = expandedVenueKey.value === key ? null : key
}

function getActiveDropdownChild(item) {
  if (!item?.children?.length) return null
  return (
    item.children.find((c) => c.key === activeDropdownChildKey.value) || item.children[0]
  )
}

function handleNavLeave() {
  hoverIndicator.value = { ...hoverIndicator.value, visible: false }
  openDropdownKey.value = null
  activeDropdownChildKey.value = null
  expandedVenueKey.value = null
}

function closeMenus() {
  openDropdownKey.value = null
  activeDropdownChildKey.value = null
  expandedVenueKey.value = null
  mobileOpen.value = false
}

function toggleMobileGroup(key) {
  expandedMobileKey.value = expandedMobileKey.value === key ? null : key
  expandedVenueKey.value = null
}

function handleKeydown(e) {
  if (e.key === 'Escape') {
    closeMenus()
  }
}

function handleScroll() {
  isScrolled.value = window.scrollY > 24
}

watch(mobileOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (!open) {
    expandedMobileKey.value = null
    expandedVenueKey.value = null
  }
})

watch(
  () => [route.fullPath, lang.value, props.site.id],
  async () => {
    closeMenus()
    await nextTick()
    measureActiveNav()
  },
)

onMounted(async () => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', measureActiveNav, { passive: true })
  window.addEventListener('keydown', handleKeydown)
  await nextTick()
  measureActiveNav()
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => measureActiveNav())
  }
})

onUnmounted(() => {
  document.body.style.overflow = ''
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', measureActiveNav)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="microsite-shell" :class="{ 'is-dark-site': site.theme.isDark }" :style="themeVars">
    <!-- MOBILE FROSTED BACKDROP -->
    <transition name="backdrop-fade">
      <div
        v-if="mobileOpen"
        class="ms-mobile-backdrop"
        aria-hidden="true"
        @click="closeMenus"
      ></div>
    </transition>

    <!-- MODERN FLOATING GLASS PER-WEBSITE NAVBAR WITH FLUID SLIDING MOTION -->
    <header class="ms-header-wrap" :class="{ scrolled: isScrolled }">
      <div class="ms-navbar">
        <!-- LEFT: BRAND LOGO + MINIMAL MAIN-SITE SWITCHER -->
        <div class="ms-brand-area">
          <RouterLink :to="site.id === 'koh-slaket' ? '/' : site.basePath" class="ms-brand">
            <img
              v-if="site.logo"
              :src="site.logo"
              :alt="t(site.name)"
              class="ms-brand-logo"
              :class="`logo-${site.id}`"
            />
            <span v-else class="ms-brand-monogram" aria-hidden="true">KS</span>
            <span v-if="site.id !== 'davitra-media' && site.id !== 'kouprengpret'" class="ms-brand-copy">
              <strong>{{ t(site.name) }}</strong>
              <small>{{ t(site.subBrand) }}</small>
            </span>
          </RouterLink>

          <template v-if="site.id !== 'koh-slaket'">
            <span class="ms-brand-sep" aria-hidden="true"></span>

            <RouterLink
              to="/"
              class="hub-switcher"
              :title="t('nav.hubTitle')"
            >
              <BaseIcon name="hub-grid" class="hub-grid-icon" />
              <span>{{ t('nav.hub') }}</span>
            </RouterLink>
          </template>
        </div>

        <!-- CENTER: FLUID SLIDING-PILL + GLOW-BAR NAVIGATION -->
        <nav
          ref="navRef"
          class="ms-nav"
          :aria-label="`${t(site.name)} navigation`"
          @mouseleave="handleNavLeave"
        >
          <!-- Smooth magnetic hover ghost pill -->
          <span
            class="nav-hover-pill"
            :class="{ visible: hoverIndicator.visible }"
            :style="{
              transform: `translate3d(${hoverIndicator.left}px, 0, 0)`,
              width: `${hoverIndicator.width}px`,
            }"
            aria-hidden="true"
          ></span>

          <!-- Smooth spring active sliding pill -->
          <span
            class="nav-active-pill"
            :class="{ ready: activeIndicator.ready }"
            :style="{
              transform: `translate3d(${activeIndicator.left}px, 0, 0)`,
              width: `${activeIndicator.width}px`,
            }"
            aria-hidden="true"
          ></span>

          <!-- Smooth spring active bottom accent bar -->
          <span
            class="nav-active-bar"
            :class="{ ready: activeIndicator.ready }"
            :style="{
              transform: `translate3d(${activeIndicator.left + 12}px, 0, 0)`,
              width: `${Math.max(activeIndicator.width - 24, 0)}px`,
            }"
            aria-hidden="true"
          ></span>

          <div
            v-for="(item, idx) in site.nav"
            :key="item.key"
            :ref="(el) => setNavLinkRef(el, idx)"
            class="ms-nav-item"
            :class="{
              'has-dropdown': item.children?.length,
              open: openDropdownKey === item.key,
            }"
            @mouseenter="handleNavHover(idx, item)"
            @focusin="handleNavHover(idx, item)"
          >
            <RouterLink
              :to="`${site.basePath}${item.path}`"
              class="ms-nav-link"
              :class="{ active: isNavActive(item) }"
              :aria-haspopup="item.children?.length ? 'true' : undefined"
              :aria-expanded="item.children?.length ? String(openDropdownKey === item.key) : undefined"
              @click="closeMenus"
            >
              <span>{{ t(item.label) }}</span>
              <BaseIcon v-if="item.children?.length" name="chevron-down" class="ms-nav-chevron" />
            </RouterLink>

            <!-- MULTI-LEVEL DROPDOWN MENU -->
            <div
              v-if="item.children?.length"
              class="ms-dropdown-bridge"
              :class="{
                'align-left': item.dropdownAlign === 'left',
                'align-right': item.dropdownAlign === 'right',
              }"
            >
              <div class="ms-dropdown" :class="{ 'two-col': item.dropdownLayout === 'two-col' }">
                <div class="ms-dd-header">
                  <span class="ms-dd-eyebrow">{{ t(item.label) }}</span>
                  <RouterLink
                    :to="`${site.basePath}${item.path}`"
                    class="ms-dd-overview"
                    @click="closeMenus"
                  >
                    {{ t('nav.overview') }} <span aria-hidden="true">→</span>
                  </RouterLink>
                </div>

                <div v-if="item.dropdownLayout === 'two-col'" class="ms-dd-grid">
                  <!-- LEFT: ALL CHILD CATEGORIES IN ONE UNIFIED LIST -->
                  <div class="ms-dd-list-col">
                    <RouterLink
                      v-for="child in item.children"
                      :key="child.key"
                      :to="`${site.basePath}${child.path}`"
                      class="ms-dd-item-row"
                      :class="{ active: getActiveDropdownChild(item)?.key === child.key }"
                      @mouseenter="selectDropdownChild(child.key)"
                      @focus="selectDropdownChild(child.key)"
                      @click="closeMenus"
                    >
                      <span class="ms-dd-item-text">
                        <strong>{{ t(child.label) }}</strong>
                        <span v-if="child.desc" class="ms-dd-desc">{{ t(child.desc) }}</span>
                      </span>
                      <span class="ms-dd-arrow" aria-hidden="true">
                        {{ child.items?.length ? '›' : '→' }}
                      </span>
                    </RouterLink>
                  </div>

                  <!-- RIGHT: NESTED SUBMENU FOR THE ACTIVE CHILD -->
                  <div v-if="getActiveDropdownChild(item)" class="ms-dd-featured-col">
                    <div class="ms-dd-featured-card">
                      <template v-if="getActiveDropdownChild(item).items?.length">
                        <RouterLink
                          :to="`${site.basePath}${getActiveDropdownChild(item).path}`"
                          class="ms-dd-featured-head"
                          @click="closeMenus"
                        >
                          <span
                            v-if="getActiveDropdownChild(item).panelEyebrow"
                            class="ms-dd-group-sub"
                          >
                            {{ t(getActiveDropdownChild(item).panelEyebrow) }}
                          </span>
                          <span class="ms-dd-group-title">
                            {{
                              t(
                                getActiveDropdownChild(item).panelTitle ||
                                  getActiveDropdownChild(item).label,
                              )
                            }}
                          </span>
                        </RouterLink>

                        <ul class="ms-dd-venue-list">
                          <li
                            v-for="(sub, sIdx) in getActiveDropdownChild(item).items"
                            :key="sub.key"
                          >
                            <button
                              v-if="sub.subItems?.length"
                              type="button"
                              class="ms-dd-venue-link ms-dd-venue-toggle"
                              :class="{ expanded: expandedVenueKey === sub.key }"
                              :aria-expanded="expandedVenueKey === sub.key"
                              @click="toggleVenueSub(sub.key)"
                            >
                              <span class="ms-dd-index">{{ formatIndex(sIdx) }}</span>
                              <span class="ms-dd-venue-name">{{ t(sub.label) }}</span>
                              <span class="ms-dd-chevron" aria-hidden="true">›</span>
                            </button>
                            <RouterLink
                              v-else
                              :to="`${site.basePath}${sub.path}`"
                              class="ms-dd-venue-link"
                              @click="closeMenus"
                            >
                              <span class="ms-dd-index">{{ formatIndex(sIdx) }}</span>
                              <span class="ms-dd-venue-name">{{ t(sub.label) }}</span>
                              <span class="ms-dd-chevron" aria-hidden="true">›</span>
                            </RouterLink>

                            <div
                              v-if="sub.subItems?.length && expandedVenueKey === sub.key"
                              class="ms-dd-venue-sub"
                            >
                              <span v-if="sub.subGroupLabel" class="ms-dd-sub-label">
                                {{ t(sub.subGroupLabel) }}
                              </span>
                              <div class="ms-dd-sub-chips">
                                <RouterLink
                                  v-for="leaf in sub.subItems"
                                  :key="leaf.key"
                                  :to="`${site.basePath}${leaf.path}`"
                                  class="ms-dd-sub-chip"
                                  @click="closeMenus"
                                >
                                  <span class="ms-dd-sub-chip-label">{{ t(leaf.label) }}</span>
                                  <span class="ms-dd-sub-chip-arrow" aria-hidden="true">›</span>
                                </RouterLink>
                              </div>
                            </div>
                          </li>
                        </ul>
                      </template>

                      <div v-else class="ms-dd-preview-card">
                        <span class="ms-dd-group-sub">{{ t(item.label) }}</span>
                        <strong class="ms-dd-preview-title">
                          {{ t(getActiveDropdownChild(item).label) }}
                        </strong>
                        <p v-if="getActiveDropdownChild(item).desc" class="ms-dd-preview-desc">
                          {{ t(getActiveDropdownChild(item).desc) }}
                        </p>
                        <RouterLink
                          :to="`${site.basePath}${getActiveDropdownChild(item).path}`"
                          class="ms-dd-overview ms-dd-preview-cta"
                          @click="closeMenus"
                        >
                          {{ t('nav.overview') }} <span aria-hidden="true">→</span>
                        </RouterLink>
                      </div>
                    </div>
                  </div>
                </div>

                <div v-else class="ms-dd-stack">
                  <template v-for="child in item.children" :key="child.key">
                    <div v-if="child.items?.length" class="ms-dd-featured-card">
                      <ul class="ms-dd-venue-list">
                        <li v-for="(sub, sIdx) in child.items" :key="sub.key">
                          <RouterLink
                            :to="`${site.basePath}${sub.path}`"
                            class="ms-dd-venue-link"
                            @click="closeMenus"
                          >
                            <span class="ms-dd-index">{{ formatIndex(sIdx) }}</span>
                            <span class="ms-dd-venue-name">{{ t(sub.label) }}</span>
                            <span class="ms-dd-chevron" aria-hidden="true">›</span>
                          </RouterLink>
                        </li>
                      </ul>
                    </div>

                    <RouterLink
                      v-else
                      :to="`${site.basePath}${child.path}`"
                      class="ms-dd-item-row"
                      @click="closeMenus"
                    >
                      <span class="ms-dd-item-text">
                        <strong>{{ t(child.label) }}</strong>
                        <span v-if="child.desc" class="ms-dd-desc">{{ t(child.desc) }}</span>
                      </span>
                      <span class="ms-dd-arrow" aria-hidden="true">→</span>
                    </RouterLink>
                  </template>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <!-- RIGHT: SLEEK UTILITY CLUSTER -->
        <div class="ms-actions">
          <BaseLanguageSwitcher variant="navbar" />

          <RouterLink :to="site.ctaButton.to" class="ms-cta">
            <span>{{ t(site.ctaButton.label) }}</span>
            <BaseIcon name="arrow-right" class="ms-cta-arrow" />
          </RouterLink>

          <button
            type="button"
            class="ms-menu-toggle"
            :aria-expanded="mobileOpen"
            aria-label="Toggle menu"
            @click="mobileOpen = !mobileOpen"
          >
            <span class="ms-bar" :class="{ open: mobileOpen }"></span>
            <span class="ms-bar" :class="{ open: mobileOpen }"></span>
          </button>
        </div>
      </div>

      <!-- MOBILE LUXURY EDITORIAL DRAWER -->
      <transition name="drawer-fade">
        <div
          v-if="mobileOpen"
          class="ms-mobile-drawer"
          role="dialog"
          aria-modal="true"
          :aria-label="`${t(site.name)} navigation`"
        >
          <div class="ms-mobile-scroll">
            <div class="ms-mobile-links">
              <div
                v-for="(item, idx) in site.nav"
                :key="item.key"
                class="ms-mobile-group"
                :class="{ 'is-expanded': expandedMobileKey === item.key }"
                :style="{ '--stagger': `${idx * 42}ms` }"
              >
                <div class="ms-mobile-row">
                  <RouterLink
                    :to="`${site.basePath}${item.path}`"
                    class="ms-mobile-link"
                    :class="{ active: isNavActive(item) }"
                    @click="closeMenus"
                  >
                    <span class="ms-mobile-num">{{ formatIndex(idx) }}</span>
                    <span class="ms-mobile-label">{{ t(item.label) }}</span>
                    <span v-if="isNavActive(item)" class="ms-mobile-active-dot" aria-hidden="true"></span>
                  </RouterLink>
                  <button
                    v-if="item.children?.length"
                    type="button"
                    class="ms-mobile-expand"
                    :class="{ 'is-open': expandedMobileKey === item.key }"
                    :aria-expanded="expandedMobileKey === item.key"
                    :aria-label="t(item.label)"
                    @click="toggleMobileGroup(item.key)"
                  >
                    <BaseIcon
                      name="chevron-down"
                      class="ms-nav-chevron"
                      :class="{ rotated: expandedMobileKey === item.key }"
                    />
                  </button>
                </div>

                <div
                  v-if="item.children?.length"
                  class="ms-mobile-accordion"
                  :class="{ expanded: expandedMobileKey === item.key }"
                  :aria-hidden="expandedMobileKey !== item.key"
                >
                  <div class="ms-mobile-accordion-inner">
                    <div class="ms-mobile-sub-panel">
                      <template v-for="child in item.children" :key="child.key">
                        <div v-if="child.items?.length" class="ms-mobile-sub-group">
                          <RouterLink
                            :to="`${site.basePath}${child.path}`"
                            class="ms-mobile-sub-head"
                            :tabindex="expandedMobileKey === item.key ? 0 : -1"
                            @click="closeMenus"
                          >
                            <span>
                              {{ child.groupTitle ? `${t(child.groupTitle)} · ` : '' }}{{ t(child.label) }}
                            </span>
                            <BaseIcon name="arrow-right" class="ms-mobile-sub-head-arrow" />
                          </RouterLink>
                          <div class="ms-mobile-sub-list">
                            <template v-for="(sub, sIdx) in child.items" :key="sub.key">
                              <button
                                v-if="sub.subItems?.length"
                                type="button"
                                class="ms-mobile-sub-item ms-mobile-sub-toggle"
                                :class="{ expanded: expandedVenueKey === sub.key }"
                                :aria-expanded="expandedVenueKey === sub.key"
                                :tabindex="expandedMobileKey === item.key ? 0 : -1"
                                @click="toggleVenueSub(sub.key)"
                              >
                                <span class="ms-mobile-sub-num">{{ formatIndex(sIdx) }}</span>
                                <span class="ms-mobile-sub-text">{{ t(sub.label) }}</span>
                                <BaseIcon
                                  name="chevron-right"
                                  class="ms-mobile-sub-arrow"
                                  :class="{ rotated: expandedVenueKey === sub.key }"
                                />
                              </button>
                              <RouterLink
                                v-else
                                :to="`${site.basePath}${sub.path}`"
                                class="ms-mobile-sub-item"
                                :tabindex="expandedMobileKey === item.key ? 0 : -1"
                                @click="closeMenus"
                              >
                                <span class="ms-mobile-sub-num">{{ formatIndex(sIdx) }}</span>
                                <span class="ms-mobile-sub-text">{{ t(sub.label) }}</span>
                                <BaseIcon name="chevron-right" class="ms-mobile-sub-arrow" />
                              </RouterLink>
                              <div
                                v-if="sub.subItems?.length && expandedVenueKey === sub.key"
                                class="ms-mobile-leaf-row"
                              >
                                <span v-if="sub.subGroupLabel" class="ms-mobile-leaf-label">
                                  {{ t(sub.subGroupLabel) }}
                                </span>
                                <RouterLink
                                  v-for="leaf in sub.subItems"
                                  :key="leaf.key"
                                  :to="`${site.basePath}${leaf.path}`"
                                  class="ms-mobile-leaf-chip"
                                  :tabindex="expandedMobileKey === item.key ? 0 : -1"
                                  @click="closeMenus"
                                >
                                  <span>{{ t(leaf.label) }}</span>
                                  <span class="ms-mobile-leaf-arrow" aria-hidden="true">›</span>
                                </RouterLink>
                              </div>
                            </template>
                          </div>
                        </div>
                        <div v-else class="ms-mobile-standalone-wrap">
                          <RouterLink
                            :to="`${site.basePath}${child.path}`"
                            class="ms-mobile-sub-item standalone"
                            :tabindex="expandedMobileKey === item.key ? 0 : -1"
                            @click="closeMenus"
                          >
                            <span class="ms-mobile-sub-text">{{ t(child.label) }}</span>
                            <BaseIcon name="chevron-right" class="ms-mobile-sub-arrow" />
                          </RouterLink>
                          <div v-if="child.subItems?.length" class="ms-mobile-leaf-row">
                            <RouterLink
                              v-for="sub in child.subItems"
                              :key="sub.key"
                              :to="`${site.basePath}${sub.path}`"
                              class="ms-mobile-leaf-chip"
                              :tabindex="expandedMobileKey === item.key ? 0 : -1"
                              @click="closeMenus"
                            >
                              {{ sub.code ? `${sub.code} ` : '' }}{{ t(sub.label) }}
                            </RouterLink>
                          </div>
                        </div>
                      </template>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="ms-mobile-footer">
            <RouterLink :to="site.ctaButton.to" class="ms-cta ms-mobile-cta" @click="closeMenus">
              <span>{{ t(site.ctaButton.label) }}</span>
              <BaseIcon name="arrow-right" class="ms-cta-arrow" />
            </RouterLink>
            <RouterLink
              v-if="site.id !== 'koh-slaket'"
              to="/"
              class="ms-mobile-hub"
              @click="closeMenus"
            >
              <BaseIcon name="hub-grid" class="hub-grid-icon" />
              <span>{{ t('nav.backAllSites') }}</span>
            </RouterLink>
          </div>
        </div>
      </transition>
    </header>

    <!-- DEDICATED WEBSITE PAGE CONTENT -->
    <main class="ms-main">
      <slot />
    </main>

    <!-- DEDICATED PER-WEBSITE FOOTER -->
    <footer class="ms-footer">
      <div class="container ms-footer-grid">
        <div class="ms-footer-brand">
          <div class="ms-footer-logo-wrap" :class="{ 'light-badge': site.logo && site.logoSurface === 'light' }">
            <img v-if="site.logo" :src="site.logo" :alt="t(site.name)" class="ms-footer-logo" />
            <strong v-else class="ms-footer-wordmark">{{ t(site.name) }}</strong>
          </div>
          <p class="ms-footer-tagline">{{ t(site.tagline) }}</p>
          <p class="ms-footer-domain">{{ site.domain }}</p>
        </div>

        <div class="ms-footer-col">
          <h4>{{ t(site.name) }}</h4>
          <ul>
            <li v-for="item in site.nav" :key="item.key">
              <RouterLink :to="`${site.basePath}${item.path}`">{{ t(item.label) }}</RouterLink>
            </li>
          </ul>
        </div>

        <div class="ms-footer-col">
          <h4>{{ t('footer.otherSites') }}</h4>
          <ul>
            <li v-for="other in siblingSites" :key="other.id">
              <BaseLink
                :to="other.id === 'koh-slaket' ? '/' : other.basePath"
                :href="other.externalUrl"
              >
                {{ t(other.name) }} {{ other.externalUrl ? '↗' : '→' }}
              </BaseLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="ms-footer-bottom">
        <div class="container ms-footer-bottom-inner">
          <span>© {{ new Date().getFullYear() }} {{ t(site.name) }}</span>
          <span>{{ t('footer.partOfGroup') }}</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.microsite-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--site-page-bg);
  color: var(--site-ink);
}

/* ==========================================================================
   MODERN FLOATING GLASS NAVBAR WITH FLUID SLIDING MOTION
   ========================================================================== */
.ms-header-wrap {
  position: fixed;
  top: 14px;
  left: 0;
  right: 0;
  z-index: 60;
  padding: 0 20px;
  pointer-events: none;
  transition: top 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.ms-header-wrap.scrolled {
  top: 10px;
}

.ms-navbar {
  pointer-events: auto;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  height: 62px;
  padding: 0 12px 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-radius: 16px;
  background-color: var(--site-header-bg);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  color: var(--site-header-text);
  border: 1px solid var(--site-header-border);
  box-shadow:
    0 12px 34px rgba(0, 0, 0, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.18);
  transition: box-shadow 0.3s ease, border-color 0.3s ease;
}

.ms-header-wrap.scrolled .ms-navbar {
  box-shadow:
    0 16px 42px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.ms-brand-area {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.ms-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  transition: opacity 0.2s ease;
}

.ms-brand:hover {
  opacity: 0.88;
}

.ms-brand-logo {
  height: 36px;
  width: auto;
  max-width: 136px;
  object-fit: contain;
}

.ms-brand-logo.logo-davitra-media {
  height: 28px;
}

.ms-brand-logo.logo-kouprengpret {
  height: 34px;
}

.ms-brand-monogram {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, #f2cc78 0%, #c88d2c 100%);
  color: #260b14;
  font-family: var(--font-display-en);
  font-weight: 700;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ms-brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.ms-brand-copy strong {
  font-size: 0.96rem;
  font-weight: 800;
  letter-spacing: -0.015em;
  color: var(--site-header-text);
  white-space: nowrap;
}

.ms-brand-copy small {
  font-size: 0.69rem;
  font-weight: 600;
  color: var(--site-header-muted);
  white-space: nowrap;
}

.ms-brand-sep {
  width: 1px;
  height: 20px;
  background-color: var(--site-header-border);
  flex-shrink: 0;
}

.hub-switcher {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 7px;
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--site-header-muted);
  white-space: nowrap;
  transition: color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
}

.hub-switcher:hover {
  color: var(--site-header-text);
  background-color: color-mix(in oklab, var(--site-header-text) 9%, transparent);
  transform: translateY(-1px);
}

.hub-grid-icon {
  width: 13px;
  height: 13px;
  opacity: 0.85;
}

/* CENTER NAVIGATION — SPRING-SLIDING MAGNETIC PILL & ACCENT BAR */
.ms-nav {
  position: relative;
  display: flex;
  align-items: center;
  gap: 2px;
  height: 100%;
}

.nav-hover-pill {
  position: absolute;
  top: 50%;
  left: 0;
  height: 36px;
  margin-top: -18px;
  border-radius: 10px;
  background-color: color-mix(in oklab, var(--site-header-text) 7%, transparent);
  opacity: 0;
  pointer-events: none;
  z-index: 0;
  transition:
    transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.2s ease;
  will-change: transform, width;
}

.nav-hover-pill.visible {
  opacity: 1;
}

.nav-active-pill {
  position: absolute;
  top: 50%;
  left: 0;
  height: 36px;
  margin-top: -18px;
  border-radius: 10px;
  background-color: color-mix(in oklab, var(--site-cta-bg) 12%, transparent);
  opacity: 0;
  pointer-events: none;
  z-index: 1;
  transition:
    transform 0.44s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.44s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.22s ease;
  will-change: transform, width;
}

.nav-active-pill.ready {
  opacity: 1;
}

.nav-active-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 2.5px;
  border-radius: 3px 3px 0 0;
  background-color: var(--site-cta-bg);
  box-shadow: 0 -2px 10px color-mix(in oklab, var(--site-cta-bg) 45%, transparent);
  opacity: 0;
  pointer-events: none;
  z-index: 2;
  transition:
    transform 0.44s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.44s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.22s ease;
  will-change: transform, width;
}

.nav-active-bar.ready {
  opacity: 1;
}

.ms-nav-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 100%;
}

.ms-nav-link {
  position: relative;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 36px;
  padding: 0 9px;
  border-radius: 10px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: -0.005em;
  color: var(--site-header-muted);
  white-space: nowrap;
  transition: color 0.22s ease, transform 0.16s ease;
}

html[lang='km'] .ms-nav-link {
  font-size: 0.78rem;
  padding: 0 8px;
}

.ms-nav-chevron {
  width: 11px;
  height: 11px;
  opacity: 0.72;
  transition: transform 0.22s ease, opacity 0.2s ease;
}

.ms-nav-item.open .ms-nav-chevron,
.ms-nav-chevron.rotated {
  transform: rotate(180deg);
  opacity: 1;
}

.ms-nav-link:hover {
  color: var(--site-header-text);
}

.ms-nav-link:active {
  transform: scale(0.96);
}

.ms-nav-link.active {
  color: var(--site-header-text);
  font-weight: 700;
}

/* MULTI-LEVEL DESKTOP DROPDOWN */
.ms-dropdown-bridge {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(6px);
  padding-top: 12px;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  z-index: 40;
  transition:
    opacity 0.2s ease,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    visibility 0.2s ease;
}

.ms-dropdown-bridge.align-left {
  left: 0;
  transform: translateX(0) translateY(6px);
}

.ms-dropdown-bridge.align-right {
  left: auto;
  right: 0;
  transform: translateX(0) translateY(6px);
}

.ms-nav-item.open .ms-dropdown-bridge {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateX(-50%) translateY(0);
}

.ms-nav-item.open .ms-dropdown-bridge.align-left,
.ms-nav-item.open .ms-dropdown-bridge.align-right {
  transform: translateX(0) translateY(0);
}

.ms-dropdown {
  min-width: 360px;
  max-width: calc(100vw - 32px);
  padding: 18px;
  border-radius: 18px;
  background-color: #ffffff;
  color: #272024;
  border: none;
  box-shadow:
    0 24px 60px rgba(39, 32, 36, 0.16),
    0 4px 16px rgba(39, 32, 36, 0.06);
  display: block;
}

.ms-dropdown.two-col {
  width: 660px;
  max-width: calc(100vw - 40px);
}

.ms-dd-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  margin-bottom: 14px;
  border-bottom: 1px solid rgba(72, 29, 41, 0.08);
}

.ms-dd-eyebrow {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.11em;
  line-height: 1.35;
  text-transform: uppercase;
  color: #a67c35;
  min-width: 0;
}

.ms-dd-col-label {
  display: block;
  padding: 4px 10px 6px;
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: #a67c35;
}

html[lang='km'] .ms-dd-eyebrow,
html[lang='km'] .ms-dd-col-label {
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.8rem;
}

.ms-dd-overview {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
  white-space: nowrap;
  font-size: 0.74rem;
  font-weight: 700;
  line-height: 1.2;
  color: var(--site-primary);
  padding: 5px 11px;
  border-radius: 999px;
  background-color: #f7f2e8;
  transition: background-color 0.18s ease, color 0.18s ease, transform 0.18s ease;
}

.ms-dd-overview:hover {
  background-color: #481d29;
  color: #ffffff;
  transform: translateX(1px);
}

.ms-dd-grid {
  display: grid;
  grid-template-columns: 1.08fr 0.96fr;
  gap: 16px;
  align-items: stretch;
}

.ms-dd-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ms-dd-featured-card {
  background-color: #f7f2e8;
  border-radius: 14px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
}

.ms-dd-featured-head {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 2px 10px 10px;
  border-bottom: 1px solid rgba(72, 29, 41, 0.1);
}

.ms-dd-group-title {
  font-size: 0.78rem;
  font-weight: 800;
  color: #481d29;
  line-height: 1.3;
}

.ms-dd-group-sub {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #a67c35;
  line-height: 1.3;
}

.ms-dd-featured-head:hover .ms-dd-group-title {
  color: #a67c35;
}

.ms-dd-venue-sub {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  margin: 6px 4px 6px 26px;
  padding: 2px 0 4px 12px;
  border-left: 1.5px solid rgba(166, 124, 53, 0.35);
  animation: ddSubFadeIn 0.16s ease;
}

@keyframes ddSubFadeIn {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.ms-dd-sub-label {
  font-size: 0.67rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #a67c35;
  padding: 0 2px;
}

html[lang='km'] .ms-dd-sub-label {
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.74rem;
}

.ms-dd-sub-chips {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
}

.ms-dd-sub-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 7px 11px;
  border-radius: 8px;
  background-color: rgba(255, 255, 255, 0.85);
  color: #481d29;
  border: 1px solid rgba(166, 124, 53, 0.28);
  transition:
    background-color 0.16s ease,
    color 0.16s ease,
    border-color 0.16s ease,
    transform 0.16s ease,
    box-shadow 0.16s ease;
}

.ms-dd-sub-chip-arrow {
  font-size: 0.95rem;
  line-height: 1;
  color: #a67c35;
  transition: color 0.16s ease, transform 0.16s ease;
}

.ms-dd-sub-chip:hover {
  background-color: #481d29;
  color: #ffffff;
  border-color: #481d29;
  transform: translateX(2px);
  box-shadow: 0 4px 10px rgba(72, 29, 41, 0.14);
}

.ms-dd-sub-chip:hover .ms-dd-sub-chip-arrow {
  color: #e2be76;
  transform: translateX(2px);
}

.ms-dd-item-block {
  display: flex;
  flex-direction: column;
}

.ms-dd-inline-subs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 2px 11px 8px;
}

.ms-dd-inline-sub {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.74rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: #f7f2e8;
  color: #481d29;
  border: 1px solid rgba(166, 124, 53, 0.35);
  transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}

.ms-dd-inline-sub:hover {
  background-color: #481d29;
  color: #ffffff;
  border-color: #481d29;
}

.ms-dd-sub-code {
  font-size: 0.68rem;
  font-weight: 800;
  color: #a67c35;
}

.ms-dd-inline-sub:hover .ms-dd-sub-code {
  color: #e2be76;
}

.ms-mobile-leaf-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 4px 4px 8px 26px;
  padding: 2px 0 2px 12px;
  border-left: 1.5px solid rgba(166, 124, 53, 0.35);
}

.ms-mobile-leaf-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #a67c35;
  padding: 0 2px;
}

html[lang='km'] .ms-mobile-leaf-label {
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.74rem;
}

.ms-mobile-leaf-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 8px 12px;
  border-radius: 9px;
  background-color: #ffffff;
  color: #481d29;
  border: 1px solid rgba(166, 124, 53, 0.3);
  transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}

.ms-mobile-leaf-arrow {
  font-size: 0.95rem;
  line-height: 1;
  color: #a67c35;
}

.ms-mobile-leaf-chip:active {
  background-color: #481d29;
  color: #ffffff;
  border-color: #481d29;
}

.ms-mobile-leaf-chip:active .ms-mobile-leaf-arrow {
  color: #e2be76;
}

.ms-dd-venue-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ms-dd-venue-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 10px;
  border-radius: 9px;
  color: #272024;
  transition: background-color 0.16s ease, box-shadow 0.16s ease, color 0.16s ease, transform 0.16s ease;
}

.ms-dd-venue-toggle {
  width: 100%;
  background: transparent;
  border: none;
  text-align: left;
  font: inherit;
  cursor: pointer;
}

.ms-dd-venue-link:hover,
.ms-dd-venue-link.expanded {
  background-color: #ffffff;
  color: #481d29;
  box-shadow: 0 4px 12px rgba(72, 29, 41, 0.08);
  transform: translateX(2px);
}

.ms-dd-venue-link.expanded {
  transform: none;
}

.ms-dd-index {
  font-size: 0.69rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: #a67c35;
  flex-shrink: 0;
}

.ms-dd-venue-name {
  font-size: 0.84rem;
  font-weight: 600;
  flex: 1;
  line-height: 1.3;
}

.ms-dd-chevron {
  font-size: 1rem;
  line-height: 1;
  color: #a67c35;
  opacity: 0;
  transform: translateX(-3px);
  transition: opacity 0.16s ease, transform 0.16s ease;
}

.ms-dd-venue-toggle .ms-dd-chevron {
  opacity: 0.75;
  transform: translateX(0);
}

.ms-dd-venue-link:hover .ms-dd-chevron {
  opacity: 1;
  transform: translateX(0);
}

.ms-dd-venue-toggle.expanded .ms-dd-chevron {
  opacity: 1;
  transform: rotate(90deg);
}

.ms-dd-list-col {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ms-dd-item-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 11px;
  border-radius: 11px;
  transition: background-color 0.16s ease, transform 0.16s ease;
}

.ms-dd-item-row:hover,
.ms-dd-item-row.active {
  background-color: #f7f2e8;
  transform: translateX(2px);
}

.ms-dd-item-row.active strong {
  color: #481d29;
}

.ms-dd-preview-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 10px;
  padding: 16px 10px;
  height: 100%;
}

.ms-dd-preview-title {
  font-family: var(--font-display-en);
  font-size: 1.25rem;
  color: #481d29;
  line-height: 1.25;
}

.ms-dd-preview-desc {
  font-size: 0.84rem;
  color: #5a5256;
  line-height: 1.55;
}

.ms-dd-preview-cta {
  margin-top: 6px;
  background-color: #ffffff;
  border: 1px solid rgba(166, 124, 53, 0.4);
}

.ms-dd-item-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.ms-dd-item-text strong {
  font-size: 0.87rem;
  font-weight: 700;
  color: #272024;
  line-height: 1.25;
  transition: color 0.16s ease;
}

.ms-dd-item-row:hover .ms-dd-item-text strong {
  color: #481d29;
}

.ms-dd-desc {
  display: block;
  font-size: 0.74rem;
  font-weight: 400;
  color: #6b5e64;
  line-height: 1.35;
}

.ms-dd-arrow {
  font-size: 0.85rem;
  color: #a67c35;
  opacity: 0.45;
  flex-shrink: 0;
  transition: opacity 0.16s ease, transform 0.16s ease, color 0.16s ease;
}

.ms-dd-item-row:hover .ms-dd-arrow {
  opacity: 1;
  color: #481d29;
  transform: translateX(3px);
}

/* RIGHT ACTIONS — SLEEK SEGMENTED LANG + CRISP ROUNDED-RECT CTA */
.ms-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.ms-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 8px 14px;
  border-radius: 10px;
  background-color: var(--site-cta-bg);
  color: var(--site-cta-ink);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: -0.005em;
  white-space: nowrap;
  box-shadow:
    0 4px 14px rgba(0, 0, 0, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.22);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, filter 0.2s ease;
}

.ms-cta:hover {
  transform: translateY(-1.5px);
  filter: brightness(1.06);
  box-shadow:
    0 8px 20px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
}

.ms-cta:active {
  transform: scale(0.97);
}

.ms-cta-arrow {
  width: 14px;
  height: 14px;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.ms-cta:hover .ms-cta-arrow {
  transform: translateX(3px);
}

.ms-menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 36px;
  height: 36px;
  padding: 0 8px;
  border-radius: 10px;
  border: none;
  background: color-mix(in oklab, var(--site-header-text) 7%, transparent);
  color: var(--site-header-text);
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.ms-menu-toggle:hover {
  background: color-mix(in oklab, var(--site-header-text) 12%, transparent);
}

.ms-menu-toggle:active {
  transform: scale(0.94);
}

.ms-menu-toggle:focus:not(:focus-visible) {
  outline: none;
}

.ms-menu-toggle:focus-visible {
  outline: 2px solid var(--site-accent-soft);
  outline-offset: 2px;
}

.ms-bar {
  display: block;
  height: 1.75px;
  width: 100%;
  background-color: currentColor;
  border-radius: 2px;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.ms-bar.open:first-child {
  transform: translateY(3.4px) rotate(45deg);
}

.ms-bar.open:last-child {
  transform: translateY(-3.4px) rotate(-45deg);
}

.ms-mobile-backdrop {
  position: fixed;
  inset: 0;
  z-index: 55;
  background: rgba(20, 8, 12, 0.44);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.backdrop-fade-enter-active,
.backdrop-fade-leave-active {
  transition: opacity 0.3s ease;
}

.backdrop-fade-enter-from,
.backdrop-fade-leave-to {
  opacity: 0;
}

.ms-mobile-drawer {
  pointer-events: auto;
  position: relative;
  max-width: 1360px;
  margin: 10px auto 0;
  border-radius: 22px;
  overflow: hidden;
  background-color: var(--site-card-bg, #ffffff);
  color: var(--site-ink, #272024);
  border: none;
  box-shadow:
    0 28px 64px rgba(20, 8, 12, 0.28),
    0 6px 18px rgba(20, 8, 12, 0.1);
}

.ms-mobile-drawer::before {
  content: '';
  display: block;
  height: 2.5px;
  background: linear-gradient(
    90deg,
    var(--site-primary, #481d29) 0%,
    var(--site-accent-soft, #a67c35) 50%,
    var(--site-primary, #481d29) 100%
  );
  opacity: 0.9;
}

.ms-mobile-scroll {
  max-height: calc(100dvh - 205px);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 8px 16px 10px;
}

.ms-mobile-links {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.ms-mobile-group {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid color-mix(in oklab, var(--site-primary, #481d29) 8%, transparent);
  animation: mobileRowIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) var(--stagger, 0ms) both;
}

.ms-mobile-group:last-child {
  border-bottom: none;
}

@keyframes mobileRowIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.ms-mobile-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 4px 0;
}

.ms-mobile-link {
  flex: 1;
  min-height: 48px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 6px;
  border-radius: 12px;
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--site-ink, #272024);
  transition: color 0.2s ease, transform 0.2s ease;
}

.ms-mobile-link:active {
  transform: scale(0.985);
}

.ms-mobile-link.active {
  color: var(--site-primary, #481d29);
  font-weight: 700;
}

.ms-mobile-num {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--site-accent-soft, #a67c35);
  font-variant-numeric: tabular-nums;
  min-width: 20px;
}

.ms-mobile-label {
  flex: 1;
  line-height: 1.3;
}

.ms-mobile-active-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--site-accent-soft, #a67c35);
  flex-shrink: 0;
}

.ms-mobile-expand {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: color-mix(in oklab, var(--site-ink, #272024) 55%, transparent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background-color 0.24s ease, color 0.24s ease, transform 0.2s ease;
}

.ms-mobile-expand:hover,
.ms-mobile-expand.is-open {
  background-color: var(--site-alt-bg, #f7f2e8);
  color: var(--site-primary, #481d29);
}

.ms-mobile-expand:active {
  transform: scale(0.92);
}

.ms-mobile-expand .ms-nav-chevron {
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

.ms-mobile-expand:focus:not(:focus-visible),
.ms-mobile-link:focus:not(:focus-visible),
.ms-mobile-sub-item:focus:not(:focus-visible),
.ms-mobile-sub-head:focus:not(:focus-visible) {
  outline: none;
}

.ms-mobile-expand:focus-visible,
.ms-mobile-link:focus-visible,
.ms-mobile-sub-item:focus-visible,
.ms-mobile-sub-head:focus-visible {
  outline: 2px solid var(--site-accent-soft, #a67c35);
  outline-offset: 2px;
}

.ms-mobile-accordion {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 0.36s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.26s ease;
}

.ms-mobile-accordion.expanded {
  grid-template-rows: 1fr;
  opacity: 1;
}

.ms-mobile-accordion-inner {
  overflow: hidden;
}

.ms-mobile-sub-panel {
  background-color: var(--site-alt-bg, #f7f2e8);
  border-radius: 14px;
  padding: 10px;
  margin: 2px 0 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transform: translateY(-6px);
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

.ms-mobile-accordion.expanded .ms-mobile-sub-panel {
  transform: translateY(0);
}

.ms-mobile-sub-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 6px;
  margin-bottom: 4px;
  border-bottom: 1px solid color-mix(in oklab, var(--site-primary, #481d29) 8%, transparent);
}

.ms-mobile-sub-group:last-child {
  padding-bottom: 0;
  margin-bottom: 0;
  border-bottom: none;
}

.ms-mobile-sub-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 10px;
  border-radius: 9px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--site-accent-soft, #a67c35);
  transition: color 0.2s ease, background-color 0.2s ease;
}

.ms-mobile-sub-head:hover {
  color: var(--site-primary, #481d29);
  background-color: rgba(255, 255, 255, 0.65);
}

.ms-mobile-sub-head-arrow {
  width: 13px;
  height: 13px;
}

.ms-mobile-sub-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ms-mobile-sub-item {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 8px 10px;
  border-radius: 10px;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--site-ink, #272024);
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.2s ease;
}

.ms-mobile-sub-toggle {
  width: 100%;
  border: none;
  background: transparent;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
}

.ms-mobile-sub-item:hover,
.ms-mobile-sub-item:active,
.ms-mobile-sub-toggle.expanded {
  background-color: #ffffff;
  color: var(--site-primary, #481d29);
  transform: translateX(3px);
  box-shadow: 0 3px 10px rgba(20, 8, 12, 0.06);
}

.ms-mobile-sub-toggle.expanded {
  transform: none;
}

.ms-mobile-sub-num {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--site-accent-soft, #a67c35);
  font-variant-numeric: tabular-nums;
  min-width: 18px;
}

.ms-mobile-sub-text {
  flex: 1;
  line-height: 1.3;
}

.ms-mobile-sub-arrow {
  width: 14px;
  height: 14px;
  color: color-mix(in oklab, var(--site-ink, #272024) 36%, transparent);
  flex-shrink: 0;
  transition: transform 0.22s ease, color 0.2s ease;
}

.ms-mobile-sub-item:hover .ms-mobile-sub-arrow {
  transform: translateX(2px);
  color: var(--site-primary, #481d29);
}

.ms-mobile-sub-arrow.rotated {
  transform: rotate(90deg);
  color: var(--site-primary, #481d29);
}

.ms-mobile-sub-item:hover .ms-mobile-sub-arrow.rotated {
  transform: rotate(90deg);
}

.ms-mobile-footer {
  background-color: var(--site-alt-bg, #f7f2e8);
  padding: 14px 16px calc(14px + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  animation: mobileRowIn 0.44s cubic-bezier(0.22, 1, 0.36, 1) 180ms both;
}

.ms-mobile-cta {
  margin-top: 0;
  width: 100%;
  justify-content: center;
  padding: 12px 18px;
  border-radius: 12px;
  font-size: 0.9rem;
}

.ms-mobile-hub {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--site-ink-muted, #6b5e63);
  transition: color 0.2s ease, background-color 0.2s ease;
}

.ms-mobile-hub:hover {
  color: var(--site-primary, #481d29);
  background-color: rgba(255, 255, 255, 0.7);
}

.drawer-fade-enter-active {
  transition:
    opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
}

.drawer-fade-leave-active {
  transition:
    opacity 0.22s cubic-bezier(0.4, 0, 1, 1),
    transform 0.22s cubic-bezier(0.4, 0, 1, 1);
}

.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
  transform: translateY(-12px) scale(0.975);
}

.ms-main {
  flex: 1;
}

/* ==========================================================================
   DEDICATED PER-SITE FOOTER
   ========================================================================== */
.ms-footer {
  background-color: var(--site-primary-deep);
  color: #ffffff;
  padding-top: 56px;
}

.ms-footer-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.9fr 1.1fr;
  gap: 40px;
  padding-bottom: 44px;
}

.ms-footer-logo-wrap {
  display: inline-flex;
  align-items: center;
  margin-bottom: 14px;
}

.ms-footer-logo-wrap.light-badge {
  background-color: #ffffff;
  padding: 8px 14px;
  border-radius: 10px;
}

.ms-footer-logo {
  max-height: 46px;
  max-width: 170px;
  width: auto;
  object-fit: contain;
}

.ms-footer-wordmark {
  font-family: var(--font-display-en);
  font-size: 1.8rem;
  color: var(--site-accent-on-dark);
}

.ms-footer-tagline {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 6px;
}

.ms-footer-domain {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--site-accent-on-dark);
}

.ms-footer-col h4 {
  font-family: var(--font-body-en);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--site-accent-on-dark);
  margin-bottom: 14px;
}

html[lang='km'] .ms-footer-col h4 {
  font-family: var(--font-body-km);
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.9rem;
}

.ms-footer-col ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.ms-footer-col a {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.9);
  transition: color 0.2s ease;
}

.ms-footer-col a:hover {
  color: var(--site-accent-on-dark);
}

.footer-hub-link {
  color: var(--site-accent-on-dark) !important;
  font-weight: 700;
}

.ms-footer-bottom {
  background-color: rgba(0, 0, 0, 0.26);
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  padding: 16px 0;
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.84);
}

.ms-footer-bottom-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

@media (max-width: 1480px) {
  .ms-brand-copy small {
    display: none;
  }
}

@media (max-width: 1280px) {
  .hub-switcher span {
    display: none;
  }

  .ms-nav-link {
    padding: 0 7px;
    font-size: 0.78rem;
  }

  .ms-cta {
    padding: 8px 12px;
    font-size: 0.78rem;
  }
}

@media (max-width: 1180px) {
  .ms-nav,
  .ms-cta:not(.ms-mobile-cta) {
    display: none;
  }

  .ms-menu-toggle {
    display: flex;
  }
}

@media (max-width: 960px) {
  .ms-footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }

  .ms-footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 820px) {
  .ms-header-wrap {
    padding: 0 12px;
    top: 10px;
  }

  .ms-brand-sep,
  .hub-switcher span,
  .ms-brand-copy small {
    display: none;
  }
}

@media (max-width: 640px) {
  .ms-navbar {
    height: 56px;
    padding: 0 10px 0 12px;
    gap: 8px;
    border-radius: 14px;
  }

  .ms-brand-logo {
    height: 30px;
    max-width: 108px;
  }

  .ms-brand-monogram {
    width: 30px;
    height: 30px;
    font-size: 0.82rem;
  }

  .ms-brand-copy strong {
    font-size: 0.88rem;
  }

  .ms-actions {
    gap: 6px;
  }

  .ms-footer {
    padding-top: 44px;
  }

  .ms-footer-grid {
    grid-template-columns: 1fr;
    gap: 26px;
  }

  .ms-footer-bottom-inner {
    justify-content: center;
    text-align: center;
  }
}

@media (max-width: 400px) {
  .hub-switcher {
    display: none;
  }
}
</style>
