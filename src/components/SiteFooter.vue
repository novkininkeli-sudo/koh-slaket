<script setup>
import { RouterLink } from 'vue-router'
import { groupBrand, contactInfo } from '@/data/groupConfig'
import { divisions } from '@/data/divisionsData'
import { useLanguage } from '@/composables/useLanguage'
import { trackEvent } from '@/utils/analytics'

const { lang, t, localizedPath } = useLanguage()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <!-- Column 1: Parent Brand & Official Descriptor -->
      <div class="footer-brand">
        <RouterLink :to="localizedPath('/')" class="footer-wordmark">
          {{ t(groupBrand.name) }}
        </RouterLink>
        <p class="footer-promise">{{ t(groupBrand.brandPromise) }}</p>
        <p class="footer-desc">{{ t(groupBrand.officialDescriptor) }}</p>

        <div class="hdc-callout">
          <p>{{ t(groupBrand.hdcEndorsement) }}</p>
          <a
            :href="contactInfo.kouprengpretUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="hdc-link"
            @click="trackEvent('external_click', { destination: 'kouprengpret' })"
          >
            {{ lang === 'km' ? 'ចូលទៅកាន់ KouPrenGPret.com ↗' : 'Visit KouPrenGPret.com ↗' }}
          </a>
        </div>
      </div>

      <!-- Column 2: Explore Sitemap -->
      <div class="footer-col">
        <h4>{{ lang === 'km' ? 'ស្វែងយល់ពីក្រុមហ៊ុន' : 'Explore the Group' }}</h4>
        <ul>
          <li><RouterLink :to="localizedPath('/')">{{ lang === 'km' ? 'ទំព័រដើម' : 'Home' }}</RouterLink></li>
          <li><RouterLink :to="localizedPath('/about')">{{ lang === 'km' ? 'អំពីយើង' : 'About Us' }}</RouterLink></li>
          <li><RouterLink :to="localizedPath('/destinations/lifestyle-resort')">{{ lang === 'km' ? 'រមណីយដ្ឋាន កោះស្លាកែត' : 'Koh Slaket Lifestyle Resort' }}</RouterLink></li>
          <li><RouterLink :to="localizedPath('/experiences')">{{ lang === 'km' ? 'បទពិសោធន៍ទាំងអស់' : 'Signature Experiences' }}</RouterLink></li>
          <li><RouterLink :to="localizedPath('/impact')">{{ lang === 'km' ? 'ផលប៉ះពាល់សង្គម' : 'Culture & Community Impact' }}</RouterLink></li>
          <li><RouterLink :to="localizedPath('/news')">{{ lang === 'km' ? 'ព័ត៌មាន និងព្រឹត្តិការណ៍' : 'News & Media' }}</RouterLink></li>
          <li><RouterLink :to="localizedPath('/partnerships')">{{ lang === 'km' ? 'ភាពជាដៃគូ និងការវិនិយោគ' : 'Partnerships & Investment' }}</RouterLink></li>
        </ul>
      </div>

      <!-- Column 3: Our Five Divisions -->
      <div class="footer-col">
        <h4>{{ lang === 'km' ? 'ផ្នែកអាជីវកម្មទាំង ៥' : 'Our Five Divisions' }}</h4>
        <ul>
          <li v-for="div in divisions" :key="div.slug">
            <RouterLink :to="localizedPath(`/divisions/${div.slug}`)">
              {{ t(div.name) }}
            </RouterLink>
          </li>
          <li>
            <RouterLink :to="localizedPath('/events/weddings')">
              {{ lang === 'km' ? 'ពិធីមង្គលការ និងការអបអរសាទរ' : 'Weddings & Celebrations' }}
            </RouterLink>
          </li>
          <li>
            <RouterLink :to="localizedPath('/experiences/mice')">
              {{ lang === 'km' ? 'កិច្ចប្រជុំ សន្និសីទ និង MICE' : 'Corporate Events & MICE' }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <!-- Column 4: Visit, Direct Contact & Social Channels -->
      <div class="footer-col">
        <h4>{{ lang === 'km' ? 'ទំនាក់ទំនង និងទីតាំង' : 'Visit & Connect' }}</h4>
        <p class="footer-address">{{ t(contactInfo.address) }}</p>
        <p class="footer-hours">{{ t(contactInfo.hours) }}</p>
        <ul class="contact-links">
          <li v-for="ph in contactInfo.phones" :key="ph.display">
            <a
              :href="ph.href"
              @click="trackEvent('phone_click', { phone: ph.display, location: 'footer' })"
            >
              {{ ph.display }}
            </a>
          </li>
          <li>
            <a
              :href="`mailto:${contactInfo.email}`"
              @click="trackEvent('email_click', { location: 'footer' })"
            >
              {{ contactInfo.email }}
            </a>
          </li>
          <li>
            <a
              :href="contactInfo.mapsDirectionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              @click="trackEvent('directions_click', { location: 'footer' })"
            >
              {{ lang === 'km' ? 'ទទួលផែនទីធ្វើដំណើរ (Google Maps) ↗' : 'Get Directions (Google Maps) ↗' }}
            </a>
          </li>
          <li>
            <a
              :href="contactInfo.telegramUrl"
              target="_blank"
              rel="noopener noreferrer"
              @click="trackEvent('telegram_click', { location: 'footer' })"
            >
              Telegram ↗
            </a>
            ·
            <a :href="contactInfo.facebookUrl" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
            ·
            <a :href="contactInfo.youtubeUrl" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
          </li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container bottom-inner">
        <span>{{ t(groupBrand.copyright) }}</span>
        <div class="legal-links">
          <RouterLink :to="localizedPath('/privacy')">
            {{ lang === 'km' ? 'គោលការណ៍ឯកជនភាព និង Cookie' : 'Privacy & Cookies' }}
          </RouterLink>
          <RouterLink :to="localizedPath('/terms')">
            {{ lang === 'km' ? 'លក្ខខណ្ឌប្រើប្រាស់' : 'Terms & Permissions' }}
          </RouterLink>
          <RouterLink :to="localizedPath('/contact')">
            {{ lang === 'km' ? 'ទំនាក់ទំនង' : 'Contact' }}
          </RouterLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: var(--brand-burgundy-deep);
  color: #ffffff;
  border-top: 3px solid var(--brand-gold-btn);
  padding-top: 64px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.9fr 1fr 1.15fr;
  gap: 36px;
  padding-bottom: 48px;
}

