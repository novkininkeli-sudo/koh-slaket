<script setup>
import { ref } from 'vue'
import { aboutContent } from '@/data/cms/programmesAndPartnerships'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'

const { isKhmer, t } = useSiteLocale()
const cd = aboutContent.corporateDirection
const rootRef = ref(null)
const { revealReady } = useScrollReveal(rootRef)
</script>

<template>
  <div ref="rootRef" class="cd-root" :class="{ 'reveal-ready': revealReady }">
    <!-- 1. INTRODUCTION & FOUNDATION OF THE CORPORATE DIRECTION -->
    <section class="section bg-white">
      <div class="container">
        <div class="cd-intro-block" data-reveal>
          <span class="eyebrow">{{ t(cd.introduction.title) }}</span>
          <h2 class="cd-section-title">{{ t(cd.title) }}</h2>
          <p class="cd-intro-body">{{ t(cd.introduction.body) }}</p>
        </div>

        <div class="cd-table-section" data-reveal style="--reveal-delay: 80ms">
          <h3 class="cd-table-heading">{{ t(cd.foundation.title) }}</h3>
          <div class="cd-foundation-table" role="table">
            <div class="cd-f-row cd-f-header" role="row">
              <div class="cd-f-cell" role="columnheader">{{ t(cd.foundation.columns.unit) }}</div>
              <div class="cd-f-cell" role="columnheader">{{ t(cd.foundation.columns.direction) }}</div>
            </div>
            <div
              v-for="row in cd.foundation.rows"
              :key="row.unit"
              class="cd-f-row"
              role="row"
            >
              <div class="cd-f-cell cd-unit-name" role="cell">
                <span class="cd-mobile-label">{{ t(cd.foundation.columns.unit) }}</span>
                <strong>{{ row.unit }}</strong>
              </div>
              <div class="cd-f-cell" role="cell">
                <span class="cd-mobile-label">{{ t(cd.foundation.columns.direction) }}</span>
                <p>{{ t(row.direction) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. VISION, MISSION & BRAND ESSENCE (OPEN EDITORIAL — NO BOXED CARDS) -->
    <section class="section bg-ivory">
      <div class="container">
        <div class="cd-vm-split">
          <article class="cd-vm-col" data-reveal="left">
            <span class="cd-kicker">{{ isKhmer ? 'ចក្ខុវិស័យ' : 'Vision' }}</span>
            <p class="cd-vm-text">{{ t(aboutContent.vision) }}</p>
          </article>
          <article class="cd-vm-col" data-reveal="right" style="--reveal-delay: 90ms">
            <span class="cd-kicker">{{ isKhmer ? 'បេសកកម្ម' : 'Mission' }}</span>
            <p class="cd-vm-text">{{ t(aboutContent.mission) }}</p>
          </article>
        </div>

        <div class="cd-essence-banner" data-reveal>
          <span class="cd-essence-label">{{ t(cd.brandEssence.title) }}</span>
          <p class="cd-essence-quote">{{ t(cd.brandEssence.text) }}</p>
        </div>
      </div>
    </section>

    <!-- 3. CORE VALUES (7 OFFICIAL VALUES — OPEN EDITORIAL DIRECTORY) -->
    <section class="section bg-white">
      <div class="container">
        <div class="cd-block-head" data-reveal>
          <span class="eyebrow">{{ isKhmer ? 'គុណតម្លៃស្នូល' : 'Core Values' }}</span>
          <h2 class="cd-section-title">
            {{ isKhmer ? 'គុណតម្លៃស្នូលទាំង ៧' : 'Core Values' }}
          </h2>
        </div>

        <div class="cd-values-list">
          <article
            v-for="(val, idx) in aboutContent.values"
            :key="val.title.en"
            class="cd-val-row"
            data-reveal
            :style="{ '--reveal-delay': `${(idx % 2) * 80}ms` }"
          >
            <span class="cd-val-num">{{ t(val.num) }}</span>
            <div class="cd-val-body">
              <h3>{{ t(val.title) }}</h3>
              <p>{{ t(val.desc) }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. OVERALL CORPORATE GOAL & FIVE STRATEGIC GOALS (OPEN EDITORIAL ROWS) -->
    <section class="section bg-ivory">
      <div class="container">
        <div class="cd-overall-goal" data-reveal>
          <span class="cd-kicker">{{ t(cd.overallGoal.title) }}</span>
          <p>{{ t(cd.overallGoal.text) }}</p>
        </div>

        <div class="cd-goals-head" data-reveal>
          <span class="eyebrow">{{ t(cd.strategicGoalsTitle) }}</span>
          <h2 class="cd-section-title">{{ t(cd.strategicGoalsTitle) }}</h2>
        </div>

        <div class="cd-goals-list">
          <article
            v-for="(goal, gIdx) in cd.strategicGoals"
            :key="goal.code.en"
            class="cd-goal-row"
            data-reveal
            :style="{ '--reveal-delay': `${gIdx * 60}ms` }"
          >
            <div class="cd-goal-code">{{ t(goal.code) }}</div>
            <div class="cd-goal-body">
              <h3>{{ t(goal.title) }}</h3>
              <p>{{ t(goal.body) }}</p>

              <div v-if="goal.offerings" class="cd-wellness-offerings">
                <span class="cd-offerings-heading">{{ t(goal.offerings.heading) }}</span>
                <div class="cd-offerings-primary">{{ t(goal.offerings.primary) }}</div>
                <p class="cd-offerings-inline">
                  {{ goal.offerings.items.map((item) => t(item)).join(' · ') }}
                </p>
                <p class="cd-offerings-note">{{ t(goal.offerings.note) }}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 5. STRATEGIC ALIGNMENT SUMMARY & CORPORATE DIRECTION -->
    <section class="section bg-white">
      <div class="container">
        <div class="cd-align-head" data-reveal>
          <span class="eyebrow">{{ t(cd.strategicAlignment.title) }}</span>
          <h2 class="cd-section-title">{{ t(cd.strategicAlignment.title) }}</h2>
          <p class="cd-intro-body">{{ t(cd.strategicAlignment.intro) }}</p>
        </div>

        <div class="cd-align-table" role="table" data-reveal style="--reveal-delay: 80ms">
          <div class="cd-a-row cd-a-header" role="row">
            <div class="cd-a-cell" role="columnheader">{{ t(cd.strategicAlignment.columns.unit) }}</div>
            <div class="cd-a-cell" role="columnheader">{{ t(cd.strategicAlignment.columns.contribution) }}</div>
            <div class="cd-a-cell" role="columnheader">{{ t(cd.strategicAlignment.columns.outcome) }}</div>
          </div>
          <div
            v-for="row in cd.strategicAlignment.rows"
            :key="row.unit"
            class="cd-a-row"
            role="row"
          >
            <div class="cd-a-cell cd-unit-name" role="cell">
              <span class="cd-mobile-label">{{ t(cd.strategicAlignment.columns.unit) }}</span>
              <strong>{{ row.unit }}</strong>
            </div>
            <div class="cd-a-cell" role="cell">
              <span class="cd-mobile-label">{{ t(cd.strategicAlignment.columns.contribution) }}</span>
              <p>{{ t(row.contribution) }}</p>
            </div>
            <div class="cd-a-cell cd-outcome-cell" role="cell">
              <span class="cd-mobile-label">{{ t(cd.strategicAlignment.columns.outcome) }}</span>
              <p>{{ t(row.outcome) }}</p>
            </div>
          </div>
        </div>

        <div class="cd-direction-strip" data-reveal>
          <span class="cd-direction-label">{{ t(cd.closingDirectionTitle) }}</span>
          <p class="cd-pillars-line">
            {{ cd.pillars.map((pillar) => t(pillar)).join('  ·  ') }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.cd-root {
  overflow-x: clip;
}

.bg-ivory {
  background-color: #f7f2e8;
}

.bg-white {
  background-color: #ffffff;
}

.cd-intro-block,
.cd-align-head,
.cd-block-head {
  max-width: 820px;
  margin-bottom: 40px;
}

.cd-section-title {
  font-size: clamp(1.65rem, 3vw, 2.35rem);
  color: #481d29;
  margin: 10px 0 16px;
  line-height: 1.26;
}

html[lang='km'] .cd-section-title {
  line-height: 1.5;
}

.cd-intro-body {
  font-size: 1rem;
  color: #3f3137;
  line-height: 1.9;
}

html[lang='km'] .cd-intro-body {
  line-height: 2;
}

/* HAIRLINE EDITORIAL TABLES (NO HEAVY BOX) */
.cd-table-heading {
  font-size: 1.2rem;
  color: #481d29;
  margin-bottom: 18px;
}

.cd-foundation-table,
.cd-align-table {
  border-top: 2px solid #481d29;
}

.cd-f-row {
  display: grid;
  grid-template-columns: minmax(220px, 34%) 1fr;
  border-bottom: 1px solid rgba(72, 29, 41, 0.14);
}

.cd-a-row {
  display: grid;
  grid-template-columns: minmax(180px, 26%) 1fr 1fr;
  border-bottom: 1px solid rgba(72, 29, 41, 0.14);
}

.cd-f-header,
.cd-a-header {
  border-bottom: 1px solid rgba(72, 29, 41, 0.25);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8c6623;
}

html[lang='km'] .cd-f-header,
html[lang='km'] .cd-a-header {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.88rem;
}

.cd-f-cell,
.cd-a-cell {
  padding: 18px 18px 18px 0;
  font-size: 0.95rem;
  color: #3f3137;
  line-height: 1.78;
}

.cd-f-header .cd-f-cell,
.cd-a-header .cd-a-cell {
  color: #8c6623;
  padding-top: 14px;
  padding-bottom: 14px;
}

.cd-unit-name strong {
  color: #481d29;
  font-weight: 700;
}

.cd-outcome-cell p {
  color: #481d29;
  font-weight: 600;
}

.cd-mobile-label {
  display: none;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #8c6623;
  margin-bottom: 4px;
}

html[lang='km'] .cd-mobile-label {
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.82rem;
}

/* VISION, MISSION & BRAND ESSENCE */
.cd-vm-split {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 5vw, 68px);
  margin-bottom: 52px;
}

.cd-vm-col {
  padding-top: 22px;
  border-top: 2px solid #a67c35;
}

.cd-kicker {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 12px;
}

html[lang='km'] .cd-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.94rem;
}

.cd-vm-text {
  font-size: clamp(1.02rem, 1.45vw, 1.16rem);
  color: #382028;
  line-height: 1.9;
}

html[lang='km'] .cd-vm-text {
  line-height: 2;
}

.cd-essence-banner {
  padding: 40px 24px;
  border-top: 1px solid rgba(72, 29, 41, 0.16);
  border-bottom: 1px solid rgba(72, 29, 41, 0.16);
  text-align: center;
}

.cd-essence-label {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 10px;
}

html[lang='km'] .cd-essence-label {
  letter-spacing: 0.02em;
  text-transform: none;
  font-size: 0.88rem;
}

.cd-essence-quote {
  font-family: var(--font-display-en);
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  color: #481d29;
  font-weight: 700;
  line-height: 1.35;
}

html[lang='km'] .cd-essence-quote {
  font-family: var(--font-display-km);
  font-weight: 400;
  line-height: 1.6;
}

/* CORE VALUES — OPEN 2-COLUMN EDITORIAL DIRECTORY */
.cd-values-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 56px;
  border-top: 1px solid rgba(72, 29, 41, 0.16);
}

.cd-val-row {
  display: grid;
  grid-template-columns: 38px 1fr;
  gap: 14px;
  padding: 26px 0;
  border-bottom: 1px solid rgba(72, 29, 41, 0.12);
  align-items: start;
}

.cd-val-num {
  font-family: var(--font-display-en);
  font-size: 0.94rem;
  font-weight: 700;
  color: #a67c35;
  padding-top: 3px;
}

.cd-val-body h3 {
  font-size: 1.2rem;
  color: #481d29;
  margin-bottom: 6px;
  line-height: 1.38;
}

.cd-val-body p {
  font-size: 0.94rem;
  color: #4c3f45;
  line-height: 1.82;
}

/* OVERALL GOAL & FIVE STRATEGIC GOALS */
.cd-overall-goal {
  max-width: 860px;
  padding-top: 22px;
  border-top: 2px solid #481d29;
  margin-bottom: 56px;
}

.cd-overall-goal p {
  font-size: clamp(1.06rem, 1.5vw, 1.22rem);
  color: #382028;
  line-height: 1.9;
}

.cd-goals-head {
  margin-bottom: 24px;
}

.cd-goals-list {
  border-top: 1px solid rgba(72, 29, 41, 0.16);
}

.cd-goal-row {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 28px;
  padding: 30px 0;
  border-bottom: 1px solid rgba(72, 29, 41, 0.12);
  align-items: start;
}

.cd-goal-code {
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8c6623;
  padding-top: 6px;
}

html[lang='km'] .cd-goal-code {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.94rem;
}

.cd-goal-body h3 {
  font-size: clamp(1.22rem, 2vw, 1.48rem);
  color: #481d29;
  margin-bottom: 10px;
  line-height: 1.38;
}

.cd-goal-body > p {
  font-size: 0.96rem;
  color: #45363c;
  line-height: 1.86;
  max-width: 780px;
}

/* GOAL 3 WELLNESS OFFERINGS SUB-BLOCK */
.cd-wellness-offerings {
  margin-top: 18px;
  padding-left: 18px;
  border-left: 2px solid #c9a45c;
  max-width: 760px;
}

.cd-offerings-heading {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  color: #8c6623;
  margin-bottom: 4px;
}

.cd-offerings-primary {
  font-size: 0.98rem;
  font-weight: 700;
  color: #481d29;
  margin-bottom: 6px;
}

.cd-offerings-inline {
  font-size: 0.92rem;
  font-weight: 600;
  color: #481d29;
  line-height: 1.75;
  margin-bottom: 8px;
}

.cd-offerings-note {
  font-size: 0.83rem;
  color: #6b5e64;
  line-height: 1.72;
  font-style: italic;
}

/* CLOSING CORPORATE DIRECTION STRIP */
.cd-direction-strip {
  margin-top: 52px;
  padding-top: 34px;
  border-top: 1px solid rgba(72, 29, 41, 0.16);
  text-align: center;
}

.cd-direction-label {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 10px;
}

html[lang='km'] .cd-direction-label {
  letter-spacing: 0.02em;
  text-transform: none;
  font-size: 0.9rem;
}

.cd-pillars-line {
  font-family: var(--font-display-en);
  font-size: clamp(1.05rem, 1.8vw, 1.35rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.7;
}

html[lang='km'] .cd-pillars-line {
  font-family: inherit;
}

@media (max-width: 860px) {
  .cd-vm-split,
  .cd-values-list {
    grid-template-columns: 1fr;
  }

  .cd-goal-row {
    grid-template-columns: 1fr;
    gap: 8px;
    padding: 24px 0;
  }

  .cd-goal-code {
    padding-top: 0;
  }
}

@media (max-width: 720px) {
  .cd-f-header,
  .cd-a-header {
    display: none;
  }

  .cd-f-row,
  .cd-a-row {
    grid-template-columns: 1fr;
    padding: 16px 0;
    gap: 10px;
  }

  .cd-f-cell,
  .cd-a-cell {
    padding: 0;
  }

  .cd-mobile-label {
    display: block;
  }
}

@media (max-width: 640px) {
  .cd-val-row {
    grid-template-columns: 30px 1fr;
    gap: 10px;
    padding: 20px 0;
  }
}
</style>
