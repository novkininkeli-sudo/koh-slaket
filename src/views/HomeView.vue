<script setup>
import { ref, watchEffect, onMounted, onUnmounted } from 'vue'
import { BaseLanguageSwitcher, BaseLink } from '@/components/base'
import { brand, mainPortalSite, childPortalSites } from '@/data/kohSlaket'
import { useLanguage } from '@/composables/useLanguage'
import { setDocumentTitle } from '@/utils/theme'

const { lang, t } = useLanguage()

const heroRef = ref(null)
const hoveredSiteId = ref(null)
const manuallyPaused = ref(false)

let rafId = null
let lastFrameTime = 0
let orbitDeg = 0
const ORBIT_DEG_PER_SEC = 360 / 40

function stepOrbit(now) {
  if (lastFrameTime) {
    const dt = Math.min((now - lastFrameTime) / 1000, 0.1)
    if (!manuallyPaused.value && hoveredSiteId.value === null) {
      orbitDeg = (orbitDeg + ORBIT_DEG_PER_SEC * dt) % 360
      if (heroRef.value) {
        heroRef.value.style.setProperty('--orbit-deg', `${orbitDeg.toFixed(3)}deg`)
      }
    }
  }
  lastFrameTime = now
  rafId = window.requestAnimationFrame(stepOrbit)
}

onMounted(() => {
  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    lastFrameTime = 0
    rafId = window.requestAnimationFrame(stepOrbit)
  }
})

