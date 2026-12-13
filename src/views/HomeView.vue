<script setup>
import { ref, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { brand, mainPortalSite, childPortalSites } from '@/data/kohSlaket'
import { useLanguage } from '@/composables/useLanguage'

const { lang, setLanguage, t } = useLanguage()

const hoveredSiteId = ref(null)
const manuallyPaused = ref(false)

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

function getSiteHrefProps(site) {
  if (site.externalUrl) {
    return { is: 'a', href: site.externalUrl, target: '_blank', rel: 'noopener noreferrer' }
  }
  return { is: RouterLink, to: site.to }
}

watchEffect(() => {
  document.title =
    lang.value === 'km'
      ? `${brand.wordmarkKm} — ${brand.tagline.km}`
      : `${brand.wordmark} Group — ${brand.tagline.en}`
})
</script>

<template>
  <section
    class="orbit-hero"
    :class="{ 'orbit-paused': manuallyPaused || hoveredSiteId !== null }"
    aria-label="Koh Slakèt Portal Hub"
  >
    <!-- AMBIENT FULL-BLEED KOH SLAKÈT RESORT BACKDROP -->
    <div class="hero-backdrop" aria-hidden="true">
      <img :src="brand.heroImage" alt="" class="hero-backdrop-img" />
      <div class="hero-backdrop-scrim"></div>
      <div class="hero-ambient-glow"></div>
      <div class="side-glow side-glow-left"></div>
      <div class="side-glow side-glow-right"></div>

      <!-- SUBTLE SIDE CELESTIAL ARCS -->
      <svg class="side-arcs" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
        <circle cx="-120" cy="450" r="390" stroke="rgba(242,204,120,0.14)" stroke-width="1" stroke-dasharray="6 10" />
        <circle cx="-120" cy="450" r="290" stroke="rgba(242,204,120,0.09)" stroke-width="1" />
        <circle cx="1560" cy="450" r="390" stroke="rgba(242,204,120,0.14)" stroke-width="1" stroke-dasharray="6 10" />
        <circle cx="1560" cy="450" r="290" stroke="rgba(242,204,120,0.09)" stroke-width="1" />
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
      <component
        :is="getSiteHrefProps(mainPortalSite).is"
        v-bind="getSiteHrefProps(mainPortalSite)"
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
      </component>

      <!-- 4 SLEEK LOGO-ONLY CARDS ORBITING KOH SLAKÈT -->
      <div class="orbit-rotor orbit-cards-rotor">
        <div
          v-for="site in childPortalSites"
          :key="site.id"
          class="orbit-arm"
          :style="{ '--angle': orbitAngles[site.position] }"
        >
          <div class="orbit-counter">
            <component
              :is="getSiteHrefProps(site).is"
              v-bind="getSiteHrefProps(site)"
              class="logo-card-link"
              :class="{ active: hoveredSiteId === site.id }"
              :aria-label="`${t(site.name)} — ${t(site.cta)}`"
              @mouseenter="hoveredSiteId = site.id"
              @mouseleave="hoveredSiteId = null"
              @focus="hoveredSiteId = site.id"
              @blur="hoveredSiteId = null"
            >
              <div
                class="logo-card"
                :class="[`surface-${site.logoSurface}`, `logo-${site.id}`]"
              >
                <img
                  :src="site.logo"
                  :alt="t(site.name)"
                  class="card-logo-img"
                />
              </div>

              <!-- Subtle dark-gold tooltip on hover/focus only -->
              <span class="logo-hover-pill" aria-hidden="true">
                {{ t(site.name) }} →
              </span>
            </component>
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
        <span>
          {{
            manuallyPaused
              ? lang === 'km'
                ? 'បន្តបង្វិល'
                : 'Play'
              : lang === 'km'
                ? 'ផ្អាក'
                : 'Pause'
          }}
        </span>
      </button>

      <div class="lang-switch" role="group" aria-label="Language switcher">
        <button
          type="button"
          class="lang-btn"
          :class="{ active: lang === 'km' }"
          @click="setLanguage('km')"
        >
          ខ្មែរ
        </button>
        <button
          type="button"
          class="lang-btn"
          :class="{ active: lang === 'en' }"
          @click="setLanguage('en')"
        >
          EN
        </button>
      </div>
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
  width: 100%;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background-color: #1c070f;
  overflow: hidden;
}

/* AMBIENT RESORT BACKDROP */
.hero-backdrop {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.hero-backdrop-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.28;
  filter: blur(5px) saturate(1.1);
  transform: scale(1.06);
}

