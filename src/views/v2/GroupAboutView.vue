<script setup>
import { watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { aboutContent } from '@/data/cms/programmesAndPartnerships'
import { useSiteLocale } from '@/composables/useSiteLocale'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

const subNav = [
  { id: 'our-story', label: { en: 'Our Story', km: 'ប្រវត្តិរបស់យើង' } },
  { id: 'leadership', label: { en: 'Founders & Leadership', km: 'ស្ថាបនិក និងថ្នាក់ដឹកនាំ' } },
  { id: 'vision-values', label: { en: 'Vision, Mission & Values', km: 'ចក្ខុវិស័យ បេសកកម្ម និងគុណតម្លៃ' } },
  { id: 'milestones', label: { en: 'Milestones', km: 'សមិទ្ធផលសំខាន់ៗ' } },
  { id: 'recognition', label: { en: 'Recognition', km: 'ការទទួលស្គាល់' } },
]

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${isKhmer.value ? 'អំពីយើង' : 'About'} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ t(globalSettings.brand.name) }}</span>
        <h1>{{ isKhmer ? 'អំពីក្រុមអាជីវកម្ម កោះស្លាកែត' : 'About Koh Slaket Group' }}</h1>
        <p class="lead">{{ t(globalSettings.brand.descriptor) }}</p>
      </div>
    </section>

    <section class="subnav-bar">
      <div class="container subnav-links">
        <RouterLink
          v-for="item in subNav"
          :key="item.id"
          :to="lp(`/about/${item.id}`)"
          class="sub-pill"
          :class="{ active: (route.params.section || 'our-story') === item.id }"
        >
          {{ t(item.label) }}
        </RouterLink>
      </div>
    </section>

    <!-- OUR STORY -->
    <section id="our-story" class="section bg-ivory">
      <div class="container story-grid">
        <div>
          <span class="eyebrow">{{ t(aboutContent.story.eyebrow) }}</span>
          <h2 class="ab-title">{{ t(aboutContent.story.title) }}</h2>
          <div class="story-paras">
            <p v-for="p in aboutContent.story.paragraphs" :key="p.en">{{ t(p) }}</p>
          </div>
        </div>
        <div class="story-media">
          <img src="/images/hero-koh-slaket.jpg" alt="Koh Slaket Group flagship destination" />
        </div>
      </div>
    </section>

    <!-- FOUNDERS & LEADERSHIP -->
    <section id="leadership" class="section bg-white">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'ស្ថាបនិក និងថ្នាក់ដឹកនាំ' : 'Founders & Leadership' }}</span>
        <h2 class="ab-title">{{ isKhmer ? 'ភាពជាអ្នកដឹកនាំ និងចក្ខុវិស័យស្ថាបនិក' : 'Leadership rooted in Cambodian purpose' }}</h2>
        <blockquote class="ab-quote">“{{ t(aboutContent.foundersMessage.quote) }}”</blockquote>

        <div class="team-grid">
          <article v-for="member in aboutContent.teamProfiles" :key="member.id" class="team-card">
            <div class="team-avatar">
              <span>{{ member.name.en.split(' ').map((n) => n[0]).join('') }}</span>
            </div>
            <div>
              <h3>{{ t(member.name) }}</h3>
              <p class="team-role">{{ t(member.role) }}</p>
              <p class="team-unit">{{ t(member.unit) }}</p>
              <p class="team-bio">{{ t(member.bio) }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- VISION, MISSION & VALUES -->
    <section id="vision-values" class="section bg-ivory">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'ចក្ខុវិស័យ បេសកកម្ម និងគុណតម្លៃ' : 'Vision, Mission & Values' }}</span>
        <h2 class="ab-title">{{ t(globalSettings.brand.promise) }}</h2>

        <div class="vm-grid">
          <article class="vm-box">
            <h3>{{ isKhmer ? 'ចក្ខុវិស័យ (Vision)' : 'Vision' }}</h3>
            <p>{{ t(aboutContent.vision) }}</p>
          </article>
          <article class="vm-box">
            <h3>{{ isKhmer ? 'បេសកកម្ម (Mission)' : 'Mission' }}</h3>
            <p>{{ t(aboutContent.mission) }}</p>
          </article>
        </div>

        <div class="vals-grid">
          <article v-for="(v, idx) in aboutContent.values" :key="v.title.en" class="val-box">
            <span class="val-idx">0{{ idx + 1 }}</span>
            <h4>{{ t(v.title) }}</h4>
            <p>{{ t(v.desc) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- MILESTONES & RECOGNITION -->
    <section id="milestones" class="section bg-white">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'ដំណើរសមិទ្ធផល' : 'Milestones' }}</span>
        <h2 class="ab-title">{{ isKhmer ? 'ប្រវត្តិសមិទ្ធផលសំខាន់ៗ' : 'Key Group Milestones' }}</h2>
        <div class="timeline">
          <article v-for="m in aboutContent.milestones" :key="m.year" class="tl-item">
            <span class="tl-year">{{ m.year }}</span>
            <div>
              <h3>{{ t(m.title) }}</h3>
              <p>{{ t(m.detail) }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="recognition" class="section bg-ivory">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'ការទទួលស្គាល់' : 'Recognition' }}</span>
        <h2 class="ab-title">{{ isKhmer ? 'កិច្ចសហប្រតិបត្តិការ និងការទទួលស្គាល់សាធារណៈ' : 'Public Cooperation & Recognition' }}</h2>
        <div class="rec-grid">
          <article v-for="r in aboutContent.recognition" :key="r.title.en" class="rec-card">
            <span class="rec-source">{{ t(r.source) }}</span>
            <h3>{{ t(r.title) }}</h3>
            <p>{{ t(r.summary) }}</p>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.bg-ivory {
  background-color: #f7f2e8;
}