onUnmounted(() => {
  if (rafId !== null && typeof window !== 'undefined') {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
})

const orbitAngles = {
  'top-left': '-135deg',
  'top-right': '-45deg',
  'bottom-right': '45deg',
  'bottom-left': '135deg',
}

// Curated celestial sparkles & micro-stars balanced across left & right flanks
const sparkleStars = [
  // Left flank sparkles
  { x: 6, y: 16, size: 15, delay: 0, duration: 4.8 },
  { x: 14, y: 31, size: 11, delay: 1.4, duration: 5.6 },
  { x: 9, y: 54, size: 17, delay: 2.2, duration: 6.2 },
  { x: 20, y: 74, size: 13, delay: 0.7, duration: 5.1 },
  { x: 7, y: 84, size: 12, delay: 3.1, duration: 6.5 },
  { x: 24, y: 19, size: 10, delay: 1.9, duration: 4.6 },
  { x: 17, y: 44, size: 9, delay: 2.8, duration: 5.4 },
  // Right flank sparkles
  { x: 93, y: 18, size: 16, delay: 0.6, duration: 5.2 },
  { x: 84, y: 29, size: 12, delay: 2.1, duration: 6.0 },
  { x: 91, y: 49, size: 18, delay: 1.1, duration: 5.8 },
  { x: 79, y: 69, size: 13, delay: 3.4, duration: 4.9 },
  { x: 90, y: 79, size: 11, delay: 0.3, duration: 6.4 },
  { x: 76, y: 15, size: 10, delay: 2.6, duration: 5.3 },
  { x: 86, y: 60, size: 9, delay: 1.7, duration: 4.7 },
]

const starDots = [
  // Left side micro-stars
  { x: 4, y: 26, size: 3, delay: 0.2, duration: 3.8 },
  { x: 11, y: 11, size: 2.5, delay: 1.5, duration: 4.4 },
  { x: 19, y: 24, size: 2, delay: 2.4, duration: 3.6 },
  { x: 5, y: 42, size: 3.5, delay: 0.9, duration: 5.2 },
  { x: 15, y: 63, size: 2.5, delay: 1.8, duration: 4.1 },
  { x: 11, y: 73, size: 3, delay: 2.9, duration: 4.9 },
  { x: 23, y: 88, size: 2.5, delay: 0.5, duration: 4.3 },
  { x: 3, y: 66, size: 2, delay: 3.3, duration: 5.0 },
  { x: 26, y: 38, size: 2.5, delay: 1.2, duration: 4.6 },
  { x: 13, y: 90, size: 3, delay: 2.1, duration: 5.5 },
  // Right side micro-stars
  { x: 96, y: 28, size: 3, delay: 0.8, duration: 4.2 },
  { x: 88, y: 12, size: 2.5, delay: 2.0, duration: 4.8 },
  { x: 80, y: 22, size: 2, delay: 1.1, duration: 3.7 },
  { x: 95, y: 62, size: 3.5, delay: 2.7, duration: 5.1 },
  { x: 83, y: 44, size: 2.5, delay: 0.4, duration: 4.5 },
  { x: 87, y: 88, size: 3, delay: 1.9, duration: 4.9 },
  { x: 75, y: 84, size: 2.5, delay: 3.1, duration: 4.0 },
  { x: 94, y: 38, size: 2, delay: 1.6, duration: 5.3 },
  { x: 73, y: 34, size: 2.5, delay: 2.5, duration: 4.4 },
  { x: 97, y: 73, size: 2.5, delay: 0.7, duration: 4.7 },
]

// Soft rising golden dust / firefly motes on the sides
const floatingMotes = [
  { x: 8, y: 78, size: 5, delay: 0, duration: 11 },
  { x: 16, y: 88, size: 4, delay: 3.2, duration: 13 },
  { x: 22, y: 62, size: 6, delay: 5.5, duration: 14 },
  { x: 12, y: 48, size: 4, delay: 1.8, duration: 12 },
  { x: 92, y: 74, size: 5, delay: 1.2, duration: 12 },
  { x: 84, y: 86, size: 4, delay: 4.4, duration: 14 },
  { x: 78, y: 58, size: 6, delay: 2.6, duration: 13 },
  { x: 88, y: 42, size: 4, delay: 6.1, duration: 11 },
]

watchEffect(() => {
  setDocumentTitle(
    lang.value === 'km'
      ? [brand.wordmarkKm, brand.tagline.km]
      : [`${brand.wordmark} Group`, brand.tagline.en],
  )
})
</script>

<template>
  <section
    ref="heroRef"
    class="orbit-hero"
    :class="{ 'orbit-paused': manuallyPaused || hoveredSiteId !== null }"
    aria-label="Koh Slakèt Portal Hub"
  >
    <!-- AMBIENT FULL-BLEED KOH SLAKÈT GRADIENT BACKDROP -->
    <div class="hero-backdrop" aria-hidden="true">
      <div class="hero-backdrop-scrim"></div>
      <div class="hero-sunbeams"></div>
      <div class="hero-silk-pattern"></div>
      <div class="hero-ambient-glow"></div>
      <div class="side-glow side-glow-left"></div>
      <div class="side-glow side-glow-right"></div>

      <!-- SUBTLE SIDE CELESTIAL ARCS (Official Antique Gold #A67C35 & Warm Ivory #F7F2E8) -->
      <svg class="side-arcs" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
        <circle cx="-120" cy="450" r="390" stroke="rgba(166,124,53,0.34)" stroke-width="1.2" stroke-dasharray="6 10" />
        <circle cx="-120" cy="450" r="290" stroke="rgba(247,242,232,0.14)" stroke-width="1" />
        <circle cx="1560" cy="450" r="390" stroke="rgba(166,124,53,0.34)" stroke-width="1.2" stroke-dasharray="6 10" />
        <circle cx="1560" cy="450" r="290" stroke="rgba(247,242,232,0.14)" stroke-width="1" />
      </svg>

      <!-- AMBIENT TWINKLING STARS & FLOATING GOLDEN MOTES -->
      <div class="celestial-field">
        <span
          v-for="(star, idx) in sparkleStars"
          :key="`sparkle-${idx}`"
          class="sparkle-star"
          :style="{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </span>

        <span
          v-for="(dot, idx) in starDots"
          :key="`dot-${idx}`"
          class="star-dot"
          :style="{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            animationDelay: `${dot.delay}s`,
            animationDuration: `${dot.duration}s`,
          }"
        ></span>

        <span
          v-for="(mote, idx) in floatingMotes"
          :key="`mote-${idx}`"
          class="floating-mote"
          :style="{
            left: `${mote.x}%`,
            top: `${mote.y}%`,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            animationDelay: `${mote.delay}s`,
            animationDuration: `${mote.duration}s`,
          }"
        ></span>

        <!-- Gentle occasional shooting stars on the left & right flanks -->
        <span class="shooting-star shooting-left"></span>
        <span class="shooting-star shooting-right"></span>
      </div>
    </div>

    <div class="orbit-stage">
      <!-- DEAD-CENTER LUMINOUS GOLDEN ORBIT RINGS -->
      <div class="ring-anchor ring-outer-anchor" aria-hidden="true">
        <div class="orbit-ring ring-outer"></div>
      </div>
      <div class="ring-anchor ring-mid-anchor" aria-hidden="true">
        <div class="orbit-ring ring-mid"></div>
      </div>
      <div class="ring-anchor ring-inner-anchor" aria-hidden="true">
        <div class="orbit-ring ring-inner"></div>
      </div>

      <!-- ROTATING GOLDEN SPOKES (Behind center orb & logo cards) -->
      <div class="orbit-rotor orbit-spokes-rotor" aria-hidden="true">
        <svg class="spokes-svg" viewBox="-320 -320 640 640" fill="none">
          <circle cx="0" cy="0" r="290" class="track-circle" />
          <line
            x1="0"
            y1="0"
            x2="-205"
            y2="-205"
            class="spoke-line"
            :class="{ active: hoveredSiteId === 'education' }"
          />
          <line
            x1="0"
            y1="0"
            x2="205"
            y2="-205"
            class="spoke-line"
            :class="{ active: hoveredSiteId === 'studios' }"
          />
          <line
            x1="0"
            y1="0"
            x2="205"
            y2="205"
            class="spoke-line"
            :class="{ active: hoveredSiteId === 'harmony' }"
          />
          <line
            x1="0"
            y1="0"
            x2="-205"
            y2="205"
            class="spoke-line"
            :class="{ active: hoveredSiteId === 'media' }"
          />

          <circle
            cx="-112"
            cy="-112"
            r="6"
            class="spoke-dot"
            :class="{ active: hoveredSiteId === 'education' }"
          />
          <circle
            cx="112"
            cy="-112"
            r="6"
            class="spoke-dot"
            :class="{ active: hoveredSiteId === 'studios' }"
          />
          <circle
            cx="112"
            cy="112"
            r="6"
            class="spoke-dot"
            :class="{ active: hoveredSiteId === 'harmony' }"
          />
          <circle
            cx="-112"
            cy="112"
            r="6"
            class="spoke-dot"
            :class="{ active: hoveredSiteId === 'media' }"
          />
        </svg>
      </div>

      <!-- BIG CENTRAL ORB: KOH SLAKÈT MAIN WEBSITE -->
      <div class="hub-orb-corona" aria-hidden="true"></div>
      <BaseLink
        :to="mainPortalSite.to"
        :href="mainPortalSite.externalUrl"
        class="hub-orb"
        :class="{ active: hoveredSiteId === mainPortalSite.id }"
        :aria-label="`${t(mainPortalSite.fullName)} — ${t(mainPortalSite.cta)}`"
        @mouseenter="hoveredSiteId = mainPortalSite.id"
        @mouseleave="hoveredSiteId = null"
        @focus="hoveredSiteId = mainPortalSite.id"
        @blur="hoveredSiteId = null"
      >
        <img
          :src="mainPortalSite.image"
          :alt="t(mainPortalSite.fullName)"
          class="hub-orb-photo"
          fetchpriority="high"
        />
        <div class="hub-orb-overlay" aria-hidden="true"></div>
        <div class="hub-orb-ring-outer" aria-hidden="true"></div>
        <div class="hub-orb-ring-inner" aria-hidden="true"></div>
        <span class="hub-orb-sweep" aria-hidden="true"></span>

        <div class="hub-center-content">
          <span class="hub-main-tag">{{ t(mainPortalSite.badge) }}</span>
          <h1 class="hub-main-title">
            {{ lang === 'km' ? brand.wordmarkKm : brand.wordmark }}
          </h1>
          <span class="hub-main-sub">
            {{ lang === 'km' ? brand.tagline.km : brand.tagline.en }}
          </span>
          <span class="hub-main-cta">
            {{ t(mainPortalSite.cta) }} →
          </span>
        </div>
      </BaseLink>

      <!-- 4 SLEEK LOGO-ONLY CARDS ORBITING KOH SLAKÈT -->
      <div class="orbit-rotor orbit-cards-rotor">
        <div
          v-for="(site, idx) in childPortalSites"
          :key="site.id"
          class="orbit-arm"
          :style="{
            '--angle': orbitAngles[site.position],
            '--sweep-delay': `${idx * 1.35}s`,
          }"
        >
          <div class="orbit-counter">
            <BaseLink
              :to="site.to"
              :href="site.externalUrl"
              class="logo-card-link"
              :class="{ active: hoveredSiteId === site.id }"
              :aria-label="`${t(site.name)} — ${t(site.cta)}`"
              @mouseenter="hoveredSiteId = site.id"
              @mouseleave="hoveredSiteId = null"
              @focus="hoveredSiteId = site.id"
              @blur="hoveredSiteId = null"
            >
              <span class="logo-card-glow" aria-hidden="true"></span>
              <div
                class="logo-card"
                :class="[`surface-${site.logoSurface}`, `logo-${site.id}`]"
              >
                <img
                  :src="site.logo"
                  :alt="t(site.name)"
                  class="card-logo-img"
                />
                <span class="logo-lightsweep" aria-hidden="true"></span>
                <span class="logo-rim-glint" aria-hidden="true"></span>
              </div>

              <!-- Subtle dark-gold tooltip on hover/focus only -->
              <span class="logo-hover-pill" aria-hidden="true">
                {{ t(site.name) }} →
              </span>
            </BaseLink>
          </div>
        </div>
      </div>
    </div>

    <!-- DISCREET FLOATING CONTROLS -->
    <div class="orbit-controls">
      <button
        type="button"
        class="orbit-toggle-btn"
        :aria-pressed="manuallyPaused"
        @click="manuallyPaused = !manuallyPaused"
      >
        <span aria-hidden="true">{{ manuallyPaused ? '▶' : '❚❚' }}</span>
        <span>{{ manuallyPaused ? t('controls.play') : t('controls.pause') }}</span>
      </button>

      <BaseLanguageSwitcher variant="floating" />
    </div>
  </section>
