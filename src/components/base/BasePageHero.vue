<script setup>
import BaseBreadcrumb from './BaseBreadcrumb.vue'

defineProps({
  image: {
    type: String,
    default: '',
  },
  imageAlt: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
  breadcrumbs: {
    type: Array,
    default: () => [],
  },
  size: {
    type: String,
    default: 'medium',
    validator: (val) => ['tall', 'medium', 'compact'].includes(val),
  },
})
</script>

<template>
  <section class="base-hero" :class="`size-${size}`">
    <div v-if="image" class="base-hero-bg" aria-hidden="true">
      <img :src="image" :alt="imageAlt || title" fetchpriority="high" />
      <div class="base-hero-scrim"></div>
    </div>

    <div class="container base-hero-inner">
      <div class="base-hero-copy">
        <BaseBreadcrumb v-if="breadcrumbs?.length" :items="breadcrumbs" variant="dark" />
        <h1>{{ title }}</h1>
        <p v-if="subtitle" class="base-hero-sub">{{ subtitle }}</p>
        <div v-if="$slots.actions" class="base-hero-actions">
          <slot name="actions" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.base-hero {
  position: relative;
  display: flex;
  align-items: center;
  background-color: var(--site-primary-deep, #481d29);
  color: #ffffff;
  overflow: hidden;
}

.base-hero.size-tall {
  min-height: clamp(500px, 66vh, 620px);
  padding: 124px 0 118px;
}

.base-hero.size-medium {
  min-height: clamp(430px, 54vh, 520px);
  padding: 132px 0 68px;
}

.base-hero.size-compact {
  min-height: clamp(320px, 38vh, 390px);
  padding: 128px 0 54px;
}

.base-hero-bg {
  position: absolute;
  inset: 0;
}

.base-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  opacity: 1;
}

.base-hero-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(18, 22, 32, 0.34) 0%, transparent 32%),
    linear-gradient(
      90deg var(--in-oklab),
      rgba(18, 22, 32, 0.82) 0%,
      rgba(18, 22, 32, 0.62) 30%,
      rgba(18, 22, 32, 0.22) 56%,
      rgba(18, 22, 32, 0.04) 76%,
      transparent 100%
    );
}

.base-hero-inner {
  position: relative;
  z-index: 2;
  width: 100%;
}

.base-hero-copy {
  max-width: 580px;
}

.base-hero.size-tall .base-hero-copy {
  max-width: 500px;
}

.base-hero h1 {
  font-family: var(--font-body-en);
  font-size: clamp(2rem, 3.6vw, 2.85rem);
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.18;
  color: #ffffff;
  margin-bottom: 14px;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.34);
}

html[lang='km'] .base-hero h1 {
  font-family: var(--font-display-km);
  font-size: clamp(1.75rem, 3.2vw, 2.35rem);
  font-weight: 400;
  line-height: 1.45;
}

.base-hero-sub {
  font-size: 0.98rem;
  font-weight: 400;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.93);
  text-shadow: 0 1px 12px rgba(0, 0, 0, 0.36);
  margin-bottom: 0;
  max-width: 560px;
}

.base-hero-actions {
  margin-top: 22px;
}

@media (max-width: 768px) {
  .base-hero.size-tall {
    min-height: 420px;
    padding: 112px 0 88px;
  }

  .base-hero.size-medium {
    min-height: 360px;
    padding: 112px 0 54px;
  }

  .base-hero.size-compact {
    min-height: 280px;
    padding: 108px 0 42px;
  }

  .base-hero-scrim {
    background: linear-gradient(
      180deg var(--in-oklab),
      rgba(18, 22, 32, 0.38) 0%,
      rgba(18, 22, 32, 0.82) 100%
    );
  }
}

@media (max-width: 480px) {
  .base-hero.size-tall {
    min-height: 390px;
    padding: 100px 0 74px;
  }

  .base-hero.size-medium {
    min-height: 320px;
    padding: 98px 0 44px;
  }

  .base-hero.size-compact {
    min-height: 250px;
    padding: 94px 0 36px;
  }

  .base-hero h1 {
    font-size: clamp(1.65rem, 6.5vw, 2rem);
  }

  html[lang='km'] .base-hero h1 {
    font-size: clamp(1.45rem, 5.8vw, 1.85rem);
  }

  .base-hero-sub {
    font-size: 0.9rem;
    line-height: 1.68;
  }
}
</style>