.bg-white {
  background-color: #ffffff;
}

.subnav-bar {
  background-color: #ffffff;
  border-bottom: 1px solid #e4d9c5;
  padding: 14px 0;
}

.subnav-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.sub-pill {
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid #dfd3be;
  font-size: 0.82rem;
  font-weight: 600;
  color: #481d29;
}

.sub-pill.active,
.sub-pill:hover {
  background-color: #481d29;
  border-color: #481d29;
  color: #ffffff;
}

.ab-title {
  font-size: clamp(1.7rem, 3vw, 2.4rem);
  color: #481d29;
  margin: 10px 0 24px;
}

.story-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 40px;
  align-items: center;
}

.story-paras {
  display: flex;
  flex-direction: column;
  gap: 14px;
  color: #3a3035;
}

.story-media {
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e4d9c5;
}

.story-media img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.ab-quote {
  font-family: var(--font-display-en);
  font-size: clamp(1.25rem, 2.2vw, 1.6rem);
  color: #481d29;
  border-left: 3px solid #a67c35;
  padding-left: 20px;
  margin-bottom: 32px;
  max-width: 820px;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.team-card {
  display: flex;
  gap: 20px;
  padding: 26px;
  border-radius: 14px;
  background-color: #faf7f1;
  border: 1px solid #e4d9c5;
}

.team-avatar {
  flex-shrink: 0;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background-color: #481d29;
  color: #e2be76;
  border: 2px solid #a67c35;
  display: grid;
  place-items: center;
  font-family: var(--font-display-en);
  font-size: 1.35rem;
  font-weight: 700;
}

.team-card h3 {
  font-size: 1.3rem;
  color: #481d29;
}

.team-role {
  font-size: 0.84rem;
  font-weight: 700;
  color: #7f5a1b;
  margin-top: 2px;
}

.team-unit {
  font-size: 0.78rem;
  color: #6b5e64;
  margin-bottom: 10px;
}

.team-bio {
  font-size: 0.9rem;
  color: #3a3035;
}

.vm-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.vm-box {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-top: 3px solid #a67c35;
  border-radius: 14px;
  padding: 26px;
}

.vm-box h3 {
  font-size: 1.3rem;
  color: #481d29;
  margin-bottom: 8px;
}

.vals-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.val-box {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 12px;
  padding: 22px;
}

.val-idx {
  font-size: 0.76rem;
  font-weight: 800;
  color: #a67c35;
}

.val-box h4 {
  font-size: 1.15rem;
  color: #481d29;
  margin: 4px 0 6px;
}

.val-box p {
  font-size: 0.88rem;
  color: #52464c;
}

.timeline {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tl-item {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 20px;
  padding: 22px;
  border-radius: 12px;
  background-color: #faf7f1;
  border: 1px solid #e4d9c5;
  align-items: start;
}

.tl-year {
  font-family: var(--font-display-en);
  font-size: 1.25rem;
  font-weight: 700;
  color: #a67c35;
}

.tl-item h3 {
  font-size: 1.2rem;
  color: #481d29;
  margin-bottom: 4px;
}

.tl-item p {
  font-size: 0.9rem;
  color: #52464c;
}

.rec-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.rec-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-top: 3px solid #481d29;
  border-radius: 14px;
  padding: 26px;
}

.rec-source {
  font-size: 0.76rem;
  font-weight: 700;
  color: #7f5a1b;
}

.rec-card h3 {
  font-size: 1.25rem;
  color: #481d29;
  margin: 6px 0 8px;
}

.rec-card p {
  font-size: 0.9rem;
  color: #52464c;
}

@media (max-width: 900px) {
  .story-grid,
  .team-grid,
  .vm-grid,
  .vals-grid,
  .rec-grid,
  .tl-item {
    grid-template-columns: 1fr;
  }
}
</style>