</template>

<style scoped>
/* ==========================================================================
   LUXURY FULL-SCREEN ORBITAL HERO BANNER (PURE LOGO CARDS AROUND KOH SLAKÈT)
   ========================================================================== */
.orbit-hero {
  --orbit-r: clamp(256px, 34.5dvh, 322px);
  --orb-size: clamp(262px, 33dvh, 326px);
  --card-w: clamp(206px, 26dvh, 248px);
  --card-h: clamp(118px, 14.8dvh, 142px);
  --orbit-duration: 52s;

  position: relative;
  isolation: isolate;
  width: 100%;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: linear-gradient(
    135deg var(--in-oklab),
    #272024 0%,
    #481d29 36%,
    #5d2837 52%,
    #481d29 72%,
    #272024 100%
  );
  overflow: hidden;
}

/* OFFICIAL KOH SLAKÈT 4-COLOR GRADIENT: DEEP BURGUNDY (#481D29), ANTIQUE GOLD (#A67C35), WARM IVORY (#F7F2E8), CHARCOAL (#272024) */
.hero-backdrop {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.hero-backdrop-scrim {
  position: absolute;
  inset: 0;
  background:
    /* Soft Warm Ivory & Antique Gold central sanctuary glow behind the orb */
    radial-gradient(
      circle at 50% 48% var(--in-oklab),
      rgba(247, 242, 232, 0.14) 0%,
      rgba(166, 124, 53, 0.34) 26%,
      rgba(72, 29, 41, 0.18) 54%,
      transparent 74%
    ),
    /* Diagonal Antique Gold silk glow top-left */
    radial-gradient(
      ellipse 64% 56% at 14% 16% var(--in-oklab),
      rgba(166, 124, 53, 0.3) 0%,
      rgba(72, 29, 41, 0.14) 48%,
      transparent 70%
    ),
    /* Warm Antique Gold counterbalance bottom-right */
    radial-gradient(
      ellipse 60% 52% at 86% 84% var(--in-oklab),
      rgba(166, 124, 53, 0.26) 0%,
      rgba(72, 29, 41, 0.12) 46%,
      transparent 68%
    ),
    /* Deep Burgundy -> Charcoal luxury outer depth vignette */
    radial-gradient(
      ellipse 92% 88% at 50% 50% var(--in-oklab),
      transparent 38%,
      rgba(72, 29, 41, 0.56) 72%,
      rgba(39, 32, 36, 0.88) 100%
    );
}

.hero-sunbeams {
  position: absolute;
  top: calc(50% - 70vmax);
  left: calc(50% - 70vmax);
  width: 140vmax;
  height: 140vmax;
  border-radius: 50%;
  background: repeating-conic-gradient(
    from 0deg,
    transparent 0deg 14deg,
    rgba(247, 242, 232, 0.12) 17deg 21deg,
    rgba(166, 124, 53, 0.18) 23deg 26deg,
    transparent 29deg 42deg
  );
  -webkit-mask-image: radial-gradient(circle, rgba(0, 0, 0, 0.85) 12%, rgba(0, 0, 0, 0.25) 45%, transparent 68%);
  mask-image: radial-gradient(circle, rgba(0, 0, 0, 0.85) 12%, rgba(0, 0, 0, 0.25) 45%, transparent 68%);
  mix-blend-mode: screen;
  opacity: 0.55;
  transform: rotate(calc(0.35 * var(--orbit-deg, 0deg)));
  will-change: transform;
}

.hero-silk-pattern {
  position: absolute;
  inset: 0;
  background-image:
    repeating-linear-gradient(45deg, rgba(166, 124, 53, 0.08) 0 1px, transparent 1px 28px),
    repeating-linear-gradient(-45deg, rgba(166, 124, 53, 0.08) 0 1px, transparent 1px 28px);
  -webkit-mask-image: radial-gradient(circle at 50% 50%, transparent 32%, black 85%);
  mask-image: radial-gradient(circle at 50% 50%, transparent 32%, black 85%);
}

.hero-ambient-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(86vw, 760px);
  height: min(86vw, 760px);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(
    circle var(--in-oklab),
    rgba(247, 242, 232, 0.14) 0%,
    rgba(166, 124, 53, 0.28) 40%,
    rgba(72, 29, 41, 0.1) 64%,
    transparent 76%
  );
}

