<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const layerFacetsRef = ref(null)
const layerWavesRef = ref(null)
const glowGoldRef = ref(null)
const glowBurgundyRef = ref(null)

let rafId = null
let targetY = 0
let currentY = 0
let reducedMotion = false

function applyTransforms(y) {
  const docHeight = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight,
  )
  const progress = Math.min(1, Math.max(0, y / docHeight))
  const waveCycle = Math.sin(y * 0.0018)
  const counterCycle = Math.cos(y * 0.0015)

  if (layerFacetsRef.value) {
    const fx = (progress * 54 + waveCycle * 26).toFixed(2)
    const fy = (-progress * 82 + counterCycle * 18).toFixed(2)
    layerFacetsRef.value.style.transform = `translate3d(${fx}px, ${fy}px, 0)`
  }

  if (layerWavesRef.value) {
    const wx = (-progress * 76 - waveCycle * 36).toFixed(2)
    const wy = (progress * 68 + waveCycle * 28).toFixed(2)
    layerWavesRef.value.style.transform = `translate3d(${wx}px, ${wy}px, 0)`
  }

  if (glowGoldRef.value) {
    const gx = (-progress * 90 + waveCycle * 32).toFixed(2)
    const gy = (progress * 110 + counterCycle * 24).toFixed(2)
    glowGoldRef.value.style.transform = `translate3d(${gx}px, ${gy}px, 0)`
  }

  if (glowBurgundyRef.value) {
    const bx = (progress * 84 - waveCycle * 28).toFixed(2)
    const by = (-progress * 95 + counterCycle * 22).toFixed(2)
    glowBurgundyRef.value.style.transform = `translate3d(${bx}px, ${by}px, 0)`
  }
}

function tick() {
  const diff = targetY - currentY
  if (Math.abs(diff) < 0.35) {
    currentY = targetY
    applyTransforms(currentY)
    rafId = null
    return
  }
  currentY += diff * 0.085
  applyTransforms(currentY)
  rafId = window.requestAnimationFrame(tick)
}

function onScroll() {
  if (reducedMotion || window.innerWidth <= 768) return
  targetY = window.scrollY || window.pageYOffset || 0
  if (rafId === null) {
    rafId = window.requestAnimationFrame(tick)
  }
}

watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    onScroll()
  },
)

onMounted(() => {
  if (typeof window === 'undefined') return
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  targetY = window.scrollY || window.pageYOffset || 0
  currentY = targetY
  if (!reducedMotion && window.innerWidth > 768) {
    applyTransforms(currentY)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId)
      rafId = null
    }
  }
})
</script>

