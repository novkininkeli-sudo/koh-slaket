import realLotusDinner from '@/assets/images/Food & Beverage/2. LotusPond (done)/LotusPond Restaurant/IMG_0031.webp'
import realLotusFood from '@/assets/images/Food & Beverage/2. LotusPond (done)/LotusPond Restaurant/IMG_4563.webp'
import realWellnessGarden from '@/assets/images/wellness/day-tripper.webp'
import realWellnessOvernight from '@/assets/images/wellness/overnight-reset.webp'
import realRecordingStudio from '@/assets/images/6-Recording Studio/studio2.webp'
import realHarmonyRetreat2027 from '@/assets/images/events/harmony-retreat-2027.webp'
import realBrandLeadership2027 from '@/assets/images/events/brand-leadership-2027.webp'

/**
 * Reusable CMS Content Types: News/Stories, Events (with auto-archival),
 * Testimonials, Media Kit & Central Enquiry Routing System (Brief V2, Sections 8 & 9)
 */

export const newsArticles = [
  {
    slug: 'ministry-of-culture-mou-cultural-promotion',
    category: { en: 'Press & Culture', km: 'សេចក្តីប្រកាស និងវប្បធម៌' },
    type: 'press',
    date: '2025-02-18',
    author: { en: 'Koh Slaket Group Communications', km: 'ផ្នែកទំនាក់ទំនង ក្រុមអាជីវកម្ម កោះស្លាកែត' },
    image: realRecordingStudio,
    title: {
      en: 'Koh Slaket cooperates with Ministry of Culture and Fine Arts to advance Khmer traditions and creative production',
      km: 'កោះស្លាកែតសហការជាមួយក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ ដើម្បីលើកស្ទួយប្រពៃណីខ្មែរ និងផលិតកម្មច្នៃប្រឌិត',
    },
    summary: {
      en: 'A formal MoU supports cultural and artistic promotion, original Khmer music and educational video production, and local creative opportunities.',
      km: 'អនុស្សរណៈសហប្រតិបត្តិការផ្លូវការគាំទ្រការផ្សព្វផ្សាយវប្បធម៌ សិល្បៈ តន្ត្រីខ្មែរដើម និងវីដេអូអប់រំ។',
    },
    body: [
      {
        en: 'Following public coverage on 18 February 2025, Koh Slaket reaffirmed its long-term commitment to preserving Cambodian traditions while creating practical jobs for local creators, musicians and hospitality professionals.',
        km: 'តាមរយៈការចុះផ្សាយនាថ្ងៃទី ១៨ កុម្ភៈ ២០២៥ កោះស្លាកែតបានបញ្ជាក់ពីការប្តេជ្ញាចិត្តរយៈពេលវែងក្នុងការថែរក្សាប្រពៃណីខ្មែរ និងបង្កើតការងារសម្រាប់សិល្បករ និងយុវជនក្នុងស្រុក។',
      },
      {
        en: 'Through Davitra Media and Koh Slaket Studios, collaborative programmes continue to feature Khmer talent in original songs, educational short films and public cultural showcases.',
        km: 'តាមរយៈដាវីត្រា មេឌា និងកោះស្លាកែតស្ទូឌីយោ កម្មវិធីសហការបន្តបង្ហាញទេពកោសល្យខ្មែរក្នុងបទចម្រៀងដើម ភាពយន្តអប់រំខ្លី និងកម្មវិធីវប្បធម៌នានា។',
      },
    ],
    relatedUnit: 'media-entertainment',
  },
  {
    slug: 'six-culinary-destinations-koh-slaket-resort',
    category: { en: 'Destination News', km: 'ព័ត៌មានគោលដៅ' },
    type: 'news',
    date: '2026-11-28',
    author: { en: 'Koh Slaket Lifestyle Resort', km: 'រមណីយដ្ឋាន កោះស្លាកែត' },
    image: realLotusFood,
    title: {
      en: 'Six distinct dining concepts welcome families for breakfast, lunch and dinner in Kien Svay',
      km: 'ភោជនីយដ្ឋានទាំង ៦ ស្វាគមន៍គ្រួសារសម្រាប់អាហារពេលព្រឹក ថ្ងៃត្រង់ និងល្ងាចនៅកៀនស្វាយ',
    },
    summary: {
      en: 'From waterfront coffee at The Shore Café to lotus-pond dining and vibrant pounded salads at Bok Leak Food Court, discover diverse flavours 20 minutes from Phnom Penh.',
      km: 'ចាប់ពីកាហ្វេមាត់ទឹកនៅ The Shore Café ដល់ម្ហូបខ្មែរនៅ Lotus Pond និងបុកលាក់ ស្វែងយល់ពីរសជាតិសម្បូរបែបចម្ងាយប្រមាណ ២០ នាទីពីភ្នំពេញ។',
    },
    body: [
      {
        en: 'Across our 100,000 square meters Kien Svay sanctuary, guests can choose between six culinary spaces — LERTEK, Lotus Pond, The Shore Café, Bok Leak Food Court, Kamping Pouy Ler and Kamping Pouy Krom.',
        km: 'លើផ្ទៃដីប្រមាណ ១០០,០០០ ម៉ែត្រការ៉េ នៅកៀនស្វាយ ភ្ញៀវអាចជ្រើសរើសភោជនីយដ្ឋានទាំង ៦ តាមចំណង់ចំណូលចិត្តសម្រាប់ការជួបជុំគ្រួសារ។',
      },
    ],
    relatedUnit: 'lifestyle-resort',
  },
  {
    slug: 'natural-wellness-sanctuary-and-healthspan-launch',
    category: { en: 'Wellness', km: 'សុខុមាលភាព' },
    type: 'news',
    date: '2026-12-05',
    author: { en: 'Koh Slaket Wellness', km: 'សុខុមាលភាព កោះស្លាកែត' },
    image: realWellnessGarden,
    title: {
      en: 'Koh Slaket Wellness introduces Natural Wellness Sanctuary and Healthspan retreats',
      km: 'សុខុមាលភាព កោះស្លាកែត ណែនាំកម្មវិធីទីសម្រាកក្នុងធម្មជាតិ និងការរស់នៅប្រកបដោយសុខភាពល្អបានយូរ',
    },
    summary: {
      en: 'Combining calm nature, traditional Khmer herbal care and practical daily habits supporting physical wellbeing, emotional balance and more years in good health.',
      km: 'រួមបញ្ចូលធម្មជាតិស្ងប់ស្ងាត់ ឱសថបុរាណខ្មែរ និងទម្លាប់ប្រចាំថ្ងៃដើម្បីសុខភាពផ្លូវកាយ តុល្យភាពផ្លូវចិត្ត និងអាយុវែង។',
    },
    body: [
      {
        en: 'Designed around unhurried time in nature, Koh Slaket Wellness invites individuals, couples and organisations to experience half-day and weekend healthspan programmes.',
        km: 'រចនាឡើងជុំវិញបរិយាកាសធម្មជាតិស្ងប់ស្ងាត់ សុខុមាលភាព កោះស្លាកែត អញ្ជើញបុគ្គល គូស្វាមីភរិយា និងស្ថាប័នចូលរួមកម្មវិធីសម្រាកស្ដារសុខភាព។',
      },
    ],
    relatedUnit: 'wellness',
  },
]