/* AMBIENT SIDE GLOWS & CELESTIAL ARCS */
.side-glow {
  position: absolute;
  width: 460px;
  height: 460px;
  border-radius: 50%;
  filter: blur(52px);
  opacity: 0.72;
  animation: sideBreathe 13s ease-in-out infinite;
}

.side-glow-left {
  left: -120px;
  top: 18%;
  background: radial-gradient(
    circle,
    rgba(166, 124, 53, 0.34) 0%,
    rgba(72, 29, 41, 0.24) 50%,
    transparent 74%
  );
}

.side-glow-right {
  right: -120px;
  bottom: 12%;
  animation-delay: -6.5s;
  background: radial-gradient(
    circle,
    rgba(166, 124, 53, 0.34) 0%,
    rgba(72, 29, 41, 0.24) 50%,
    transparent 74%
  );
}

.side-arcs {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.92;
}

/* CELESTIAL STARFIELD & FLOATING ANTIQUE-GOLD MOTES */
.celestial-field {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.sparkle-star {
  position: absolute;
  color: #f7f2e8;
  opacity: 0.34;
  filter: drop-shadow(0 0 8px rgba(166, 124, 53, 0.85));
  animation: starTwinkle 5.5s ease-in-out infinite;
  will-change: transform, opacity;
}

.sparkle-star:nth-child(even) {
  color: #d8b268;
  filter: drop-shadow(0 0 8px rgba(247, 242, 232, 0.45));
}

.sparkle-star svg {
  width: 100%;
  height: 100%;
  display: block;
}

.star-dot {
  position: absolute;
  border-radius: 50%;
  background-color: #f7f2e8;
  box-shadow: 0 0 10px rgba(166, 124, 53, 0.8);
  opacity: 0.28;
  animation: dotPulse 4.5s ease-in-out infinite;
  will-change: opacity, transform;
}

.star-dot:nth-child(odd) {
  background-color: #d4ac5e;
  box-shadow: 0 0 8px rgba(247, 242, 232, 0.5);
}

.floating-mote {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(247, 242, 232, 0.85) 0%, rgba(166, 124, 53, 0.4) 45%, rgba(166, 124, 53, 0) 72%);
  opacity: 0;
  animation: moteRise 12s ease-in-out infinite;
  will-change: transform, opacity;
}

