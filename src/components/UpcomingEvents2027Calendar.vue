<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useSiteLocale } from '@/composables/useSiteLocale'
import realBrandLeadership2027 from '@/assets/images/events/brand-leadership-2027.webp'

const { isKhmer, t, lp } = useSiteLocale()

const MONTH_FULL = {
  en: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ],
  km: [
    'មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា',
    'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ',
  ],
}

const MONTH_SHORT = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  km: ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'],
}

const WEEKDAYS = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  km: ['អា', 'ច', 'អ', 'ព', 'ព្រ', 'សុ', 'ស'],
}

const upcomingEvents2027 = [
  {
    id: '2027-01',
    month: 0,
    days: [1],
    dateBadge: { en: 'January 01', km: '០១ មករា ២០២៧' },
    title: { en: 'Brand Leadership 2027', km: 'ភាពជាអ្នកដឹកនាំម៉ាកយីហោ ២០២៧' },
    category: { en: 'Brand & Vision', km: 'ម៉ាកយីហោ និងចក្ខុវិស័យ' },
    summary: {
      en: 'From Khmer Products to Global Brands — Building Cambodian Brands for the World. Registration opens soon, organized by Kou Preng Pret – Harmony Development Center.',
      km: 'ពីផលិតផលខ្មែរ ឆ្ពោះទៅកាន់ម៉ាកយីហោសកល — កសាងម៉ាកយីហោកម្ពុជាសម្រាប់ពិភពលោក។ បើកទទួលចុះឈ្មោះឆាប់ៗនេះ រៀបចំដោយ គូព្រេងព្រឹទ្ធ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា។',
    },
    location: { en: 'Koh Slaket Studios', km: 'កោះស្លាកែតស្ទូឌីយោ (Koh Slaket Studios)' },
    enquiryPath: '/contact/harmony',
    detailPath: '/events/brand-leadership-2027',
    poster: realBrandLeadership2027,
  },
  {
    id: '2027-02',
    month: 1,
    days: [14],
    dateBadge: { en: 'February 14', km: '១៤ កុម្ភៈ ២០២៧' },
    title: { en: 'Valentine’s & Couple Retreat', km: 'កម្មវិធីទិវានៃក្តីស្រឡាញ់ និងសម្រាកលំហែគូស្វាមីភរិយា' },
    category: { en: 'Couples & Wellness', km: 'គូស្វាមីភរិយា និងសុខុមាលភាព' },
    summary: {
      en: 'A romantic lakeside retreat and guided relationship renewal experience celebrating enduring love and mindful connection.',
      km: 'កម្មវិធីសម្រាកលំហែមាត់ទឹកដ៏ផ្អែមល្ហែម និងវគ្គពង្រឹងទំនាក់ទំនងគូស្វាមីភរិយា ក្នុងបរិយាកាសធម្មជាតិ។',
    },
    location: { en: 'Koh Slaket Wellness & Lakeside Villas', km: 'កោះស្លាកែត វែលណេស និងវីឡាមាត់ទឹក' },
    enquiryPath: '/contact/event',
  },
  {
    id: '2027-03',
    month: 2,
    days: [8],
    dateBadge: { en: 'March 8', km: '០៨ មីនា ២០២៧' },
    title: { en: 'Women’s Leadership & Family Harmony', km: 'ភាពជាអ្នកដឹកនាំស្ត្រី និងសុខដុមរមនាគ្រួសារ' },
    category: { en: 'Leadership & Community', km: 'ភាពជាអ្នកដឹកនាំ និងសហគមន៍' },
    summary: {
      en: 'Honouring International Women’s Day with inspiring conversations on women’s executive leadership, entrepreneurship and harmonious family life.',
      km: 'អបអរទិវាអន្តរជាតិនារី ៨ មីនា ជាមួយវេទិកាចែករំលែកអំពីភាពជាអ្នកដឹកនាំស្ត្រី សហគ្រិនភាព និងសុខដុមរមនាគ្រួសារ។',
    },
    location: { en: 'Sala Sokdom · Koh Slaket', km: 'សាលសុខុដុម · កោះស្លាកែត' },
    enquiryPath: '/contact/event',
  },
  {
    id: '2027-04',
    month: 3,
    days: [14, 15, 16],
    dateBadge: { en: 'April 14, 15, 16', km: '១៤, ១៥, ១៦ មេសា ២០២៧' },
    title: { en: 'Khmer New Year Cultural Festival', km: 'មហោស្រពវប្បធម៌បុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិខ្មែរ' },
    category: { en: 'Khmer Heritage', km: 'វប្បធម៌ និងប្រពៃណីខ្មែរ' },
    summary: {
      en: 'Three joyful days of Khmer traditional games, cultural dances, heritage cuisine, live folk music and family celebrations by the water.',
      km: 'បីថ្ងៃពេញនៃល្បែងប្រជាប្រិយខ្មែរ របាំប្រពៃណី ម្ហូបអាហារខ្មែរដើម តន្ត្រីប្រពៃណី និងការជួបជុំគ្រួសារមាត់ទឹក។',
    },
    location: { en: 'Koh Slaket Lifestyle Resort Grounds', km: 'ទីធ្លារមណីយដ្ឋាន កោះស្លាកែត' },
    enquiryPath: '/contact/visit',
  },
  {
    id: '2027-05',
    month: 4,
    days: [9],
    dateBadge: { en: 'May 9', km: '០៩ ឧសភា ២០២៧' },
    title: { en: 'Family Harmony Festival', km: 'មហោស្រពសុខដុមរមនាគ្រួសារ' },
    category: { en: 'Family & Harmony', km: 'គ្រួសារ និងសុខដុមរមនា' },
    summary: {
      en: 'A heartfelt family day bringing parents, couples and children together through shared dining, storytelling and KouPrenGPret harmony workshops.',
      km: 'ថ្ងៃគ្រួសារដ៏កក់ក្តៅដែលនាំឪពុកម្តាយ គូស្វាមីភរិយា និងកូនៗមកជួបជុំគ្នា តាមរយៈអាហារគ្រួសារ និងសកម្មភាពសុខដុមរមនា។',
    },
    location: { en: 'Koh Slaket Resort & Harmony Center', km: 'រមណីយដ្ឋាន កោះស្លាកែត និងមជ្ឈមណ្ឌលសុខដុមរមនា' },
    enquiryPath: '/contact/event',
  },
  {
    id: '2027-06',
    month: 5,
    days: [1],
    dateBadge: { en: 'June 1', km: '០១ មិថុនា ២០២៧' },
    title: { en: 'Children’s & Family Fun Festival', km: 'មហោស្រពកុមារ និងភាពរីករាយគ្រួសារ' },
    category: { en: 'Family & Recreation', km: 'គ្រួសារ និងការកម្សាន្ត' },
    summary: {
      en: 'Celebrating International Children’s Day with splash-pool games, The Max’s Club Playground adventures, creative arts and family treats.',
      km: 'អបអរទិវាកុមារអន្តរជាតិ ១ មិថុនា ជាមួយសកម្មភាពអាងហែលទឹក ទីលានកម្សាន្ត The Max’s Club និងល្បែងច្នៃប្រឌិត។',
    },
    location: { en: 'The Max’s Club Playground & The Shore Splash Pool', km: 'ទីលានកម្សាន្ត The Max’s Club និង The Shore Splash Pool' },
    enquiryPath: '/contact/visit',
  },
  {
    id: '2027-07',
    month: 6,
    days: [3],
    dateBadge: { en: 'July 3', km: '០៣ កក្កដា ២០២៧' },
    title: { en: 'Wellness & Mindfulness Retreat', km: 'កម្មវិធីសុខុមាលភាព និងការអនុវត្តសតិ' },
    category: { en: 'Wellness & Healthspan', km: 'សុខុមាលភាព និងសុខភាព' },
    summary: {
      en: 'Guided botanical walks, nature sound immersion, Rong Phka Sla (Open-Air Mindfulness Pavilion) meditation and restorative wellness cuisine in lush green-season serenity.',
      km: 'ការដើរកម្សាន្តក្នុងសួនរុក្ខជាតិ ការស្តាប់សំឡេងធម្មជាតិ សមាធិនៅរោងផ្កាស្លា (សមាធិ ធម្មជាតិ និងថតរូបមុនរៀបការ) និងអាហារសុខភាពក្នុងរដូវវស្សាដ៏ស្រស់បំព្រង។',
    },
    location: { en: 'Koh Slaket Natural Wellness Sanctuary', km: 'ទីជម្រកសុខុមាលភាពធម្មជាតិ កោះស្លាកែត' },
    enquiryPath: '/contact/event',
  },
  {
    id: '2027-08',
    month: 7,
    days: [8],
    dateBadge: { en: 'August 8', km: '០៨ សីហា ២០២៧' },
    title: { en: 'Leadership & Business Networking', km: 'ភាពជាអ្នកដឹកនាំ និងការតភ្ជាប់បណ្តាញអាជីវកម្ម' },
    category: { en: 'Executive & Business', km: 'ថ្នាក់ដឹកនាំ និងធុរកិច្ច' },
    summary: {
      en: 'Bringing entrepreneurs, institutional leaders and industry partners together for dialogue, partnership building and lakeside dining.',
      km: 'វេទិកាជួបជុំសហគ្រិន ថ្នាក់ដឹកនាំស្ថាប័ន និងដៃគូធុរកិច្ច ដើម្បីផ្លាស់ប្តូរគំនិត និងពង្រីកបណ្តាញសហការ។',
    },
    location: { en: 'Sala Sokdom & Lotus Pond Wellness Restaurant', km: 'សាលសុខុដុម និងភោជនីយដ្ឋានស្រះឈូក' },
    enquiryPath: '/contact/partnership',
  },
  {
    id: '2027-09',
    month: 8,
    days: [8],
    dateBadge: { en: 'September 8', km: '០៨ កញ្ញា ២០២៧' },
    title: { en: 'Cultural & Heritage Experiences', km: 'បទពិសោធន៍វប្បធម៌ និងបេតិកភណ្ឌខ្មែរ' },
    category: { en: 'Arts & Culture', km: 'សិល្បៈ និងវប្បធម៌' },
    summary: {
      en: 'Showcasing Khmer craftsmanship, traditional culinary demonstrations at Bok Leak, classical arts and authentic cultural storytelling.',
      km: 'ការដាក់បង្ហាញស្នាដៃសិប្បកម្មខ្មែរ ការបង្ហាញការចម្អិនម្ហូបប្រពៃណីនៅបុកល័ក្ត សិល្បៈបុរាណ និងរឿងរ៉ាវវប្បធម៌ខ្មែរ។',
    },
    location: { en: 'Bok Leak Cooking Demo Kitchen & Romduol Mlis Ruot', km: 'ផ្ទះបាយបង្ហាញការចម្អិនបុកល័ក្ត និងរំដួលម្លិះរួត' },
    enquiryPath: '/contact/event',
  },
  {
    id: '2027-10',
    month: 9,
    days: [17],
    dateBadge: { en: 'October 17', km: '១៧ តុលា ២០២៧' },
    title: { en: 'Cambodian Brands Exhibition', km: 'ពិព័រណ៍ម៉ាកយីហោកម្ពុជា' },
    category: { en: 'Exhibition & Trade', km: 'ពិព័រណ៍ និងពាណិជ្ជកម្ម' },
    summary: {
      en: 'Celebrating proudly Cambodian products, local creators, hospitality innovations and homegrown brands in an open resort showcase.',
      km: 'ការតាំងពិព័រណ៍ផលិតផលខ្មែរ ស្នាដៃអ្នកច្នៃប្រឌិតក្នុងស្រុក និងម៉ាកយីហោកម្ពុជាដ៏លេចធ្លោ។',
    },
    location: { en: 'Sala Sokdom & Koh Slaket Resort Grounds', km: 'សាលសុខុដុម និងទីធ្លារមណីយដ្ឋាន កោះស្លាកែត' },
    enquiryPath: '/contact/partnership',
  },
  {
    id: '2027-11',
    month: 10,
    days: [7],
    dateBadge: { en: 'November 7', km: '០៧ វិច្ឆិកា ២០២៧' },
    title: { en: 'Brand Leadership Summit', km: 'កិច្ចប្រជុំកំពូលភាពជាអ្នកដឹកនាំម៉ាកយីហោ' },
    category: { en: 'Annual Summit', km: 'កិច្ចប្រជុំកំពូលប្រចាំឆ្នាំ' },
    summary: {
      en: 'Flagship annual summit convening business founders, educators, media creators and brand leaders to shape Cambodia’s next chapter.',
      km: 'កិច្ចប្រជុំកំពូលប្រចាំឆ្នាំដែលប្រមូលផ្តុំស្ថាបនិកអាជីវកម្ម អ្នកអប់រំ ផលិតករ និងអ្នកដឹកនាំម៉ាកយីហោ។',
    },
    location: { en: 'Sala Sokdom · Koh Slaket', km: 'សាលសុខុដុម · កោះស្លាកែត' },
    enquiryPath: '/contact/event',
  },
  {
    id: '2027-12',
    month: 11,
    days: [31],
    dateBadge: { en: 'December 31', km: '៣១ ធ្នូ ២០២៧' },
    title: { en: 'Year-End Celebration & Recognition', km: 'ពិធីអបអរសាទរដំណាច់ឆ្នាំ និងការទទួលស្គាល់ស្នាដៃ' },
    category: { en: 'Gala & Recognition', km: 'ពិធីអបអរ និងទទួលស្គាល់' },
    summary: {
      en: 'Closing 2027 with a grand lakeside gala dinner, partner recognition awards, live Khmer music and New Year’s Eve countdown.',
      km: 'បិទបញ្ចប់ឆ្នាំ ២០២៧ ដោយពិធីលៀងសាយភោជន៍មាត់ទឹក ការប្រគល់ពានរង្វាន់ទទួលស្គាល់ តន្ត្រីផ្ទាល់ និងការរាប់ថយក្រោយឆ្លងឆ្នាំ។',
    },
    location: { en: 'Koh Slaket Lifestyle Resort · Lakeside Stage', km: 'រមណីយដ្ឋាន កោះស្លាកែត · ឆាកមាត់ទឹក' },
    enquiryPath: '/contact/event',
  },
]