/**
 * Events with automatic archival rule (Brief V2, Section 6 & 11):
 * Any event whose archiveDate is before today leaves Upcoming automatically.
 */
export const eventsList = [
  {
    slug: 'brand-leadership-2027',
    startDate: '2027-01-01',
    endDate: '2027-01-01',
    archiveDate: '2027-12-31',
    isPoster: true,
    dateLabel: {
      en: '2027 · Registration Opens Soon',
      km: 'ឆ្នាំ ២០២៧ · បើកទទួលចុះឈ្មោះឆាប់ៗនេះ',
    },
    statusBadge: {
      en: 'Registration Opens Soon',
      km: 'បើកទទួលចុះឈ្មោះឆាប់ៗនេះ',
    },
    subtitle: {
      en: 'From Khmer Products to Global Brands — Building Cambodian Brands for the World',
      km: 'ពីផលិតផលខ្មែរ ឆ្ពោះទៅកាន់ម៉ាកយីហោសកល — កសាងម៉ាកយីហោកម្ពុជាសម្រាប់ពិភពលោក',
    },
    organiser: {
      en: 'Kou Preng Pret – Harmony Development Center',
      km: 'គូព្រេងព្រឹទ្ធ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា',
    },
    venue: {
      en: 'Koh Slaket Studios',
      km: 'កោះស្លាកែតស្ទូឌីយោ (Koh Slaket Studios)',
    },
    image: realBrandLeadership2027,
    title: {
      en: 'Brand Leadership 2027',
      km: 'ភាពជាអ្នកដឹកនាំម៉ាកយីហោ ២០២៧',
    },
    summary: {
      en: 'From Khmer Products to Global Brands — Building Cambodian Brands for the World. Registration opens soon at Koh Slaket Studios, organized by Kou Preng Pret – Harmony Development Center.',
      km: 'ពីផលិតផលខ្មែរ ឆ្ពោះទៅកាន់ម៉ាកយីហោសកល — កសាងម៉ាកយីហោកម្ពុជាសម្រាប់ពិភពលោក។ បើកទទួលចុះឈ្មោះឆាប់ៗនេះ នៅកោះស្លាកែតស្ទូឌីយោ រៀបចំដោយ គូព្រេងព្រឹទ្ធ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា។',
    },
    body: [
      {
        en: 'Brand Leadership 2027 brings together Cambodian entrepreneurs, founders, creative leaders, and strategic partners around one shared ambition: transforming authentic Khmer products into respected, trusted global brands.',
        km: 'ព្រឹត្តិការណ៍ «ភាពជាអ្នកដឹកនាំម៉ាកយីហោ ២០២៧» ប្រមូលផ្តុំសហគ្រិនខ្មែរ ស្ថាបនិក អ្នកដឹកនាំច្នៃប្រឌិត និងដៃគូយុទ្ធសាស្ត្រ ជុំវិញគោលដៅរួមមួយ គឺការលើកកម្ពស់ផលិតផលខ្មែរឱ្យក្លាយជាម៉ាកយីហោសកលដែលមានទំនុកចិត្ត និងកិត្យានុភាព។',
      },
      {
        en: 'Hosted at Koh Slaket Studios and organized by Kou Preng Pret – Harmony Development Center, this signature 2027 gathering will open registration soon. Submit your early interest now to receive priority schedule announcements and registration updates.',
        km: 'ព្រឹត្តិការណ៍ពិសេសប្រចាំឆ្នាំ ២០២៧ នេះរៀបចំឡើងដោយ គូព្រេងព្រឹទ្ធ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា នៅកោះស្លាកែតស្ទូឌីយោ ហើយនឹងបើកទទួលចុះឈ្មោះឆាប់ៗនេះ។ សូមចុះឈ្មោះចំណាប់អារម្មណ៍ទុកមុន ដើម្បីទទួលបានព័ត៌មានអំពីកាលវិភាគ និងការចុះឈ្មោះមុនគេ។',
      },
    ],
    enquiryType: 'harmony',
  },
  {
    slug: 'new-year-couple-family-harmony-retreat-2027',
    startDate: '2027-01-16',
    endDate: '2027-01-17',
    archiveDate: '2027-01-18',
    organiser: { en: 'KouPrenGPret — Harmony Development Center', km: 'គូព្រេងព្រឹទ្ធ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' },
    venue: { en: 'Harmony Hall & Lakeside Gardens, Koh Slaket', km: 'សាលសុខដុមរមនា និងសួនមាត់ទឹក កោះស្លាកែត' },
    image: realHarmonyRetreat2027,
    title: {
      en: 'New Year Couple & Family Harmony Retreat 2027',
      km: 'កម្មវិធីសម្រាកសុខដុមរមនា ជីវិតគូ និងគ្រួសារ ឆ្នាំថ្មី ២០២៧',
    },
    summary: {
      en: 'A two-day guided retreat helping couples and families reflect on the past year, practise respectful listening and set shared intentions for 2027.',
      km: 'កម្មវិធីសម្រាក ២ ថ្ងៃជួយគូស្វាមីភរិយា និងគ្រួសារហ្វឹកហាត់ការស្តាប់គ្នា និងរៀបចំផែនការជីវិតរួមគ្នាសម្រាប់ឆ្នាំ ២០២៧។',
    },
    enquiryType: 'harmony',
  },
  {
    slug: 'khmer-cultural-lantern-evening-2027',
    startDate: '2027-02-14',
    endDate: '2027-02-14',
    archiveDate: '2027-02-15',
    organiser: { en: 'Koh Slaket Lifestyle Resort & Davitra Media', km: 'រមណីយដ្ឋាន កោះស្លាកែត និង ដាវីត្រា មេឌា' },
    venue: { en: 'Lotus Pond Pavilion, Koh Slaket', km: 'សាលាស្រះឈូក កោះស្លាកែត' },
    image: realLotusDinner,
    title: {
      en: 'Lakeside Lantern Dining & Live Khmer Music Evening',
      km: 'កម្មវិធីអាហារពេលល្ងាចក្រោមពន្លឺចង្កៀង និងតន្ត្រីខ្មែរផ្ទាល់',
    },
    summary: {
      en: 'An intimate evening featuring original live Khmer acoustic music by Davitra Media artists paired with a seasonal dinner by the lotus pond.',
      km: 'រាត្រីដ៏កក់ក្តៅជាមួយការប្រគំតន្ត្រីខ្មែរផ្ទាល់ដោយសិល្បករ ដាវីត្រា មេឌា រួមជាមួយអាហារពេលល្ងាចមាត់ស្រះឈូក។',
    },
    enquiryType: 'restaurant',
  },
  {
    slug: 'past-autumn-wellness-gathering-2026',
    startDate: '2026-10-10',
    endDate: '2026-10-10',
    archiveDate: '2026-10-11',
    organiser: { en: 'Koh Slaket Wellness', km: 'សុខុមាលភាព កោះស្លាកែត' },
    venue: { en: 'Wellness Sanctuary Pavilion', km: 'សាលាសុខុមាលភាព កោះស្លាកែត' },
    image: realWellnessOvernight,
    title: {
      en: 'Autumn Botanical Wellness & Herbal Care Open Day',
      km: 'ទិវាបើកទូលាយសុខុមាលភាព និងឱសថធម្មជាតិ ឆ្នាំ ២០២៦',
    },
    summary: {
      en: 'Archived community event introducing guests to Khmer herbal compresses, quiet breathwork and lakeside restorative habits.',
      km: 'ព្រឹត្តិការណ៍ដែលបានបញ្ចប់ដោយជោគជ័យ ណែនាំភ្ញៀវអំពីការស្អំឱសថបុរាណ និងការថែទាំសុខភាពធម្មជាតិ។',
    },
    enquiryType: 'wellness',
  },
]