.floating-mote:nth-child(even) {
  background: radial-gradient(circle, rgba(212, 172, 94, 0.85) 0%, rgba(212, 172, 94, 0) 72%);
}

.shooting-star {
  position: absolute;
  width: 130px;
  height: 1.5px;
  background: linear-gradient(90deg, rgba(247, 242, 232, 0) 0%, rgba(166, 124, 53, 0.65) 55%, rgba(247, 242, 232, 0.95) 100%);
  border-radius: 999px;
  opacity: 0;
  filter: drop-shadow(0 0 4px rgba(166, 124, 53, 0.55));
}

.shooting-left {
  top: 16%;
  left: 4%;
  transform: rotate(24deg);
  animation: shootLeft 13s ease-out infinite;
  animation-delay: 2s;
}

.shooting-right {
  top: 22%;
  right: 5%;
  transform: rotate(154deg);
  animation: shootRight 16s ease-out infinite;
  animation-delay: 7.5s;
}

.orbit-stage {
  position: relative;
  z-index: 2;
  width: min(100%, 960px);
  height: calc(var(--orbit-r) * 2 + var(--card-h) + 36px);
  max-height: calc(100dvh - 40px);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* DEAD-CENTER LUMINOUS GOLDEN ORBIT RINGS */
.ring-anchor {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.ring-outer-anchor {
  width: calc(var(--orbit-r) * 2 + var(--card-h) + 54px);
  height: calc(var(--orbit-r) * 2 + var(--card-h) + 54px);
}

.ring-mid-anchor {
  width: calc(var(--orbit-r) * 2);
  height: calc(var(--orbit-r) * 2);
}

.ring-inner-anchor {
  width: calc(var(--orb-size) + 46px);
  height: calc(var(--orb-size) + 46px);
}

.orbit-ring {
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

.ring-outer {
  border: 1px dashed rgba(166, 124, 53, 0.42);
  transform: rotate(calc(-0.45 * var(--orbit-deg, 0deg)));
  will-change: transform;
}

.ring-mid {
  border: 1.5px solid rgba(166, 124, 53, 0.56);
  box-shadow:
    0 0 42px rgba(166, 124, 53, 0.16),
    inset 0 0 60px rgba(247, 242, 232, 0.05);
}

.ring-inner {
  border: 1px dashed rgba(247, 242, 232, 0.34);
  transform: rotate(calc(0.65 * var(--orbit-deg, 0deg)));
  will-change: transform;
}

/* SHARED ROTORS */
.orbit-rotor {
  position: absolute;
  inset: 0;
  transform: rotate(var(--orbit-deg, 0deg));
  will-change: transform;
}

.orbit-spokes-rotor {
  z-index: 1;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.spokes-svg {
  width: calc(var(--orbit-r) * 2.2069);
  height: calc(var(--orbit-r) * 2.2069);
  overflow: visible;
}

.track-circle {
  stroke: rgba(166, 124, 53, 0.3);
  stroke-width: 1.25;
  stroke-dasharray: 5 10;
}

.spoke-line {
  stroke: rgba(166, 124, 53, 0.65);
  stroke-width: 2;
  stroke-dasharray: 7 7;
  transition: stroke 0.25s ease, stroke-width 0.25s ease, filter 0.25s ease;
}

.spoke-line.active {
  stroke: #f7f2e8;
  stroke-width: 3;
  stroke-dasharray: none;
  filter: drop-shadow(0 0 8px rgba(166, 124, 53, 0.9));
}

.spoke-dot {
  fill: #a67c35;
  stroke: #f7f2e8;
  stroke-width: 2;
  transition: fill 0.2s ease, transform 0.2s ease;
}

.spoke-dot.active {
  fill: #f7f2e8;
  stroke: #a67c35;
}

/* BIG CENTRAL ORB: KOH SLAKÈT (Official Deep Burgundy #481D29 + Antique Gold #A67C35 + Warm Ivory #F7F2E8) */
.hub-orb-corona {
  position: absolute;
  z-index: 2;
  width: calc(var(--orb-size) + 64px);
  height: calc(var(--orb-size) + 64px);
  border-radius: 50%;
  background: radial-gradient(
    circle var(--in-oklab),
    rgba(166, 124, 53, 0.58) 34%,
    rgba(247, 242, 232, 0.2) 58%,
    transparent 74%
  );
  filter: blur(12px);
  pointer-events: none;
  animation: coronaPulse 5.5s ease-in-out infinite;
  will-change: transform, opacity;
}

.hub-orb {
  position: relative;
  isolation: isolate;
  z-index: 3;
  width: var(--orb-size);
  height: var(--orb-size);
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 35% 28% var(--in-oklab), #622839 0%, #481d29 58%, #272024 100%);
  box-shadow:
    0 28px 64px rgba(18, 8, 12, 0.62),
    0 0 54px rgba(166, 124, 53, 0.4),
    0 0 0 9px rgba(166, 124, 53, 0.22),
    inset 0 0 0 2.5px #d4ac5e;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}

.hub-orb:hover,
.hub-orb.active {
  transform: scale(1.04);
  box-shadow:
    0 32px 72px rgba(18, 8, 12, 0.7),
    0 0 68px rgba(212, 172, 94, 0.54),
    0 0 0 13px rgba(166, 124, 53, 0.3),
    inset 0 0 0 2.5px #f7f2e8;
}

.hub-orb-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.38;
  transition: transform 0.6s ease, opacity 0.35s ease;
}

.hub-orb:hover .hub-orb-photo {
  transform: scale(1.07);
  opacity: 0.48;
}

.hub-orb-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 50% 42%,
    rgba(72, 29, 41, 0.56) 0%,
    rgba(72, 29, 41, 0.82) 70%,
    rgba(52, 19, 29, 0.94) 100%
  );
}

.hub-orb-ring-outer {
  position: absolute;
  inset: 11px;
  border-radius: 50%;
  border: 1.25px solid rgba(242, 204, 120, 0.6);
  pointer-events: none;
}

.hub-orb-ring-inner {
  position: absolute;
  inset: 17px;
  border-radius: 50%;
  border: 1px solid rgba(242, 204, 120, 0.3);
  pointer-events: none;
}

.hub-orb-sweep {
  position: absolute;
  top: -20%;
  bottom: -20%;
  left: -40%;
  width: 24%;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.14) 30%,
    rgba(255, 255, 255, 0.45) 50%,
    rgba(255, 255, 255, 0.14) 70%,
    rgba(255, 255, 255, 0) 100%
  );
  transform: translateX(-80%) skewX(-22deg);
  animation: orbLightSweep 6.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite;
  will-change: transform, opacity;
}