.footer-wordmark {
  display: inline-block;
  font-family: var(--font-display-en);
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--brand-gold-light);
  margin-bottom: 10px;
}

html[lang='km'] .footer-wordmark {
  font-family: var(--font-display-km);
  font-size: 1.45rem;
  font-weight: 400;
}

.footer-promise {
  font-weight: 600;
  color: #ffffff;
  font-size: 0.92rem;
  margin-bottom: 10px;
}

.footer-desc {
  color: rgba(255, 255, 255, 0.84);
  font-size: 0.88rem;
  margin-bottom: 18px;
}

.hdc-callout {
  padding: 12px 14px;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(226, 190, 118, 0.3);
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.9);
}

.hdc-link {
  display: inline-block;
  margin-top: 6px;
  color: var(--brand-gold-light);
  font-weight: 700;
}

.hdc-link:hover {
  text-decoration: underline;
}

.footer-col h4 {
  font-family: var(--font-body-en);
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--brand-gold-light);
  margin-bottom: 14px;
}

html[lang='km'] .footer-col h4 {
  font-family: var(--font-body-km);
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.92rem;
}

.footer-col ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.footer-col a {
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.88);
  transition: color 0.18s ease;
}

.footer-col a:hover {
  color: var(--brand-gold-light);
}

.footer-address,
.footer-hours {
  font-size: 0.84rem;
  color: rgba(255, 255, 255, 0.84);
  margin-bottom: 10px;
}

.contact-links {
  margin-top: 8px;
}

.footer-bottom {
  background-color: #2c1018;
  border-top: 1px solid rgba(226, 190, 118, 0.25);
  padding: 18px 0;
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.86);
}

.bottom-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.legal-links {
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
}

.legal-links a:hover {
  color: var(--brand-gold-light);
}

@media (max-width: 1024px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .bottom-inner {
    flex-direction: column;
    text-align: center;
  }
}
</style>