const selectedMonth = ref(0) // 0 = Jan 2027 .. 11 = Dec 2027
const selectedDay = ref(upcomingEvents2027[0].days[0])

const activeEvent = computed(
  () => upcomingEvents2027.find((ev) => ev.month === selectedMonth.value) || upcomingEvents2027[0],
)

const calendarCells = computed(() => {
  const year = 2027
  const month = selectedMonth.value
  const firstDayOfWeek = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const eventDays = new Set(activeEvent.value?.days || [])

  const cells = []
  for (let i = 0; i < firstDayOfWeek; i += 1) {
    cells.push({ key: `blank-${month}-${i}`, blank: true })
  }
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push({
      key: `2027-${month + 1}-${d}`,
      blank: false,
      day: d,
      hasEvent: eventDays.has(d),
      isSelected: selectedDay.value === d && eventDays.has(d),
    })
  }
  return cells
})

function selectMonth(monthIdx) {
  selectedMonth.value = monthIdx
  const ev = upcomingEvents2027.find((e) => e.month === monthIdx)
  selectedDay.value = ev?.days?.[0] || 1
}

function prevMonth() {
  selectMonth((selectedMonth.value + 11) % 12)
}

function nextMonth() {
  selectMonth((selectedMonth.value + 1) % 12)
}