.hub-center-content {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 6px;
  min-height: 162px;
  padding: 0 28px;
}

.hub-main-tag {
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--brand-gold-light);
}

html[lang='km'] .hub-main-tag {
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.78rem;
}

.hub-main-title {
  font-family: var(--font-display-en);
  font-size: clamp(1.85rem, 3.3dvh, 2.35rem);
  font-weight: 700;
  color: #f7f2e8;
  line-height: 1.08;
  text-shadow: 0 4px 18px rgba(39, 32, 36, 0.45);
}

html[lang='km'] .hub-main-title {
  font-family: var(--font-display-km);
  font-size: clamp(1.55rem, 2.9dvh, 1.95rem);
  font-weight: 400;
  line-height: 1.4;
}

.hub-main-sub {
  font-size: 0.88rem;
  font-weight: 500;
  color: rgba(247, 242, 232, 0.92);
  letter-spacing: 0.04em;
}

.hub-main-cta {
  position: relative;
  overflow: hidden;
  margin-top: 8px;
  padding: 8px 18px;
  border-radius: var(--radius-pill);
  background: linear-gradient(135deg, #dfc07c 0%, #c89f4e 100%);
  color: #272024;
  font-size: 0.8rem;
  font-weight: 800;
  box-shadow: 0 8px 22px rgba(39, 32, 36, 0.32);
  white-space: nowrap;
}

.hub-main-cta::after {
  content: '';
  position: absolute;
  top: -30%;
  bottom: -30%;
  left: -35%;
  width: 24%;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.72) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  transform: translateX(-80%) skewX(-24deg);
  animation: ctaLightSweep 4.8s ease-in-out infinite;
  pointer-events: none;
}

/* 4 SLEEK LANDSCAPE LOGO-ONLY CARDS */
.orbit-cards-rotor {
  z-index: 4;
  pointer-events: none;
}

.orbit-arm {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  transform: rotate(var(--angle)) translateX(var(--orbit-r)) rotate(calc(-1 * var(--angle)));
}

.orbit-counter {
  transform: rotate(calc(-1 * var(--orbit-deg, 0deg)));
  will-change: transform;
}