export function getUpcomingEvents(referenceDate = new Date()) {
  const todayIso = referenceDate.toISOString().slice(0, 10)
  return eventsList.filter((ev) => ev.archiveDate >= todayIso)
}

export function getArchivedEvents(referenceDate = new Date()) {
  const todayIso = referenceDate.toISOString().slice(0, 10)
  return eventsList.filter((ev) => ev.archiveDate < todayIso)
}

export function getNewsBySlug(slug) {
  return newsArticles.find((a) => a.slug === slug) || null
}

export function getEventBySlug(slug) {
  return eventsList.find((e) => e.slug === slug) || null
}

/**
 * Central Enquiry and Routing System (Brief V2, Section 9 — Exact 9 Enquiry Types)
 */
export const enquiryTypes = [
  {
    slug: 'general',
    label: { en: 'General / Visit Enquiry', km: 'សំណួរទូទៅ / ដំណើរទស្សនកិច្ច' },
    routeTo: { en: 'Group or Guest Relations', km: 'ក្រុមទំនាក់ទំនងសាជីវកម្ម ឬភ្ញៀវ' },
    fields: ['name', 'contact', 'preferredContact', 'date', 'message'],
  },
  {
    slug: 'visit',
    label: { en: 'Plan Your Visit', km: 'រៀបចំដំណើរទស្សនកិច្ច' },
    routeTo: { en: 'Group or Guest Relations', km: 'ក្រុមទំនាក់ទំនងភ្ញៀវ រមណីយដ្ឋាន' },
    fields: ['name', 'contact', 'preferredContact', 'date', 'guests', 'message'],
  },
  {
    slug: 'restaurant',
    label: { en: 'Restaurant Reservation', km: 'កក់តុភោជនីយដ្ឋាន' },
    routeTo: { en: 'Restaurant / Reservations Team', km: 'ក្រុមទទួលការកក់ភោជនីយដ្ឋាន' },
    fields: ['outlet', 'date', 'time', 'guests', 'occasion', 'name', 'contact', 'message'],
  },
  {
    slug: 'wedding',
    label: { en: 'Wedding Consultation', km: 'ពិគ្រោះយោបល់ពិធីមង្គលការ' },
    routeTo: { en: 'Wedding Team', km: 'ក្រុមការងាររៀបចំពិធីមង្គលការ' },
    fields: ['name', 'contact', 'date', 'guests', 'ceremonyType', 'services', 'budget', 'consultationTime', 'message'],
  },
  {
    slug: 'mice',
    label: { en: 'MICE / Corporate Event', km: 'កិច្ចប្រជុំ សន្និសីទ និងកម្មវិធី (MICE)' },
    routeTo: { en: 'Events / MICE Team', km: 'ក្រុមការងាររៀបចំព្រឹត្តិការណ៍ និង MICE' },
    fields: ['organisation', 'eventType', 'date', 'guests', 'layout', 'catering', 'equipment', 'budget', 'name', 'contact', 'message'],
  },
  {
    slug: 'wellness',
    label: { en: 'Wellness Programme / Booking', km: 'កម្មវិធី និងការកក់សុខុមាលភាព' },
    routeTo: { en: 'Wellness Team', km: 'ក្រុមការងារសុខុមាលភាព កោះស្លាកែត' },
    fields: ['programme', 'date', 'guests', 'goals', 'name', 'contact', 'message'],
  },
  {
    slug: 'education',
    label: { en: 'Education / Davitra Institute', km: 'ការអប់រំ / វិទ្យាស្ថាន ដាវីត្រា' },
    routeTo: { en: 'Davitra Institute', km: 'ការិយាល័យសិក្សា វិទ្យាស្ថាន ដាវីត្រា' },
    fields: ['programme', 'participantType', 'guests', 'date', 'name', 'contact', 'message'],
  },
  {
    slug: 'media',
    label: { en: 'Media / Production Project', km: 'គម្រោងផលិតកម្ម និងផ្សព្វផ្សាយ' },
    routeTo: { en: 'Davitra Media', km: 'ក្រុមផលិតកម្ម ដាវីត្រា មេឌា' },
    fields: ['projectType', 'date', 'scope', 'locationNeeds', 'budget', 'name', 'contact', 'message'],
  },
  {
    slug: 'harmony',
    label: { en: 'Harmony Programme (KouPrenGPret)', km: 'កម្មវិធីសុខដុមរមនា (គូព្រេងព្រឹទ្ធ)' },
    routeTo: { en: 'Harmony Development Center', km: 'មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' },
    fields: ['programme', 'participantType', 'date', 'name', 'contact', 'message'],
  },
  {
    slug: 'partnership',
    label: { en: 'Partnership / Investment', km: 'ដៃគូសហការ / ការវិនិយោគ' },
    routeTo: { en: 'Corporate Team', km: 'ក្រុមការងារសាជីវកម្ម និងវិនិយោគ' },
    fields: ['organisation', 'role', 'opportunity', 'name', 'contact', 'message', 'attachment'],
  },
]

export function getEnquiryType(slug) {
  if (slug === 'event') return enquiryTypes.find((e) => e.slug === 'mice')
  return enquiryTypes.find((e) => e.slug === slug) || enquiryTypes[0]
}