function clickDayCell(cell) {
  if (cell.blank || !cell.hasEvent) return
  selectedDay.value = cell.day
}
</script>

<template>
  <section class="cal27-wrap" :aria-label="isKhmer ? 'ប្រតិទិនព្រឹត្តិការណ៍ខាងមុខ ឆ្នាំ ២០២៧' : 'Upcoming Events Calendar 2027'">
    <!-- HEADER -->
    <header class="cal27-head">
      <div>
        <span class="cal27-eyebrow">
          {{ isKhmer ? 'ប្រតិទិនប្រចាំឆ្នាំ ២០២៧ · ទាំង ១២ ខែ' : 'Annual Calendar 2027 · All 12 Months' }}
        </span>
        <h2>
          {{ isKhmer ? 'ប្រតិទិនព្រឹត្តិការណ៍ខាងមុខ ឆ្នាំ ២០២៧' : 'Upcoming Events Calendar 2027' }}
        </h2>
        <p>
          {{
            isKhmer
              ? 'ជ្រើសរើសខែ ឬចុចលើថ្ងៃដែលបានសម្គាល់ក្នុងប្រតិទិន ដើម្បីមើលព័ត៌មានលម្អិតនៃព្រឹត្តិការណ៍ប្រចាំខែនីមួយៗក្នុងឆ្នាំ ២០២៧។'
              : 'Select any month or click a highlighted date on the 2027 calendar to explore Koh Slaket’s 12 monthly signature events.'
          }}
        </p>
      </div>

      <div class="cal27-year-badge">
        <span class="cal27-year-num">2027</span>
        <span class="cal27-year-sub">{{ isKhmer ? '១២ ខែ · ១២ ព្រឹត្តិការណ៍' : '12 Months · 12 Events' }}</span>
      </div>
    </header>

    <!-- 12-MONTH QUICK SELECTOR PILLS -->
    <div class="cal27-month-pills" role="tablist" :aria-label="isKhmer ? 'ជ្រើសរើសខែឆ្នាំ ២០២៧' : 'Choose 2027 month'">
      <button
        v-for="ev in upcomingEvents2027"
        :key="`pill-${ev.id}`"
        type="button"
        role="tab"
        :aria-selected="selectedMonth === ev.month"
        class="cal27-month-pill"
        :class="{ 'is-active': selectedMonth === ev.month }"
        @click="selectMonth(ev.month)"
      >
        {{ (isKhmer ? MONTH_SHORT.km : MONTH_SHORT.en)[ev.month] }}
      </button>
    </div>

    <!-- INTERACTIVE CALENDAR GRID + SELECTED EVENT SPOTLIGHT -->
    <div class="cal27-stage">
      <!-- LEFT: LIVE 2027 MONTH CALENDAR -->
      <div class="cal27-calendar-box">
        <div class="cal27-cal-nav">
          <button
            type="button"
            class="cal27-nav-btn"
            :aria-label="isKhmer ? 'ខែមុន' : 'Previous month'"
            @click="prevMonth"
          >
            ‹
          </button>
          <h3>
            {{ (isKhmer ? MONTH_FULL.km : MONTH_FULL.en)[selectedMonth] }} 2027
          </h3>
          <button
            type="button"
            class="cal27-nav-btn"
            :aria-label="isKhmer ? 'ខែបន្ទាប់' : 'Next month'"
            @click="nextMonth"
          >
            ›
          </button>
        </div>

        <div class="cal27-weekdays" aria-hidden="true">
          <span v-for="(wd, idx) in (isKhmer ? WEEKDAYS.km : WEEKDAYS.en)" :key="idx">
            {{ wd }}
          </span>
        </div>

        <div class="cal27-days-grid">
          <template v-for="cell in calendarCells" :key="cell.key">
            <span v-if="cell.blank" class="cal27-day-blank"></span>
            <button
              v-else
              type="button"
              class="cal27-day-cell"
              :class="{
                'has-event': cell.hasEvent,
                'is-selected': cell.isSelected,
              }"
              :disabled="!cell.hasEvent"
              :aria-label="
                cell.hasEvent
                  ? `${(isKhmer ? MONTH_FULL.km : MONTH_FULL.en)[selectedMonth]} ${cell.day}, 2027 — ${t(activeEvent.title)}`
                  : `${(isKhmer ? MONTH_FULL.km : MONTH_FULL.en)[selectedMonth]} ${cell.day}, 2027`
              "
              @click="clickDayCell(cell)"
            >
              <span>{{ cell.day }}</span>
              <span v-if="cell.hasEvent" class="cal27-event-dot" aria-hidden="true"></span>
            </button>
          </template>
        </div>
      </div>

      <!-- RIGHT: SELECTED EVENT SPOTLIGHT CARD -->
      <article
        v-if="activeEvent"
        class="cal27-spotlight"
        :class="{ 'has-poster': Boolean(activeEvent.poster) }"
      >
        <div class="cal27-spot-main">
          <div class="cal27-spot-top">
            <span class="cal27-spot-date">{{ t(activeEvent.dateBadge) }} · 2027</span>
            <span class="cal27-spot-cat">{{ t(activeEvent.category) }}</span>
          </div>

          <h3>{{ t(activeEvent.title) }}</h3>
          <p class="cal27-spot-desc">{{ t(activeEvent.summary) }}</p>

          <div class="cal27-spot-meta">
            <span class="cal27-meta-label">{{ isKhmer ? 'ទីតាំង៖' : 'Venue:' }}</span>
            <strong>{{ t(activeEvent.location) }}</strong>
          </div>

          <div class="cal27-spot-actions">
            <RouterLink
              :to="{ path: lp(activeEvent.enquiryPath), query: { event: activeEvent.title.en } }"
              class="btn btn-gold"
            >
              {{ isKhmer ? 'ចុះឈ្មោះ ឬសាកសួរព័ត៌មាន' : 'Register / Enquire' }} →
            </RouterLink>
            <RouterLink
              v-if="activeEvent.detailPath"
              :to="lp(activeEvent.detailPath)"
              class="btn cal27-btn-details"
            >
              {{ isKhmer ? 'មើលព័ត៌មានលម្អិត' : 'View Event Details' }}
            </RouterLink>
          </div>
        </div>

        <RouterLink
          v-if="activeEvent.poster"
          :to="lp(activeEvent.detailPath || activeEvent.enquiryPath)"
          class="cal27-spot-poster"
          :aria-label="t(activeEvent.title)"
        >
          <img :src="activeEvent.poster" :alt="t(activeEvent.title)" loading="lazy" />
        </RouterLink>
      </article>
    </div>

    <!-- ALL 12 MONTHS AT A GLANCE (CLICK ANY MONTH TO FOCUS CALENDAR) -->
    <div class="cal27-year-overview">
      <h3 class="cal27-overview-title">
        {{ isKhmer ? 'កាលវិភាគព្រឹត្តិការណ៍ទាំង ១២ ខែ (ឆ្នាំ ២០២៧)' : 'Full 2027 Schedule — All 12 Months' }}
      </h3>

      <div class="cal27-year-grid">
        <button
          v-for="ev in upcomingEvents2027"
          :key="`card-${ev.id}`"
          type="button"
          class="cal27-month-card"
          :class="{ 'is-active': selectedMonth === ev.month }"
          @click="selectMonth(ev.month)"
        >
          <span class="cal27-card-date">{{ t(ev.dateBadge) }}</span>
          <strong class="cal27-card-title">{{ t(ev.title) }}</strong>
          <span class="cal27-card-cat">{{ t(ev.category) }}</span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cal27-wrap {
  padding: clamp(24px, 3.6vw, 42px);
  border-radius: 22px;
  background: linear-gradient(180deg, #faf6ee 0%, #f4ebd8 100%);
  border: 1.5px solid #e3d5b9;
  margin-bottom: 52px;
}

.cal27-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
  padding-bottom: 22px;
  margin-bottom: 22px;
  border-bottom: 1px solid #e2d4b8;
}