.logo-card-link {
  position: absolute;
  top: 0;
  left: 0;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: auto;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.logo-card-link:hover,
.logo-card-link.active {
  transform: translate(-50%, -50%) scale(1.09);
  z-index: 12;
}

.logo-card-glow {
  position: absolute;
  inset: -12px;
  border-radius: 30px;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(
    ellipse at 50% 50%,
    rgba(212, 172, 94, 0.62) 0%,
    rgba(166, 124, 53, 0.3) 48%,
    transparent 74%
  );
  filter: blur(14px);
  opacity: 0.68;
  animation: logoHaloPulse 5.8s ease-in-out infinite;
  animation-delay: var(--sweep-delay, 0s);
  transition: opacity 0.3s ease, transform 0.3s ease;
  will-change: transform, opacity;
}

.logo-card-link:hover .logo-card-glow,
.logo-card-link.active .logo-card-glow {
  opacity: 1;
  transform: scale(1.12);
}

.logo-card {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  width: var(--card-w);
  height: var(--card-h);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 22px;
  background: linear-gradient(155deg var(--in-oklab), #ffffff 0%, #fbf7ee 58%, #f7f2e8 100%);
  border: 1.5px solid rgba(166, 124, 53, 0.72);
  box-shadow:
    0 20px 46px rgba(18, 8, 12, 0.48),
    0 4px 14px rgba(39, 32, 36, 0.32),
    0 0 30px rgba(166, 124, 53, 0.36),
    inset 0 1px 0 rgba(255, 255, 255, 0.96);
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

/* Per-logo framing for crisp visual weight parity */
.logo-card.logo-studios {
  padding: 10px 18px;
}

.logo-card.logo-education {
  padding: 10px 18px;
}

.logo-card.logo-media {
  padding: 18px 24px;
}

.logo-card.logo-harmony {
  padding: 6px 14px;
}

.logo-card.logo-harmony .card-logo-img {
  mix-blend-mode: multiply;
  filter: contrast(1.03);
}

.logo-card-link:hover .logo-card,
.logo-card-link.active .logo-card {
  border-color: #c99b44;
  box-shadow:
    0 24px 52px rgba(72, 29, 41, 0.22),
    0 0 38px rgba(242, 204, 120, 0.55),
    0 0 0 4px rgba(226, 190, 118, 0.26);
}

.card-logo-img {
  position: relative;
  z-index: 1;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 0 10px rgba(226, 190, 118, 0.3)) drop-shadow(0 3px 6px rgba(72, 29, 41, 0.09));
  transition: filter 0.3s ease, transform 0.3s ease;
}

.logo-card-link:hover .logo-card:not(.logo-harmony) .card-logo-img,
.logo-card-link.active .logo-card:not(.logo-harmony) .card-logo-img {
  filter: brightness(1.04) drop-shadow(0 0 14px rgba(242, 204, 120, 0.52)) drop-shadow(0 4px 8px rgba(72, 29, 41, 0.12));
}

.logo-lightsweep {
  position: absolute;
  top: -30%;
  bottom: -30%;
  left: -45%;
  width: 26%;
  z-index: 3;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.25) 30%,
    rgba(255, 255, 255, 0.88) 50%,
    rgba(255, 255, 255, 0.25) 70%,
    rgba(255, 255, 255, 0) 100%
  );
  transform: translateX(-80%) skewX(-24deg);
  animation: logoLightSweep 5.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite;
  animation-delay: var(--sweep-delay, 0s);
  will-change: transform, opacity;
}

.logo-rim-glint {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  z-index: 2;
  pointer-events: none;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.85),
    inset 0 0 12px rgba(255, 255, 255, 0.35);
  opacity: 0.45;
  animation: rimGlintPulse 5.8s ease-in-out infinite;
  animation-delay: var(--sweep-delay, 0s);
  transition: opacity 0.25s ease;
}

.logo-card-link:hover .logo-rim-glint,
.logo-card-link.active .logo-rim-glint {
  opacity: 1;
}

/* CLEAN HOVER TOOLTIP PILL */
.logo-hover-pill {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) translateY(-4px);
  padding: 6px 15px;
  border-radius: var(--radius-pill);
  background-color: #f7f2e8;
  color: #272024;
  border: 1px solid #a67c35;
  font-size: 0.78rem;
  font-weight: 700;
  white-space: nowrap;
  box-shadow: 0 12px 28px rgba(18, 8, 12, 0.45);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.logo-card-link:hover .logo-hover-pill,
.logo-card-link:focus-visible .logo-hover-pill {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

/* PAUSE ALL SYNCHRONIZED ROTATIONS ON HOVER/PAUSE */
.orbit-hero.orbit-paused .orbit-rotor,
.orbit-hero.orbit-paused .orbit-counter,
.orbit-hero.orbit-paused .orbit-ring {
  animation-play-state: paused;
}

/* DISCREET BOTTOM-RIGHT FLOATING CONTROLS */
.orbit-controls {
  position: fixed;
  bottom: 20px;
  right: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
  z-index: 20;
}

.orbit-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(166, 124, 53, 0.58);
  background-color: rgba(39, 32, 36, 0.78);
  backdrop-filter: blur(12px);
  color: #f7f2e8;
  font-size: 0.8rem;
  font-weight: 700;
  box-shadow: 0 8px 22px rgba(18, 8, 12, 0.36);
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.orbit-toggle-btn:hover {
  background-color: #d4ac5e;
  border-color: #d4ac5e;
  color: #272024;
}

@keyframes orbitSpin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes orbitCounterSpin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(-360deg);
  }
}

@keyframes starTwinkle {
  0%,
  100% {
    opacity: 0.22;
    transform: scale(0.78) rotate(0deg);
  }
  50% {
    opacity: 0.95;
    transform: scale(1.16) rotate(18deg);
  }
}

@keyframes dotPulse {
  0%,
  100% {
    opacity: 0.16;
    transform: scale(0.85);
  }
  50% {
    opacity: 0.85;
    transform: scale(1.25);
  }
}

@keyframes moteRise {
  0% {
    opacity: 0;
    transform: translate3d(0, 0, 0) scale(0.7);
  }
  20% {
    opacity: 0.7;
  }
  80% {
    opacity: 0.45;
  }
  100% {
    opacity: 0;
    transform: translate3d(18px, -170px, 0) scale(1.15);
  }
}