<template>
  <div class="ks-premium-bg" aria-hidden="true">
    <!-- Soft Atmospheric Ambient Glows (Continuous Float + Scroll Drift) -->
    <div ref="glowGoldRef" class="ks-glow-parallax">
      <div class="ks-ambient-glow ks-glow-gold"></div>
    </div>
    <div ref="glowBurgundyRef" class="ks-glow-parallax">
      <div class="ks-ambient-glow ks-glow-burgundy"></div>
    </div>

    <!-- Architectural Geometric Silk Waves (Pure Filled Shapes, Zero Stroke Lines) -->
    <svg
      class="ks-premium-bg-svg"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="ksBgFacetBurgundy" x1="-220" y1="-160" x2="660" y2="520" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#481D29" stop-opacity="0.032" />
          <stop offset="100%" stop-color="#481D29" stop-opacity="0.004" />
        </linearGradient>

        <linearGradient id="ksBgFacetGold" x1="1680" y1="1080" x2="800" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#A67C35" stop-opacity="0.075" />
          <stop offset="100%" stop-color="#A67C35" stop-opacity="0.012" />
        </linearGradient>

        <linearGradient id="ksBgWaveGold" x1="-260" y1="980" x2="1700" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#A67C35" stop-opacity="0.072" />
          <stop offset="55%" stop-color="#C99E4E" stop-opacity="0.044" />
          <stop offset="100%" stop-color="#DFBE7A" stop-opacity="0.012" />
        </linearGradient>

        <linearGradient id="ksBgWaveBurgundy" x1="1720" y1="820" x2="-260" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#481D29" stop-opacity="0.028" />
          <stop offset="60%" stop-color="#481D29" stop-opacity="0.012" />
          <stop offset="100%" stop-color="#481D29" stop-opacity="0.003" />
        </linearGradient>
      </defs>

      <!-- Layer 1: Architectural Corner Facets (Scroll Parallax + Slow Float) -->
      <g ref="layerFacetsRef" class="ks-bg-layer">
        <g class="ks-float-facets">
          <path
            d="M -320 -220 L 680 -220 L -320 540 Z"
            fill="url(#ksBgFacetBurgundy)"
          />
          <path
            d="M 1780 1180 L 740 1180 L 1780 340 Z"
            fill="url(#ksBgFacetGold)"
          />
          <path
            d="M 960 -220 L 1780 -220 L 1780 360 Z"
            fill="#A67C35"
            fill-opacity="0.032"
          />
        </g>
      </g>

      <!-- Layer 2: Sweeping Lakeside Silk Waves (Scroll Parallax + Gentle Wave Drift) -->
      <g ref="layerWavesRef" class="ks-bg-layer">
        <g class="ks-float-wave-primary">
          <path
            d="M -360 960 C 240 500 720 650 1800 180 V 1240 H -360 Z"
            fill="url(#ksBgWaveGold)"
          />
        </g>
        <g class="ks-float-wave-secondary">
          <path
            d="M -360 720 C 360 880 940 430 1800 600 V 1240 H -360 Z"
            fill="url(#ksBgWaveBurgundy)"
          />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.ks-premium-bg {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.ks-glow-parallax {
  position: absolute;
  inset: 0;
  will-change: transform;
}

.ks-ambient-glow {
  position: absolute;
  width: 64vw;
  height: 64vw;
  max-width: 860px;
  max-height: 860px;
  min-width: 360px;
  min-height: 360px;
  filter: blur(88px);
  pointer-events: none;
  will-change: transform;
}

.ks-glow-gold {
  top: -22%;
  right: -16%;
  background: radial-gradient(
    ellipse at center,
    rgba(198, 154, 74, 0.19) 0%,
    rgba(198, 154, 74, 0.075) 42%,
    transparent 72%
  );
  animation: ksFloatGlowGold 13s ease-in-out infinite alternate;
}

.ks-glow-burgundy {
  bottom: -24%;
  left: -16%;
  background: radial-gradient(
    ellipse at center,
    rgba(166, 124, 53, 0.11) 0%,
    rgba(72, 29, 41, 0.055) 44%,
    transparent 72%
  );
  animation: ksFloatGlowBurgundy 16s ease-in-out infinite alternate;
}

.ks-premium-bg-svg {
  position: relative;
  width: 100%;
  height: 100%;
  display: block;
}

.ks-bg-layer {
  will-change: transform;
}

.ks-float-facets {
  transform-origin: center;
  animation: ksDriftFacets 18s ease-in-out infinite alternate;
  will-change: transform;
}

.ks-float-wave-primary {
  transform-origin: center;
  animation: ksDriftWaveA 14s ease-in-out infinite alternate;
  will-change: transform;
}

.ks-float-wave-secondary {
  transform-origin: center;
  animation: ksDriftWaveB 17s ease-in-out infinite alternate;
  will-change: transform;
}

@keyframes ksFloatGlowGold {
  0% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  100% {
    transform: translate3d(-7%, 9%, 0) scale(1.14);
  }
}

@keyframes ksFloatGlowBurgundy {
  0% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  100% {
    transform: translate3d(8%, -8%, 0) scale(1.16);
  }
}

@keyframes ksDriftFacets {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(24px, -18px, 0);
  }
}

@keyframes ksDriftWaveA {
  0% {
    transform: translate3d(0, 0, 0) scaleY(1);
  }
  100% {
    transform: translate3d(-34px, 22px, 0) scaleY(1.04);
  }
}

@keyframes ksDriftWaveB {
  0% {
    transform: translate3d(0, 0, 0) scaleY(1);
  }
  100% {
    transform: translate3d(38px, -24px, 0) scaleY(1.05);
  }
}

@media (max-width: 768px) {
  .ks-ambient-glow {
    filter: none;
    animation: none !important;
    will-change: auto;
  }

  .ks-bg-layer,
  .ks-glow-parallax,
  .ks-float-facets,
  .ks-float-wave-primary,
  .ks-float-wave-secondary {
    animation: none !important;
    will-change: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ks-bg-layer,
  .ks-glow-parallax,
  .ks-ambient-glow,
  .ks-float-facets,
  .ks-float-wave-primary,
  .ks-float-wave-secondary {
    animation: none !important;
    will-change: auto;
  }
}
</style>