.cal27-eyebrow {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8a6424;
  margin-bottom: 6px;
}

html[lang='km'] .cal27-eyebrow {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.cal27-head h2 {
  font-size: clamp(1.5rem, 2.8vw, 2.2rem);
  color: #481d29;
  line-height: 1.24;
  margin: 0 0 8px;
}

html[lang='km'] .cal27-head h2 {
  line-height: 1.52;
}

.cal27-head p {
  margin: 0;
  max-width: 660px;
  font-size: 0.93rem;
  color: #52464c;
  line-height: 1.72;
}

.cal27-year-badge {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  padding: 10px 18px;
  border-radius: 14px;
  background-color: #481d29;
  color: #f7f2e8;
  border: 1px solid rgba(201, 160, 83, 0.55);
}

.cal27-year-num {
  font-family: var(--font-display-en);
  font-size: 1.45rem;
  font-weight: 700;
  color: #e8ca89;
  line-height: 1.1;
}

.cal27-year-sub {
  font-size: 0.72rem;
  font-weight: 600;
  color: rgba(247, 242, 232, 0.84);
  margin-top: 2px;
}

/* 12-MONTH QUICK PILLS */
.cal27-month-pills {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 6px;
  margin-bottom: 24px;
}

.cal27-month-pill {
  padding: 8px 6px;
  border-radius: 10px;
  border: 1px solid #dfd0b3;
  background-color: #ffffff;
  color: #481d29;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  text-align: center;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.cal27-month-pill:hover {
  border-color: #a67c35;
  transform: translateY(-1px);
}

.cal27-month-pill.is-active {
  background-color: #481d29;
  border-color: #481d29;
  color: #f7f2e8;
}

/* LIVE CALENDAR + SPOTLIGHT STAGE */
.cal27-stage {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.15fr);
  gap: 24px;
  align-items: stretch;
  margin-bottom: 30px;
}

