<script setup>
import { RouterLink } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { businessUnits } from '@/data/cms/businessUnits'
import { useSiteLocale } from '@/composables/useSiteLocale'

const { isKhmer, t, lp } = useSiteLocale()
</script>

<template>
  <footer class="ks-footer">
    <div class="container ks-footer-grid">
      <div class="ks-footer-brand">
        <div class="ks-footer-logo">
          <span class="ks-footer-monogram">KS</span>
          <div>
            <h3>{{ t(globalSettings.brand.name) }}</h3>
            <p class="ks-footer-tag">{{ t(globalSettings.brand.tagline) }}</p>
          </div>
        </div>
        <p class="ks-footer-desc">{{ t(globalSettings.brand.descriptor) }}</p>
        <p class="ks-footer-meta">
          <strong>{{ isKhmer ? 'ទីតាំង៖' : 'Location:' }}</strong>
          {{ t(globalSettings.contact.address) }}
        </p>
        <p class="ks-footer-meta">
          <strong>{{ isKhmer ? 'ម៉ោងធ្វើការ៖' : 'Hours:' }}</strong>
          {{ t(globalSettings.contact.officeHours) }}
        </p>
      </div>

      <div class="ks-footer-col">
        <h4>{{ isKhmer ? 'អង្គភាពអាជីវកម្មទាំង ៥' : 'Five Business Units' }}</h4>
        <ul>
          <li v-for="unit in businessUnits" :key="unit.slug">
            <a
              v-if="unit.externalUrl"
              :href="unit.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ t(unit.name) }} ↗
            </a>
            <RouterLink v-else :to="lp(`/business-units/${unit.slug}`)">
              {{ t(unit.name) }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <div class="ks-footer-col">
        <h4>{{ isKhmer ? 'ស្វែងយល់បន្ថែម' : 'Explore the Group' }}</h4>
        <ul>
          <li><RouterLink :to="lp('/about/our-story')">{{ isKhmer ? 'ប្រវត្តិ និងថ្នាក់ដឹកនាំ' : 'About & Leadership' }}</RouterLink></li>
          <li><RouterLink :to="lp('/experiences')">{{ isKhmer ? 'បទពិសោធន៍ទាំងអស់' : 'Signature Experiences' }}</RouterLink></li>
          <li><RouterLink :to="lp('/impact')">{{ isKhmer ? 'វប្បធម៌ និងផលជះវិជ្ជមាន' : 'Culture & Impact' }}</RouterLink></li>
          <li><RouterLink :to="lp('/news-media')">{{ isKhmer ? 'ព័ត៌មាន និងព្រឹត្តិការណ៍' : 'News & Media' }}</RouterLink></li>
          <li><RouterLink :to="lp('/partnerships')">{{ isKhmer ? 'ដៃគូសហការ និងវិនិយោគ' : 'Partnerships Gateway' }}</RouterLink></li>
          <li><RouterLink :to="lp('/contact')">{{ isKhmer ? 'ទំនាក់ទំនង និងផែនទី' : 'Contact & Map' }}</RouterLink></li>
        </ul>
      </div>

      <div class="ks-footer-col">
        <h4>{{ isKhmer ? 'ទំនាក់ទំនងផ្ទាល់' : 'Direct Channels' }}</h4>
        <ul>
          <li><a :href="`tel:${globalSettings.contact.phone}`">{{ globalSettings.contact.phone }}</a></li>
          <li><a :href="`mailto:${globalSettings.contact.email}`">{{ globalSettings.contact.email }}</a></li>
          <li>
            <a :href="globalSettings.contact.telegram" target="_blank" rel="noopener noreferrer">
              Telegram ↗
            </a>
          </li>
          <li>
            <a :href="globalSettings.contact.mapUrl" target="_blank" rel="noopener noreferrer">
              {{ isKhmer ? 'ផែនទី Google Maps ↗' : 'Directions on Google Maps ↗' }}
            </a>
          </li>
          <li>
            <a href="https://www.kouprengpret.com/" target="_blank" rel="noopener noreferrer">
              KouPrengPret.com ↗
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="ks-footer-bottom">
      <div class="container ks-footer-bottom-inner">
        <span>© {{ new Date().getFullYear() }} {{ t(globalSettings.legal.copyright) }}</span>
        <span>{{ t(globalSettings.legal.privacyNotice) }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ks-footer {
  position: relative;
  z-index: 2;
  background-color: #481d29;
  color: #d4ac5e;
  border-top: 3px solid #a67c35;
  padding-top: 64px;
}

.ks-footer-grid {
  display: grid;
  grid-template-columns: 1.45fr 1fr 0.9fr 0.95fr;
  gap: 36px;
  padding-bottom: 48px;
}

.ks-footer-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.ks-footer-monogram {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  border: 1px solid #c9a152;
  color: #e2be76;
  display: grid;
  place-items: center;
  font-family: var(--font-display-en);
  font-weight: 700;
}

.ks-footer-logo h3 {
  font-size: 1.35rem;
  color: #e2be76;
}

html[lang='km'] .ks-footer-logo h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: 1.12rem;
  line-height: 1.5;
}

.ks-footer-tag {
  font-size: 0.78rem;
  color: #c9a152;
  letter-spacing: 0.08em;
}

.ks-footer-desc {
  font-size: 0.9rem;
  color: rgba(226, 190, 118, 0.9);
  margin-bottom: 14px;
}

.ks-footer-meta {
  font-size: 0.82rem;
  color: rgba(212, 172, 94, 0.85);
  margin-bottom: 6px;
}

.ks-footer-meta strong {
  color: #e2be76;
}

.ks-footer-col h4 {
  font-family: var(--font-body-en);
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: #e8ca89;
  margin-bottom: 14px;
}

html[lang='km'] .ks-footer-col h4 {
  font-family: var(--font-body-km);
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.9rem;
}

.ks-footer-col ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.ks-footer-col a {
  display: inline-block;
  padding: 2px 0;
  font-size: 0.88rem;
  color: rgba(226, 190, 118, 0.88);
  overflow-wrap: anywhere;
  transition: color 0.2s ease, transform 0.2s ease;
}

.ks-footer-col a:hover {
  color: #f6e1b2;
  transform: translateX(2px);
}

.ks-footer-bottom {
  background-color: #36141e;
  border-top: 1px solid rgba(212, 172, 94, 0.24);
  padding: 18px 0;
}

.ks-footer-bottom-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 0.78rem;
  color: rgba(212, 172, 94, 0.8);
}

@media (max-width: 980px) {
  .ks-footer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px 28px;
  }
}

@media (max-width: 620px) {
  .ks-footer {
    padding-top: 40px;
  }

  .ks-footer-grid {
    grid-template-columns: 1fr;
    gap: 24px;
    padding-bottom: 32px;
  }

  .ks-footer-col {
    padding-top: 20px;
    border-top: 1px solid rgba(212, 172, 94, 0.16);
  }

  .ks-footer-col ul {
    gap: 6px;
  }

  .ks-footer-col a {
    padding: 5px 0;
  }

  .ks-footer-logo h3 {
    font-size: 1.2rem;
  }

  .ks-footer-bottom {
    padding: 16px 0 max(18px, env(safe-area-inset-bottom));
  }

  .ks-footer-bottom-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