.hero-backdrop-scrim {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(82, 24, 44, 0.72) 0%,
    rgba(38, 10, 20, 0.9) 58%,
    rgba(20, 5, 11, 0.97) 100%
  );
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
    circle,
    rgba(242, 204, 120, 0.2) 0%,
    rgba(200, 120, 52, 0.08) 42%,
    rgba(28, 7, 15, 0) 72%
  );
}

/* AMBIENT SIDE NEBULA GLOWS & CELESTIAL ARCS */
.side-glow {
  position: absolute;
  width: 440px;
  height: 440px;
  border-radius: 50%;
  filter: blur(42px);
  opacity: 0.45;
  animation: sideBreathe 12s ease-in-out infinite;
}

.side-glow-left {
  left: -110px;
  top: 22%;
  background: radial-gradient(
    circle,
    rgba(218, 154, 62, 0.28) 0%,
    rgba(138, 42, 72, 0.16) 45%,
    transparent 74%
  );
}

.side-glow-right {
  right: -110px;
  bottom: 14%;
  animation-delay: -6s;
  background: radial-gradient(
    circle,
    rgba(218, 154, 62, 0.26) 0%,
    rgba(138, 42, 72, 0.16) 45%,
    transparent 74%
  );
}

.side-arcs {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.85;
}

/* CELESTIAL STARFIELD & FLOATING GOLDEN MOTES */
.celestial-field {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.sparkle-star {
  position: absolute;
  color: #f7d98e;
  opacity: 0.25;
  filter: drop-shadow(0 0 8px rgba(242, 204, 120, 0.75));
  animation: starTwinkle 5.5s ease-in-out infinite;
  will-change: transform, opacity;
}

.sparkle-star svg {
  width: 100%;
  height: 100%;
  display: block;
}

.star-dot {
  position: absolute;
  border-radius: 50%;
  background-color: #ffefc2;
  box-shadow: 0 0 10px rgba(242, 204, 120, 0.85);
  opacity: 0.2;
  animation: dotPulse 4.5s ease-in-out infinite;
  will-change: opacity, transform;
}

.floating-mote {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 232, 166, 0.95) 0%, rgba(242, 204, 120, 0) 72%);
  opacity: 0;
  animation: moteRise 12s ease-in-out infinite;
  will-change: transform, opacity;
}

.shooting-star {
  position: absolute;
  width: 130px;
  height: 1.5px;
  background: linear-gradient(90deg, rgba(255, 238, 190, 0) 0%, rgba(242, 204, 120, 0.9) 100%);
  border-radius: 999px;
  opacity: 0;
  filter: drop-shadow(0 0 6px rgba(242, 204, 120, 0.85));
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
  border: 1px dashed rgba(242, 204, 120, 0.24);
  animation: orbitCounterSpin 110s linear infinite;
}

.ring-mid {
  border: 1.5px solid rgba(242, 204, 120, 0.34);
  box-shadow: 0 0 40px rgba(242, 204, 120, 0.08);
}

.ring-inner {
  border: 1px dashed rgba(242, 204, 120, 0.42);
  animation: orbitSpin 76s linear infinite;
}

/* SHARED ROTORS */
.orbit-rotor {
  position: absolute;
  inset: 0;
  animation: orbitSpin var(--orbit-duration) linear infinite;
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
  stroke: rgba(242, 204, 120, 0.22);
  stroke-width: 1.25;
  stroke-dasharray: 5 10;
}

.spoke-line {
  stroke: rgba(242, 204, 120, 0.58);
  stroke-width: 2;
  stroke-dasharray: 7 7;
  transition: stroke 0.25s ease, stroke-width 0.25s ease, filter 0.25s ease;
}

.spoke-line.active {
  stroke: #ffe09a;
  stroke-width: 3.2;
  stroke-dasharray: none;
  filter: drop-shadow(0 0 8px rgba(242, 204, 120, 0.8));
}

.spoke-dot {
  fill: #f2cc78;
  stroke: #260b14;
  stroke-width: 2.5;
  transition: fill 0.2s ease, transform 0.2s ease;
}

.spoke-dot.active {
  fill: #ffffff;
  stroke: #f2cc78;
}

/* BIG CENTRAL ORB: KOH SLAKÈT */
.hub-orb {
  position: relative;
  z-index: 3;
  width: var(--orb-size);
  height: var(--orb-size);
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 35% 28%, #6d2139 0%, #3d1120 58%, #210810 100%);
  box-shadow:
    0 0 80px rgba(242, 204, 120, 0.24),
    0 28px 68px rgba(0, 0, 0, 0.55),
    inset 0 0 0 3px rgba(242, 204, 120, 0.78);
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}