.cal27-calendar-box {
  background-color: #ffffff;
  border: 1px solid #e4d6bb;
  border-radius: 18px;
  padding: 20px 22px 22px;
  box-shadow: 0 10px 28px rgba(72, 29, 41, 0.06);
}

.cal27-cal-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.cal27-cal-nav h3 {
  font-size: 1.15rem;
  color: #481d29;
  margin: 0;
}

.cal27-nav-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid #dfd0b3;
  background-color: #faf6ee;
  color: #481d29;
  font-size: 1.25rem;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.cal27-nav-btn:hover {
  background-color: #481d29;
  border-color: #481d29;
  color: #f7f2e8;
}

.cal27-weekdays {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 6px;
  text-align: center;
  margin-bottom: 8px;
}

.cal27-weekdays span {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #8a6424;
  padding: 4px 0;
}

.cal27-days-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 6px;
}

.cal27-day-blank {
  aspect-ratio: 1 / 1;
}

.cal27-day-cell {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: 10px;
  border: 1px solid transparent;
  background-color: #faf8f4;
  color: #6f6267;
  font-size: 0.84rem;
  font-weight: 600;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: default;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.cal27-day-cell.has-event {
  background-color: #f4e6c7;
  border-color: #c9a053;
  color: #481d29;
  font-weight: 800;
  cursor: pointer;
}

.cal27-day-cell.has-event:hover {
  transform: translateY(-1px);
  border-color: #481d29;
}

.cal27-day-cell.is-selected {
  background-color: #481d29;
  border-color: #481d29;
  color: #f7f2e8;
  box-shadow: 0 6px 16px rgba(72, 29, 41, 0.28);
}

.cal27-event-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: #a67c35;
  margin-top: 2px;
}