@keyframes sideBreathe {
  0%,
  100% {
    opacity: 0.35;
    transform: scale(0.95);
  }
  50% {
    opacity: 0.62;
    transform: scale(1.08);
  }
}

@keyframes shootLeft {
  0% {
    opacity: 0;
    transform: translate3d(-40px, -20px, 0) rotate(24deg) scaleX(0.5);
  }
  4% {
    opacity: 0.85;
  }
  14% {
    opacity: 0;
    transform: translate3d(220px, 98px, 0) rotate(24deg) scaleX(1.15);
  }
  100% {
    opacity: 0;
    transform: translate3d(220px, 98px, 0) rotate(24deg) scaleX(1.15);
  }
}

@keyframes shootRight {
  0% {
    opacity: 0;
    transform: translate3d(40px, -20px, 0) rotate(154deg) scaleX(0.5);
  }
  4% {
    opacity: 0.85;
  }
  14% {
    opacity: 0;
    transform: translate3d(-220px, 108px, 0) rotate(154deg) scaleX(1.15);
  }
  100% {
    opacity: 0;
    transform: translate3d(-220px, 108px, 0) rotate(154deg) scaleX(1.15);
  }
}

@keyframes coronaPulse {
  0%,
  100% {
    opacity: 0.72;
    transform: scale(0.96);
  }
  50% {
    opacity: 1;
    transform: scale(1.06);
  }
}

@keyframes orbLightSweep {
  0%,
  18% {
    transform: translateX(-80%) skewX(-22deg);
    opacity: 0;
  }
  24% {
    opacity: 1;
  }
  48% {
    transform: translateX(640%) skewX(-22deg);
    opacity: 1;
  }
  54%,
  100% {
    transform: translateX(640%) skewX(-22deg);
    opacity: 0;
  }
}

@keyframes ctaLightSweep {
  0%,
  25% {
    transform: translateX(-80%) skewX(-24deg);
    opacity: 0;
  }
  32% {
    opacity: 0.9;
  }
  56% {
    transform: translateX(620%) skewX(-24deg);
    opacity: 0.9;
  }
  62%,
  100% {
    transform: translateX(620%) skewX(-24deg);
    opacity: 0;
  }
}

@keyframes logoHaloPulse {
  0%,
  10% {
    opacity: 0.56;
    transform: scale(0.97);
  }
  24% {
    opacity: 1;
    transform: scale(1.06);
  }
  44%,
  100% {
    opacity: 0.62;
    transform: scale(0.98);
  }
}

@keyframes logoLightSweep {
  0%,
  10% {
    transform: translateX(-80%) skewX(-24deg);
    opacity: 0;
  }
  15% {
    opacity: 1;
  }
  36% {
    transform: translateX(640%) skewX(-24deg);
    opacity: 1;
  }
  40%,
  100% {
    transform: translateX(640%) skewX(-24deg);
    opacity: 0;
  }
}

@keyframes rimGlintPulse {
  0%,
  10% {
    opacity: 0.35;
  }
  24% {
    opacity: 0.98;
  }
  44%,
  100% {
    opacity: 0.42;
  }
}

@media (max-width: 960px) {
  .orbit-hero {
    --orbit-r: min(28dvh, 29vw, 250px);
    --orb-size: min(26dvh, 28vw, 248px);
    --card-w: min(21dvh, 22vw, 198px);
    --card-h: min(12.5dvh, 13vw, 114px);
  }
}

@media (max-width: 780px), (max-height: 600px) and (max-width: 1024px) {
  .orbit-hero {
    height: auto;
    min-height: 100dvh;
    padding: 36px 18px calc(92px + env(safe-area-inset-bottom));
    overflow-y: auto;
  }

  .orbit-stage {
    height: auto;
    max-height: none;
    flex-direction: column;
    gap: 28px;
  }

  .ring-anchor,
  .orbit-spokes-rotor,
  .orbit-toggle-btn {
    display: none;
  }

  .hub-orb {
    width: 260px;
    height: 260px;
  }

  .orbit-cards-rotor {
    position: static;
    animation: none;
    transform: none !important;
    pointer-events: auto;
    width: 100%;
    max-width: 440px;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  .orbit-arm {
    position: static;
    width: 100%;
    height: auto;
    transform: none;
  }

  .orbit-counter {
    animation: none;
    transform: none !important;
  }

  .logo-card-link {
    position: static;
    width: 100%;
    transform: none;
  }

  .logo-card-link:hover,
  .logo-card-link.active {
    transform: translateY(-4px);
  }

  .logo-card {
    width: 100%;
    height: 112px;
  }

  .logo-hover-pill {
    display: none;
  }

  .orbit-controls {
    bottom: max(16px, env(safe-area-inset-bottom));
    right: 50%;
    transform: translateX(50%);
  }
}

@media (max-width: 420px) {
  .hub-orb {
    width: clamp(216px, 66vw, 248px);
    height: clamp(216px, 66vw, 248px);
  }

  .orbit-cards-rotor {
    gap: 12px;
  }

  .logo-card {
    height: 96px;
    border-radius: 14px;
  }
}
</style>