.hub-orb:hover,
.hub-orb.active {
  transform: scale(1.045);
  box-shadow:
    0 0 110px rgba(242, 204, 120, 0.38),
    0 34px 80px rgba(0, 0, 0, 0.65),
    inset 0 0 0 3px #ffe29e;
}

.hub-orb-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.44;
  transition: transform 0.6s ease, opacity 0.35s ease;
}

.hub-orb:hover .hub-orb-photo {
  transform: scale(1.08);
  opacity: 0.56;
}

.hub-orb-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 50% 42%,
    rgba(68, 20, 36, 0.56) 0%,
    rgba(36, 9, 19, 0.84) 70%,
    rgba(20, 5, 11, 0.95) 100%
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

.hub-center-content {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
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
  color: #ffffff;
  line-height: 1.08;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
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
  color: rgba(255, 255, 255, 0.9);
  letter-spacing: 0.04em;
}

.hub-main-cta {
  margin-top: 8px;
  padding: 8px 18px;
  border-radius: var(--radius-pill);
  background: linear-gradient(135deg, #f2cc78 0%, #dca848 100%);
  color: var(--brand-burgundy-deep);
  font-size: 0.8rem;
  font-weight: 800;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
  white-space: nowrap;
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
  animation: orbitCounterSpin var(--orbit-duration) linear infinite;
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

.logo-card {
  width: var(--card-w);
  height: var(--card-h);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 22px;
  background: linear-gradient(160deg, #ffffff 0%, #f8f4ec 100%);
  border: 2px solid rgba(242, 204, 120, 0.65);
  box-shadow:
    0 20px 48px rgba(0, 0, 0, 0.44),
    0 0 0 1px rgba(255, 255, 255, 0.7) inset;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.logo-card.surface-dark {
  background: linear-gradient(155deg, #4b182a 0%, #240913 100%);
  border-color: rgba(242, 204, 120, 0.8);
  box-shadow:
    0 20px 48px rgba(0, 0, 0, 0.5),
    0 0 0 1px rgba(242, 204, 120, 0.25) inset;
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
  background: #ffffff;
}

.logo-card.logo-harmony .card-logo-img {
  filter: none;
}

.logo-card-link:hover .logo-card,
.logo-card-link.active .logo-card {
  border-color: #ffe29e;
  box-shadow:
    0 26px 60px rgba(0, 0, 0, 0.58),
    0 0 32px rgba(242, 204, 120, 0.36);
}

.card-logo-img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 3px 8px rgba(38, 11, 20, 0.14));
}

/* CLEAN HOVER TOOLTIP PILL */
.logo-hover-pill {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) translateY(-4px);
  padding: 6px 15px;
  border-radius: var(--radius-pill);
  background-color: #f2cc78;
  color: var(--brand-burgundy-deep);
  font-size: 0.78rem;
  font-weight: 800;
  white-space: nowrap;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.4);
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
  border: 1px solid rgba(242, 204, 120, 0.45);
  background-color: rgba(28, 7, 15, 0.8);
  backdrop-filter: blur(12px);
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 700;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.orbit-toggle-btn:hover {
  background-color: var(--brand-gold-btn);
  border-color: var(--brand-gold-btn);
  color: var(--brand-burgundy-deep);
}

.lang-switch {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border: 1px solid rgba(242, 204, 120, 0.45);
  border-radius: var(--radius-pill);
  background-color: rgba(28, 7, 15, 0.8);
  backdrop-filter: blur(12px);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
}

.lang-btn {
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 5px 11px;
  border-radius: var(--radius-pill);
  transition: color 0.2s ease, background-color 0.2s ease;
}

.lang-btn:hover {
  color: #ffffff;
}

.lang-btn.active {
  background-color: var(--brand-gold-btn);
  color: var(--brand-burgundy-deep);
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

@media (prefers-reduced-motion: reduce) {
  .orbit-rotor,
  .orbit-counter,
  .orbit-ring,
  .sparkle-star,
  .star-dot,
  .floating-mote,
  .side-glow,
  .shooting-star {
    animation: none;
  }
}

@media (max-width: 960px) {
  .orbit-hero {
    --orbit-r: clamp(216px, 30dvh, 260px);
    --orb-size: clamp(220px, 28dvh, 262px);
    --card-w: clamp(180px, 22dvh, 210px);
    --card-h: clamp(104px, 13dvh, 122px);
  }
}

@media (max-width: 680px) {
  .orbit-hero {
    padding: 36px 20px 92px;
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
    right: 50%;
    transform: translateX(50%);
  }
}
</style>