.cal27-day-cell.is-selected .cal27-event-dot {
  background-color: #f3d28e;
}

/* SPOTLIGHT CARD */
.cal27-spotlight {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(22px, 3vw, 32px);
  border-radius: 18px;
  background: linear-gradient(150deg, #481d29 0%, #34121c 100%);
  border: 1.5px solid rgba(201, 160, 83, 0.55);
  color: #f7f2e8;
  box-shadow: 0 18px 44px rgba(38, 11, 20, 0.22);
}

.cal27-spot-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.cal27-spot-date {
  padding: 5px 13px;
  border-radius: 999px;
  background-color: rgba(232, 202, 137, 0.18);
  border: 1px solid rgba(232, 202, 137, 0.45);
  color: #f3d28e;
  font-size: 0.78rem;
  font-weight: 700;
}

.cal27-spot-cat {
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(247, 242, 232, 0.78);
}

html[lang='km'] .cal27-spot-cat {
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.82rem;
}

.cal27-spotlight h3 {
  font-size: clamp(1.38rem, 2.4vw, 1.92rem);
  color: #ffffff;
  margin: 0 0 12px;
  line-height: 1.26;
}

html[lang='km'] .cal27-spotlight h3 {
  line-height: 1.54;
}

.cal27-spot-desc {
  margin: 0 0 18px;
  font-size: 0.94rem;
  color: rgba(247, 242, 232, 0.9);
  line-height: 1.76;
}

.cal27-spot-meta {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
  padding: 12px 14px;
  border-radius: 12px;
  background-color: rgba(247, 242, 232, 0.08);
  border: 1px solid rgba(232, 202, 137, 0.24);
  margin-bottom: 22px;
  font-size: 0.86rem;
}

.cal27-meta-label {
  color: #e8ca89;
  font-weight: 700;
}

.cal27-spot-meta strong {
  color: #ffffff;
  font-weight: 600;
}

.cal27-spotlight.has-poster {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(136px, 168px);
  align-items: center;
  gap: 20px;
}

.cal27-spot-main {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
}

.cal27-spot-poster {
  display: block;
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  background: #081730;
  box-shadow: 0 14px 32px rgba(10, 4, 8, 0.36);
  transition: transform 0.3s ease;
}

.cal27-spot-poster:hover {
  transform: translateY(-2px) scale(1.02);
}

.cal27-spot-poster img {
  width: 100%;
  height: auto;
  display: block;
}

.cal27-btn-details {
  background: rgba(247, 242, 232, 0.08);
  border: 1px solid rgba(232, 202, 137, 0.5);
  color: #f3dc9f;
}

.cal27-btn-details:hover {
  background: rgba(198, 154, 74, 0.24);
  border-color: #e8ca89;
  color: #fff6e0;
}

@media (max-width: 560px) {
  .cal27-spotlight.has-poster {
    grid-template-columns: 1fr;
  }

  .cal27-spot-poster {
    max-width: 240px;
    margin: 0 auto;
    order: -1;
  }
}

.cal27-spot-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

/* ALL 12 MONTHS OVERVIEW GRID */
.cal27-overview-title {
  font-size: 1.08rem;
  color: #481d29;
  margin: 0 0 14px;
}

.cal27-year-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.cal27-month-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  padding: 14px 15px;
  border-radius: 14px;
  border: 1px solid #e4d6bb;
  background-color: #ffffff;
  cursor: pointer;
  transition: transform 0.22s ease, border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease;
}

.cal27-month-card:hover {
  transform: translateY(-2px);
  border-color: #c59b49;
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.09);
}

.cal27-month-card.is-active {
  background-color: #481d29;
  border-color: #481d29;
  box-shadow: 0 12px 28px rgba(72, 29, 41, 0.22);
}

.cal27-card-date {
  font-size: 0.74rem;
  font-weight: 800;
  color: #8a6424;
  margin-bottom: 5px;
}

.cal27-month-card.is-active .cal27-card-date {
  color: #e8ca89;
}

.cal27-card-title {
  font-size: 0.9rem;
  color: #481d29;
  line-height: 1.38;
  margin-bottom: 6px;
}

.cal27-month-card.is-active .cal27-card-title {
  color: #ffffff;
}

.cal27-card-cat {
  font-size: 0.72rem;
  font-weight: 600;
  color: #6b5b60;
}

.cal27-month-card.is-active .cal27-card-cat {
  color: rgba(247, 242, 232, 0.78);
}

/* RESPONSIVE */
@media (max-width: 1024px) {
  .cal27-month-pills {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }

  .cal27-stage {
    grid-template-columns: 1fr;
  }

  .cal27-year-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .cal27-wrap {
    padding: 18px 14px;
    border-radius: 18px;
  }

  .cal27-month-pills {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .cal27-year-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .cal27-calendar-box {
    padding: 16px 12px;
  }

  .cal27-spot-actions .btn {
    width: 100%;
  }
}
</style>
