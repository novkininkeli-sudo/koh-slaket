import realDavitraCampus from '@/assets/images/davitra insitute photo/10.webp'
import realWellnessGarden from '@/assets/images/wellness/day-tripper.webp'
import realWellnessBoat from '@/assets/images/wellness/wellness-boat-cruise.webp'
import realCommunityGathering from '@/assets/images/Food & Beverage/6. Kompingpouy Krom (done)/Kamping Pouy/4.webp'
import realKhmerCulture from '@/assets/images/impact/khmer-culture.webp'
import { peopleSkillsHeroImage } from './peopleSkillsData'
import { familyWellbeingHeroImage } from './familyWellbeingData'
import { communityHeroImage } from './communityData'
import { environmentHeroImage } from './environmentData'

/**
 * Reusable CMS Content Types: Programmes/Retreats, Partnerships Gateway,
 * Impact Pillars, About & Leadership Profiles (Brief V2, Sections 4, 5, 7 & 8)
 */

export const programmes = [
  {
    slug: 'healthspan-sanctuary-retreat',
    unitSlug: 'wellness',
    unitName: { en: 'Koh Slaket Wellness', km: 'សុខុមាលភាព កោះស្លាកែត' },
    enquiryType: 'wellness',
    image: '/images/pillar-wellness.jpg',
    title: {
      en: 'Natural Wellness Sanctuary & Healthspan Retreat',
      km: 'កម្មវិធីទីសម្រាកក្នុងធម្មជាតិ និងសុខភាពល្អបានយូរ',
    },
    audience: {
      en: 'Individuals, couples and busy professionals seeking calm restoration and sustainable healthspan habits.',
      km: 'បុគ្គល គូស្វាមីភរិយា និងអ្នកធ្វើការងារដែលស្វែងរកការសម្រាកស្ដារថាមពល និងទម្លាប់សុខភាពល្អយូរអង្វែង។',
    },
    objectives: {
      en: 'Support physical wellbeing, emotional balance and more years in good health through time in nature, herbal care and mindful daily routines.',
      km: 'គាំទ្រសុខភាពផ្លូវកាយ តុល្យភាពផ្លូវចិត្ត និងការរស់នៅប្រកបដោយសុខភាពល្អបានយូរ តាមរយៈធម្មជាតិ និងឱសថបុរាណ។',
    },
    outcomes: [
      { en: 'Lower daily stress through practical breathwork and restorative rest', km: 'កាត់បន្ថយភាពតានតឹងតាមរយៈការហ្វឹកហាត់ដង្ហើម និងការសម្រាកត្រឹមត្រូវ' },
      { en: 'A realistic personal healthspan routine for sleep, movement and nutrition', km: 'ទទួលបានទម្លាប់ថែទាំសុខភាពប្រចាំថ្ងៃសម្រាប់ការគេង ចលនា និងអាហារ' },
      { en: 'Deep physical renewal from traditional Khmer herbal compresses and botanical steam', km: 'ការស្ដារថាមពលរាងកាយដោយការស្អំឱសថបុរាណខ្មែរ និងការឆ្ពុងធម្មជាតិ' },
    ],
    duration: { en: 'Half-Day (4 hrs) · Full-Day · Weekend (2 Days / 1 Night)', km: 'កន្លះថ្ងៃ (៤ ម៉ោង) · ពេញមួយថ្ងៃ · ចុងសប្តាហ៍ (២ ថ្ងៃ ១ យប់)' },
    schedule: { en: 'Available Friday – Sunday & by private group booking', km: 'មានរៀងរាល់ថ្ងៃសុក្រ – អាទិត្យ និងតាមការកក់ឯកជន' },
    facilitator: { en: 'Koh Slaket Wellness Practitioners & Herbal Therapists', km: 'អ្នកជំនាញសុខុមាលភាព និងឱសថបុរាណ កោះស្លាកែត' },
    inclusions: {
      en: 'Herbal welcome infusion, guided breathwork, traditional herbal compress & steam, nourishing lakeside meal and quiet pavilion access.',
      km: 'តែឱសថស្វាគមន៍ ការហ្វឹកហាត់ដង្ហើម ការស្អំឱសថបុរាណ អាហារសុខភាពមាត់ទឹក និងសាលាសម្រាកឯកជន។',
    },
    priceDisplayRule: {
      en: 'Custom package rates shared upon enquiry and confirmed by the Wellness team.',
      km: 'តម្លៃកញ្ចប់កម្មវិធីនឹងផ្តល់ជូនច្បាស់លាស់ដោយក្រុមការងារសុខុមាលភាព។',
    },
    ctaLabel: { en: 'Book or Enquire', km: 'កក់ ឬសាកសួរព័ត៌មាន' },
  },
  {
    slug: 'hospitality-service-excellence',
    unitSlug: 'davitra-institute',
    unitName: { en: 'Davitra Institute', km: 'វិទ្យាស្ថាន ដាវីត្រា' },
    enquiryType: 'education',
    image: '/images/pillar-education.jpg',
    title: {
      en: 'Hospitality, Service & Practical Capability Programme',
      km: 'កម្មវិធីបណ្តុះបណ្តាលបដិសណ្ឋារកិច្ច សេវាកម្ម និងសមត្ថភាពការងារ',
    },
    audience: {
      en: 'Youth learners, hospitality trainees, resort teams and partner organisations across Cambodia.',
      km: 'យុវជន អ្នកហ្វឹកហាត់ផ្នែកបដិសណ្ឋារកិច្ច បុគ្គលិកសេវាកម្ម និងស្ថាប័នដៃគូ។',
    },
    objectives: {
      en: 'Equip participants with applied hospitality standards, Khmer guest-care etiquette, workplace communication and leadership foundations.',
      km: 'ផ្តល់ជំនាញបដិសណ្ឋារកិច្ចជាក់ស្តែង ក្រមសីលធម៌ទទួលភ្ញៀវ ការទំនាក់ទំនងការងារ និងមូលដ្ឋានភាពជាអ្នកដឹកនាំ។',
    },
    outcomes: [
      { en: 'Hands-on proficiency in guest service, F&B operations and event hosting', km: 'ជំនាញជាក់ស្តែងផ្នែកសេវាភ្ញៀវ អាហារដ្ឋាន និងការរៀបចំកម្មវិធី' },
      { en: 'Confidence in bilingual customer communication and workplace teamwork', km: 'ភាពជឿជាក់ក្នុងការទំនាក់ទំនង និងការធ្វើការជាក្រុម' },
      { en: 'Clear pathway toward vocational certificates or Associate Degree progression', km: 'ផ្លូវបន្តទៅសញ្ញាបត្រវិជ្ជាជីវៈ ឬថ្នាក់បរិញ្ញាបត្ររង' },
    ],
    duration: { en: 'Short Course (4–8 Weeks) · Vocational Track · Associate Degree', km: 'វគ្គខ្លី (៤–៨ សប្តាហ៍) · វិជ្ជាជីវៈ · បរិញ្ញាបត្ររង' },
    schedule: { en: 'Quarterly cohorts & customised institutional delivery', km: 'បើកវគ្គរៀងរាល់ត្រីមាស និងបណ្តុះបណ្តាលតាមតម្រូវការស្ថាប័ន' },
    facilitator: { en: 'Davitra Institute Trainers & Senior Hospitality Practitioners', km: 'គ្រូបណ្តុះបណ្តាល វិទ្យាស្ថាន ដាវីត្រា និងអ្នកជំនាញបដិសណ្ឋារកិច្ច' },
    inclusions: {
      en: 'Classroom workshops, live practice inside Koh Slaket Lifestyle Resort venues, learning handbook and completion certificate.',
      km: 'ការសិក្សាក្នុងថ្នាក់ ការអនុវត្តផ្ទាល់នៅរមណីយដ្ឋានកោះស្លាកែត សៀវភៅមេរៀន និងវិញ្ញាបនបត្របញ្ជាក់ការសិក្សា។',
    },
    priceDisplayRule: {
      en: 'Tuition, scholarships and institutional partnership terms are confirmed by Davitra Institute Admissions.',
      km: 'តម្លៃសិក្សា អាហារូបករណ៍ និងលក្ខខណ្ឌសហការ សូមបញ្ជាក់ជាមួយការិយាល័យសិក្សា វិទ្យាស្ថាន ដាវីត្រា។',
    },
    ctaLabel: { en: 'Register or Enquire', km: 'ចុះឈ្មោះ ឬសាកសួរ' },
  },
  {
    slug: 'couple-family-harmony-retreat',
    unitSlug: 'harmony-development',
    unitName: { en: 'Kou Preng Pret — Harmony Development Center', km: 'គូព្រេងព្រឹទ្ធ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' },
    enquiryType: 'harmony',
    image: '/images/pillar-harmony.jpg',
    title: {
      en: 'Couple, Career & Family Harmony Programme',
      km: 'កម្មវិធីអភិវឌ្ឍន៍សុខដុមរមនា ជីវិតគូ អាជីព និងគ្រួសារ',
    },
    audience: {
      en: 'Engaged couples, married partners, parents, working professionals and families.',
      km: 'គូដណ្តឹង គូស្វាមីភរិយា មាតាបិតា បុគ្គលិក និងគ្រួសារ។',
    },
    objectives: {
      en: 'Help participants practise respectful listening, resolve disagreements constructively and align family and career goals together.',
      km: 'ជួយអ្នកចូលរួមហ្វឹកហាត់ការស្តាប់គ្នាដោយការគោរព ដោះស្រាយការខ្វែងគំនិត និងរៀបចំផែនការជីវិតគូ និងគ្រួសាររួមគ្នា។',
    },
    outcomes: [
      { en: 'Practical communication habits couples can name and use at home immediately', km: 'ទម្លាប់ទំនាក់ទំនងជាក់ស្តែងដែលអាចយកទៅប្រើប្រាស់ភ្លាមៗក្នុងគ្រួសារ' },
      { en: 'Shared couple and family planning tools grounded in Cambodian cultural wisdom', km: 'វិធីសាស្ត្ររៀបចំផែនការជីវិតគូ និងគ្រួសារឈរលើតម្លៃវប្បធម៌ខ្មែរ' },
      { en: 'Ongoing peer community and story connection via KouPrengPret.com', km: 'ការតភ្ជាប់សហគមន៍ និងរឿងរ៉ាវពិតតាមរយៈ KouPrengPret.com' },
    ],
    duration: { en: '1-Day Workshop · 2-Day Couple Retreat · Private Coaching', km: 'សិក្ខាសាលា ១ ថ្ងៃ · កម្មវិធីគូ ២ ថ្ងៃ · ការប្រឹក្សាឯកជន' },
    schedule: { en: 'Monthly cohorts at Koh Slaket & private couple sessions', km: 'រៀបចំប្រចាំខែនៅកោះស្លាកែត និងតាមការណាត់ជួបឯកជន' },
    facilitator: { en: 'Kou Preng Pret Facilitators & Coaches (founded by Pich Chetra & Chan Davy)', km: 'គ្រូបង្គោល និងអ្នកប្រឹក្សា គូព្រេងព្រឹទ្ធ' },
    inclusions: {
      en: 'Guided workshop sessions, confidential dialogue workbook, lakeside refreshments and follow-up resources.',
      km: 'វគ្គសិក្ខាសាលា សៀវភៅអនុវត្ត អាហារសម្រន់មាត់ទឹក និងឯកសារតាមដានបន្ថែម។',
    },
    priceDisplayRule: {
      en: 'Programme schedules and registration fees are confirmed privately upon enquiry.',
      km: 'កាលវិភាគ និងតម្លៃចុះឈ្មោះនឹងបញ្ជាក់ជូនដោយផ្ទាល់ និងរក្សាការសម្ងាត់។',
    },
    ctaLabel: { en: 'Enquire About Programme', km: 'សាកសួរអំពីកម្មវិធី' },
  },
]

/**
 * Partner & Stakeholder Gateway (Brief V2, Pages 4–5 — Exact 7 Stakeholder Sectors)
 */
export const partnershipSectors = [
  {
    slug: 'education',
    stakeholder: { en: 'Education Partner', km: 'ដៃគូអប់រំ' },
    linkedUnitSlug: 'davitra-institute',
    linkedUnitName: { en: 'Davitra Institute', km: 'វិទ្យាស្ថាន ដាវីត្រា' },
    summary: {
      en: 'Partner with Davitra Institute on hospitality training, vocational curricula, youth capability building and institutional workshops.',
      km: 'សហការជាមួយវិទ្យាស្ថាន ដាវីត្រា លើការបណ្តុះបណ្តាលបដិសណ្ឋារកិច្ច វិជ្ជាជីវៈ និងការអភិវឌ្ឍសមត្ថភាពយុវជន។',
    },
    details: [
      { en: 'Institution profile & live-resort training environment', km: 'ប្រវត្តិវិទ្យាស្ថាន និងបរិយាកាសហ្វឹកហាត់ជាក់ស្តែងក្នុងរមណីយដ្ឋាន' },
      { en: 'Training areas: hospitality, service, leadership & vocational skills', km: 'ជំនាញបណ្តុះបណ្តាល៖ បដិសណ្ឋារកិច្ច សេវាកម្ម ភាពជាអ្នកដឹកនាំ និងវិជ្ជាជីវៈ' },
      { en: 'Delivery models for schools, NGOs, employers and sponsored cohorts', km: 'ទម្រង់សហការសម្រាប់សាលារៀន អង្គការ ក្រុមហ៊ុន និងវគ្គឧបត្ថម្ភ' },
    ],
  },
  {
    slug: 'corporate',
    stakeholder: { en: 'Hospitality & Tourism Partner', km: 'ដៃគូបដិសណ្ឋារកិច្ច និងទេសចរណ៍' },
    linkedUnitSlug: 'lifestyle-resort',
    linkedUnitName: { en: 'Koh Slaket Lifestyle Resort', km: 'រមណីយដ្ឋាន កោះស្លាកែត' },
    summary: {
      en: 'Destination collaborations with travel agencies, corporate MICE organisers, event planners and tourism operators.',
      km: 'កិច្ចសហការជាមួយភ្នាក់ងារទេសចរណ៍ ក្រុមហ៊ុនរៀបចំសន្និសីទ (MICE) និងអ្នករៀបចំកម្មវិធី។',
    },
    details: [
      { en: '100,000 square meters Kien Svay destination approx. 20 minutes from Phnom Penh', km: 'គោលដៅទំហំប្រមាណ ១០០,០០០ ម៉ែត្រការ៉េ នៅកៀនស្វាយ ចម្ងាយប្រមាណ ២០ នាទីពីភ្នំពេញ' },
      { en: 'Six dining brands, Harmony Hall, floating huts and cultural attractions', km: 'ភោជនីយដ្ឋានទាំង ៦ សាលសុខដុមរមនា ខ្ចូសលើទឹក និងសកម្មភាពវប្បធម៌' },
      { en: 'Group tour packages, corporate retreat rates and seasonal co-marketing', km: 'កញ្ចប់ទេសចរណ៍ជាក្រុម តម្លៃសម្រាប់ស្ថាប័ន និងការផ្សព្វផ្សាយរួមគ្នា' },
    ],
  },
  {
    slug: 'production',
    stakeholder: { en: 'Media & Creative Partner', km: 'ដៃគូផលិតកម្ម និងច្នៃប្រឌិត' },
    linkedUnitSlug: 'media-entertainment',
    linkedUnitName: { en: 'Davitra Media / Koh Slaket Studios', km: 'ដាវីត្រា មេឌា / កោះស្លាកែតស្ទូឌីយោ' },
    summary: {
      en: 'Co-produce Cambodian films, original music, cultural campaigns and location shoots with Davitra Media and Koh Slaket Studios.',
      km: 'សហផលិតភាពយន្ត បទចម្រៀងដើម យុទ្ធនាការវប្បធម៌ និងការថតនៅកោះស្លាកែតស្ទូឌីយោ។',
    },
    details: [
      { en: 'Full audio-visual production, songwriting, recording and casting capability', km: 'សមត្ថភាពផលិតភាពយន្ត តន្ត្រី ការថតសំឡេង និងការជ្រើសរើសសិល្បករ' },
      { en: 'Authentic Khmer architectural sets & lakeside locations (est. 2020)', km: 'ទីតាំងថតស្ថាបត្យកម្មខ្មែរពិតប្រាកដ និងទេសភាពមាត់ទឹក (បង្កើតឆ្នាំ ២០២០)' },
      { en: 'Cultural storytelling co-productions and brand content partnerships', km: 'កិច្ចសហការផលិតមាតិកាវប្បធម៌ និងមាតិកាសម្រាប់ម៉ាកយីហោ' },
    ],
  },
  {
    slug: 'wellness',
    stakeholder: { en: 'Wellness Partner', km: 'ដៃគូសុខុមាលភាព' },
    linkedUnitSlug: 'wellness',
    linkedUnitName: { en: 'Koh Slaket Wellness', km: 'សុខុមាលភាព កោះស្លាកែត' },
    summary: {
      en: 'Natural Wellness Sanctuary and Healthspan — collaborate on retreats, practitioner residencies and natural wellbeing products.',
      km: 'ទីសម្រាកក្នុងធម្មជាតិ និងការរស់នៅប្រកបដោយសុខភាពល្អបានយូរ — សហការលើកម្មវិធីសម្រាក អ្នកជំនាញ និងផលិតផលសុខុមាលភាព។',
    },
    details: [
      { en: 'Shared vision around natural wellness and sustainable healthspan', km: 'ចក្ខុវិស័យរួមផ្តោតលើសុខុមាលភាពធម្មជាតិ និងសុខភាពល្អបានយូរ' },
      { en: 'Visiting practitioner residencies and corporate wellbeing retreats', km: 'កម្មវិធីសហការជាមួយអ្នកជំនាញសុខភាព និងកម្មវិធីសុខុមាលភាពស្ថាប័ន' },
      { en: 'Botanical product development and local herbal supplier partnerships', km: 'ការអភិវឌ្ឍផលិតផលឱសថធម្មជាតិ និងការគាំទ្រអ្នកផ្គត់ផ្គង់ក្នុងស្រុក' },
    ],
  },
  {
    slug: 'social-impact',
    stakeholder: { en: 'Family-Development Partner', km: 'ដៃគូអភិវឌ្ឍន៍គ្រួសារ និងសង្គម' },
    linkedUnitSlug: 'harmony-development',
    linkedUnitName: { en: 'Kou Preng Pret — Harmony Development Center', km: 'គូព្រេងព្រឹទ្ធ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' },
    summary: {
      en: 'Partner with Kou Preng Pret to expand couple, career and family wellbeing programmes and positive community storytelling.',
      km: 'សហការជាមួយគូព្រេងព្រឹទ្ធ ដើម្បីពង្រីកកម្មវិធីអប់រំជីវិតគូ គ្រួសារ និងការផ្សព្វផ្សាយអំពើល្អក្នុងសង្គម។',
    },
    details: [
      { en: 'Established January 2023 at Koh Slaket by Pich Chetra and Chan Davy', km: 'បង្កើតឡើងក្នុងខែមករា ឆ្នាំ ២០២៣ នៅកោះស្លាកែត ដោយលោក ពេជ្រ ចិត្រា និងលោកស្រី ចាន់ ដាវី' },
      { en: 'Applied couple, career and family training and retreat model', km: 'គំរូកម្មវិធីបណ្តុះបណ្តាល និងសម្រាកសម្រាប់ជីវិតគូ អាជីព និងគ្រួសារ' },
      { en: 'Community sponsorship and workplace family-harmony workshops', km: 'ការឧបត្ថម្ភសហគមន៍ និងសិក្ខាសាលាសុខដុមរមនាសម្រាប់បុគ្គលិកក្រុមហ៊ុន' },
    ],
  },
  {
    slug: 'investment',
    stakeholder: { en: 'Investor', km: 'វិនិយោគិន' },
    linkedUnitSlug: 'lifestyle-resort',
    linkedUnitName: { en: 'Koh Slaket Group', km: 'ក្រុមអាជីវកម្ម កោះស្លាកែត' },
    summary: {
      en: 'Explore strategic investment across Koh Slaket Group’s five-unit Cambodian lifestyle, hospitality, wellness, education and media portfolio.',
      km: 'ស្វែងយល់ពីឱកាសវិនិយោគយុទ្ធសាស្ត្រលើអង្គភាពអាជីវកម្មទាំង ៥ របស់ក្រុមអាជីវកម្មកោះស្លាកែត។',
    },
    details: [
      { en: 'Integrated five-unit ecosystem anchored by 100,000 square meters flagship destination', km: 'ប្រព័ន្ធអង្គភាពអាជីវកម្មទាំង ៥ ដែលមានគោលដៅធំទំហំ ១០០,០០០ ម៉ែត្រការ៉េ' },
      { en: 'Clear governance, verified indicators and phased destination expansion', km: 'អភិបាលកិច្ចច្បាស់លាស់ និងផែនការពង្រីកគោលដៅជាដំណាក់កាល' },
      { en: 'Confidential executive briefing and site-visit arrangement on request', km: 'ការណាត់ជួបបង្ហាញព័ត៌មានសម្ងាត់ និងទស្សនកិច្ចទីតាំងផ្ទាល់' },
    ],
  },
  {
    slug: 'government-culture',
    stakeholder: { en: 'Government, NGO & Cultural Stakeholder', km: 'ស្ថាប័នរដ្ឋាភិបាល អង្គការ និងវប្បធម៌' },
    linkedUnitSlug: 'media-entertainment',
    linkedUnitName: { en: 'Koh Slaket Group Impact & Culture', km: 'ផលជះ និងវប្បធម៌ កោះស្លាកែត' },
    summary: {
      en: 'Formal institutional cooperation preserving Khmer culture, creating local skills, supporting families and hosting cultural events.',
      km: 'កិច្ចសហប្រតិបត្តិការផ្លូវការក្នុងការលើកតម្កើងវប្បធម៌ខ្មែរ កសាងជំនាញក្នុងស្រុក និងគាំទ្រសហគមន៍។',
    },
    details: [
      { en: 'Public MoU cooperation with the Ministry of Culture and Fine Arts (Feb 2025)', km: 'អនុស្សរណៈសហប្រតិបត្តិការជាមួយក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ (កុម្ភៈ ២០២៥)' },
      { en: 'Local employment, creative talent support and cultural preservation events', km: 'ការបង្កើតការងារក្នុងស្រុក គាំទ្រសិល្បករ និងរៀបចំព្រឹត្តិការណ៍វប្បធម៌' },
      { en: 'Formal protocol contact channel for ministries, embassies and NGOs', km: 'បណ្តាញទំនាក់ទំនងផ្លូវការសម្រាប់ក្រសួង ស្ថានទូត និងអង្គការដៃគូ' },
    ],
  },
]

export const impactPillars = [
  {
    slug: 'culture',
    title: { en: 'Khmer Culture', km: 'វប្បធម៌ខ្មែរ' },
    summary: {
      en: 'Keeping Khmer architecture, cuisine, music, film and living traditions visible and respected across generations.',
      km: 'លើកតម្កើងស្ថាបត្យកម្ម ម្ហូបអាហារ តន្ត្រី ភាពយន្ត និងប្រពៃណីខ្មែរឱ្យនៅរស់រវើកឆ្លងកាត់គ្រប់ជំនាន់។',
    },
    detail: {
      en: 'Through Koh Slaket Studios, Davitra Media, resort cultural programming and our February 2025 MoU with the Ministry of Culture and Fine Arts, we celebrate Cambodian artists and traditional crafts with authentic credit and care.',
      km: 'តាមរយៈកោះស្លាកែតស្ទូឌីយោ ដាវីត្រា មេឌា និងអនុស្សរណៈជាមួយក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ (កុម្ភៈ ២០២៥) យើងលើកស្ទួយសិល្បករ និងសិប្បកម្មខ្មែរប្រកបដោយការគោរព។',
    },
    image: realKhmerCulture,
    heroPosition: 'center 62%',
  },
  {
    slug: 'people-skills',
    title: { en: 'People & Skills', km: 'ធនធានមនុស្ស និងជំនាញ' },
    summary: {
      en: 'Creating sustainable local livelihoods and practical training pathways in hospitality, media and leadership.',
      km: 'បង្កើតឱកាសការងារក្នុងស្រុកប្រកបដោយចីរភាព និងការបណ្តុះបណ្តាលជំនាញបដិសណ្ឋារកិច្ច និងប្រព័ន្ធផ្សព្វផ្សាយ។',
    },
    detail: {
      en: 'Davitra Institute pairs structured training with hands-on mentoring across our operating venues so local staff, young creators and suppliers build lasting careers.',
      km: 'វិទ្យាស្ថាន ដាវីត្រា ភ្ជាប់ការបណ្តុះបណ្តាលជាមួយការអនុវត្តផ្ទាល់ ដើម្បីឱ្យយុវជន បុគ្គលិក និងអ្នកផ្គត់ផ្គង់ក្នុងស្រុកមានអាជីពរឹងមាំ។',
    },
    image: peopleSkillsHeroImage || realDavitraCampus,
    heroPosition: 'center 24%',
  },
  {
    slug: 'family-wellbeing',
    title: { en: 'Family Wellbeing', km: 'សុខុមាលភាពគ្រួសារ' },
    summary: {
      en: 'Supporting stronger couples, purposeful careers and harmonious homes through Kou Preng Pret and Koh Slaket Wellness.',
      km: 'គាំទ្រជីវិតគូដ៏រឹងមាំ អាជីពប្រកបដោយគោលដៅ និងសុខដុមរមនាគ្រួសារតាមរយៈគូព្រេងព្រឹទ្ធ និងសុខុមាលភាព កោះស្លាកែត។',
    },
    detail: {
      en: 'From marriage-support workshops paired with weddings to healthspan habits and real family stories shared since January 2023, family harmony lies at the centre of our purpose.',
      km: 'ចាប់ពីសិក្ខាសាលាគាំទ្រជីវិតអាពាហ៍ពិពាហ៍ រហូតដល់ទម្លាប់សុខភាពល្អ និងការចែករំលែករឿងរ៉ាវគ្រួសារពិត សុខដុមរមនាគ្រួសារគឺជាបេះដូងនៃបេសកកម្មយើង។',
    },
    image: familyWellbeingHeroImage || realWellnessBoat,
    heroPosition: 'center 14%',
  },
  {
    slug: 'community',
    title: { en: 'Community', km: 'សហគមន៍' },
    summary: {
      en: 'Recognising positive social actions and creating welcoming public gathering places in Kien Svay and beyond.',
      km: 'លើកទឹកចិត្តអំពើល្អក្នុងសង្គម និងបង្កើតទីកន្លែងជួបជុំដ៏កក់ក្តៅនៅស្រុកកៀនស្វាយ និងទូទាំងប្រទេស។',
    },
    detail: {
      en: 'We partner with local farmers, artisans, schools and community organisations so the growth of Koh Slaket directly benefits surrounding families in Kandal province.',
      km: 'យើងសហការជាមួយកសិករ សិប្បករ សាលារៀន និងសហគមន៍មូលដ្ឋាន ដើម្បីឱ្យការរីកចម្រើនរបស់កោះស្លាកែតផ្តល់ប្រយោជន៍ដល់គ្រួសារក្នុងខេត្តកណ្តាល។',
    },
    image: communityHeroImage || realCommunityGathering,
    heroPosition: 'center 46%',
  },
  {
    slug: 'environment',
    title: { en: 'Environment', km: 'បរិស្ថាន' },
    summary: {
      en: 'Stewarding 100,000 square meters of waterways, lotus ponds, shaded trees and low-rise natural timber architecture.',
      km: 'ថែរក្សាផ្ទៃដីធម្មជាតិ ១០០,០០០ ម៉ែត្រការ៉េ ផ្ទៃទឹក ស្រះឈូក ដើមឈើបៃតង និងស្ថាបត្យកម្មឈើជិតស្និទ្ធធម្មជាតិ។',
    },
    detail: {
      en: 'Our site design prioritises green canopy, natural ventilation, open water gardens and responsible waste and water stewardship across every venue.',
      km: 'ការរចនាទីតាំងផ្តោតលើគម្របបៃតង ខ្យល់ធម្មជាតិ សួនទឹកបើកទូលាយ និងការគ្រប់គ្រងបរិស្ថានប្រកបដោយការទទួលខុសត្រូវ។',
    },
    image: environmentHeroImage || realWellnessGarden,
    heroPosition: 'center 60%',
  },
]

export const aboutContent = {
  story: {
    eyebrow: { en: 'Our Story', km: 'ប្រវត្តិរបស់យើង' },
    title: {
      en: 'The Story of Koh Slaket Studios',
      km: 'សាវតាកោះស្លាកែតស្ទូឌីយោ',
    },
    videoUrl: 'https://www.facebook.com/reel/1855042635513670/',
    videoShareUrl: 'https://www.facebook.com/share/v/1FJDLpYEyv/',
    paragraphs: [
      {
        en: 'Our journey began with the inspirational story of "Koh Slaket," a name deeply revered in the community as a symbol of peace and happiness. Protected by celestial guardians, Koh Slaket represents a sanctuary where joy thrives. Inspired by the rich history of the ancient Khmer Empire and a deep respect for its traditions, our founders embarked on a transformative journey in 2020. Their vision turned a vast stretch of undeveloped mudland into a 100,000-square-meter paradise, blending culture and nature seamlessly.',
        km: 'ដំណើររឿងរបស់កោះស្លាកែតស្ទូឌីយោចាប់ផ្តើមពីការដំណាលតគ្នាពីឈ្មោះ "កោះស្លាកែត" ដែលប្រជាជនរស់នៅក្នុងតំបន់នេះតែងតែពោលដំណាលបន្តគ្នាថា "កោះស្លាកែត" ជាទីតាំងស្ងប់សុខ។ ដោយបានចងចាំជាប់ក្នុងចិត្តពីការពោលដំណាលគ្នានេះ ហើយស្របជាមួយនិងការស្រលាញ់ និងគោរពនូវវប្បធម៌ ប្រពៃណី និងអរិយធម៌ខ្មែរដែលមានភាពរុងរឿងតាំងពីសម័យអង្គរមកនោះ ក្នុងឆ្នាំ២០២០ ស្ថាបនិករបស់កោះស្លាកែតស្ទូឌីយោ ក៏បានប្រែក្លាយទីតាំងមួយ ដែលធ្លាប់ជាទីតាំងពុំទាន់មានការអភិវឌ្ឍន៍ទៅជាស្ទូឌីយោបែបវប្បធម៌ និងធម្មជាតិដែលសង់លើផ្ទៃដីចំនួន១០ហិកតា។',
      },
    ],
  },
  vision: {
    en: 'To become a leading Cambodian business group that enriches lives, preserves and advances Khmer cultural values, and contributes to harmonious families and communities.',
    km: 'ក្លាយជាក្រុមអាជីវកម្មខ្មែរឈានមុខ ដែលលើកកម្ពស់គុណភាពជីវិត អភិរក្ស និងបន្តគុណតម្លៃវប្បធម៌ខ្មែរ ព្រមទាំងកសាងគ្រួសារ និងសង្គមប្រកបដោយសុខដុមរមនា។',
  },
  mission: {
    en: 'We integrate hospitality, culture, nature, education, wellness, media, and family development to create meaningful experiences, develop human potential, promote Khmer identity, and deliver sustainable value for our guests, employees, partners, families, and communities.',
    km: 'យើងរួមបញ្ចូលបដិសណ្ឋារកិច្ច វប្បធម៌ ធម្មជាតិ ការអប់រំ សុខុមាលភាព ប្រព័ន្ធផ្សព្វផ្សាយ និងការអភិវឌ្ឍគ្រួសារ ដើម្បីបង្កើតបទពិសោធន៍ប្រកបដោយអត្ថន័យ អភិវឌ្ឍសមត្ថភាពមនុស្ស លើកកម្ពស់អត្តសញ្ញាណខ្មែរ និងបង្កើតគុណតម្លៃប្រកបដោយចីរភាពសម្រាប់អតិថិជន បុគ្គលិក ដៃគូ គ្រួសារ និងសហគមន៍។',
  },
  values: [
    {
      num: { en: '01', km: '១' },
      title: { en: 'Khmer Cultural Pride', km: 'មោទនភាពវប្បធម៌ខ្មែរ' },
      desc: {
        en: 'We respect, preserve, and promote Khmer identity, traditions, arts, and values.',
        km: 'យើងគោរព អភិរក្ស និងផ្សព្វផ្សាយអត្តសញ្ញាណ ប្រពៃណី សិល្បៈ និងគុណតម្លៃខ្មែរ។',
      },
    },
    {
      num: { en: '02', km: '២' },
      title: { en: 'Integrity and Trust', km: 'សុចរិតភាព និងទំនុកចិត្ត' },
      desc: {
        en: 'We act with honesty, transparency, accountability, and sound judgment.',
        km: 'យើងប្រកាន់ខ្ជាប់ភាពស្មោះត្រង់ តម្លាភាព ការទទួលខុសត្រូវ និងធ្វើអ្វីដែលត្រឹមត្រូវ។',
      },
    },
    {
      num: { en: '03', km: '៣' },
      title: { en: 'Genuine Care and Hospitality', km: 'ការយកចិត្តទុកដាក់ និងបដិសណ្ឋារកិច្ច' },
      desc: {
        en: 'We serve people with warmth, respect, civility, and genuine care.',
        km: 'យើងបម្រើមនុស្សដោយភាពកក់ក្តៅ ការគោរព សុជីវធម៌ និងការយកចិត្តទុកដាក់ពីចិត្ត។',
      },
    },
    {
      num: { en: '04', km: '៤' },
      title: { en: 'Learning and Human Development', km: 'ការរៀនសូត្រ និងអភិវឌ្ឍមនុស្ស' },
      desc: {
        en: 'We develop knowledge, skills, ethics, leadership, and professional capability.',
        km: 'យើងបន្តអភិវឌ្ឍចំណេះដឹង ជំនាញ សីលធម៌ ភាពជាអ្នកដឹកនាំ និងសមត្ថភាពវិជ្ជាជីវៈ។',
      },
    },
    {
      num: { en: '05', km: '៥' },
      title: { en: 'Creativity and Innovation', km: 'ភាពច្នៃប្រឌិត និងនវានុវត្តន៍' },
      desc: {
        en: 'We connect Khmer culture with contemporary needs through new ideas and experiences.',
        km: 'យើងបង្កើតគំនិត និងបទពិសោធន៍ថ្មីៗ ដោយភ្ជាប់វប្បធម៌ខ្មែរជាមួយតម្រូវការរបស់សង្គមសម័យថ្មី។',
      },
    },
    {
      num: { en: '06', km: '៦' },
      title: { en: 'Wellbeing and Harmony', km: 'សុខុមាលភាព និងសុខដុមរមនា' },
      desc: {
        en: 'We promote physical, mental, emotional, relational, and lifestyle balance.',
        km: 'យើងលើកកម្ពស់តុល្យភាពផ្លូវកាយ ផ្លូវចិត្ត អារម្មណ៍ ទំនាក់ទំនង និងជីវភាពរស់នៅ។',
      },
    },
    {
      num: { en: '07', km: '៧' },
      title: { en: 'Sustainability and Social Responsibility', km: 'ចីរភាព និងទំនួលខុសត្រូវសង្គម' },
      desc: {
        en: 'We pursue growth that benefits people, culture, the environment, and communities over the long term.',
        km: 'យើងបង្កើតកំណើនដែលផ្តល់ផលប្រយោជន៍រយៈពេលវែងដល់មនុស្ស វប្បធម៌ បរិស្ថាន និងសហគមន៍។',
      },
    },
  ],
  corporateDirection: {
    eyebrow: { en: 'KOH SLAKET GROUP', km: 'KOH SLAKET GROUP' },
    title: {
      en: 'Vision, Mission, Core Values and Goals',
      km: 'ចក្ខុវិស័យ បេសកកម្ម គុណតម្លៃស្នូល និងគោលដៅ',
    },
    subtitle: {
      en: 'Corporate Direction for Five Strategic Business Units',
      km: 'ទិសដៅរួមសម្រាប់អង្គភាពអាជីវកម្មយុទ្ធសាស្ត្រទាំងប្រាំ',
    },
    pillars: [
      { en: 'Culture', km: 'វប្បធម៌' },
      { en: 'Nature', km: 'ធម្មជាតិ' },
      { en: 'Knowledge', km: 'ចំណេះដឹង' },
      { en: 'Wellbeing', km: 'សុខុមាលភាព' },
      { en: 'Creativity', km: 'ភាពច្នៃប្រឌិត' },
      { en: 'Harmony', km: 'សុខដុមរមនា' },
    ],
    introduction: {
      title: { en: 'Introduction', km: 'សេចក្តីផ្តើម' },
      body: {
        en: 'This document defines the shared direction of Koh Slaket Group based on the Group’s history, actual activities, and achievements. It aligns five strategic business units around one purpose: enriching lives, advancing Khmer values, and contributing to a harmonious society.',
        km: 'ឯកសារនេះកំណត់ទិសដៅរួមរបស់ Koh Slaket Group ដោយផ្អែកលើប្រវត្តិ សកម្មភាព និងសមិទ្ធផលជាក់ស្តែងរបស់ក្រុមហ៊ុន។ វាភ្ជាប់អង្គភាពអាជីវកម្មយុទ្ធសាស្ត្រទាំងប្រាំ ក្រោមគោលបំណងតែមួយ គឺលើកកម្ពស់គុណភាពជីវិត ផ្សព្វផ្សាយគុណតម្លៃខ្មែរ និងកសាងសង្គមប្រកបដោយសុខដុមរមនា។',
      },
    },
    foundation: {
      title: { en: 'Foundation of the Corporate Direction', km: 'មូលដ្ឋាននៃទិសដៅរួម' },
      columns: {
        unit: { en: 'Strategic Business Unit', km: 'អង្គភាពអាជីវកម្មយុទ្ធសាស្ត្រ' },
        direction: { en: 'Established Direction and Activities', km: 'ទិសដៅ និងសកម្មភាពជាក់ស្តែង' },
      },
      rows: [
        {
          unit: 'Koh Slaket Lifestyle Resort',
          direction: {
            en: 'Culture, nature, hospitality, events, and diverse culinary experiences.',
            km: 'វប្បធម៌ ធម្មជាតិ បដិសណ្ឋារកិច្ច ព្រឹត្តិការណ៍ និងបទពិសោធន៍ម្ហូបអាហារចម្រុះ។',
          },
        },
        {
          unit: 'Davitra Institute',
          direction: {
            en: 'Education, training, professional skills, ethics, and leadership.',
            km: 'ការអប់រំ ការបណ្តុះបណ្តាល ជំនាញ សីលធម៌ និងភាពជាអ្នកដឹកនាំ។',
          },
        },
        {
          unit: 'Koh Slaket Wellness',
          direction: {
            en: 'Natural Wellness Sanctuary and Healthspan',
            km: 'ទីសម្រាកក្នុងធម្មជាតិ និងការរស់នៅប្រកបដោយសុខភាពល្អបានយូរ',
          },
        },
        {
          unit: 'Davitra Media',
          direction: {
            en: 'Music, film, educational content, entertainment, and Khmer identity.',
            km: 'តន្ត្រី ភាពយន្ត មាតិកាអប់រំ ការកម្សាន្ត និងការផ្សព្វផ្សាយអត្តសញ្ញាណខ្មែរ។',
          },
        },
        {
          unit: 'Kou Preng Pret and Harmony Development Center',
          direction: {
            en: 'Stronger couples, families, careers, and communities.',
            km: 'ការពង្រឹងគូស្វាមីភរិយា គ្រួសារ អាជីព និងសហគមន៍។',
          },
        },
      ],
    },
    brandEssence: {
      title: { en: 'Brand Essence', km: 'ស្នូលអត្តសញ្ញាណ' },
      text: {
        en: 'Enriching Lives in Harmony',
        km: 'លើកកម្ពស់ជីវិតក្នុងសុខដុមរមនា',
      },
    },
    overallGoal: {
      title: { en: 'Overall Corporate Goal', km: 'គោលដៅរួមរបស់ក្រុមហ៊ុន' },
      text: {
        en: 'To build Koh Slaket Group into a trusted and sustainable Cambodian business ecosystem that creates economic, social, cultural, and human value for present and future generations.',
        km: 'កសាង Koh Slaket Group ឱ្យក្លាយជាប្រព័ន្ធអាជីវកម្មខ្មែរដែលមានទំនុកចិត្ត មានការរីកចម្រើនប្រកបដោយចីរភាព និងបង្កើតគុណតម្លៃសេដ្ឋកិច្ច សង្គម វប្បធម៌ និងធនធានមនុស្សសម្រាប់មនុស្សជំនាន់បច្ចុប្បន្ន និងអនាគត។',
      },
    },
    strategicGoalsTitle: {
      en: 'Five Strategic Goals',
      km: 'គោលដៅយុទ្ធសាស្ត្រទាំងប្រាំ',
    },
    strategicGoals: [
      {
        code: { en: 'Goal 1', km: 'គោលដៅទី១' },
        title: {
          en: 'Hospitality and Tourism Innovation',
          km: 'នវានុវត្តន៍បដិសណ្ឋារកិច្ច និងទេសចរណ៍',
        },
        body: {
          en: 'Develop Koh Slaket Lifestyle Resort as a leading lifestyle and cultural tourism destination integrating culture, nature, diverse culinary experiences, events, recreation, and warm hospitality.',
          km: 'អភិវឌ្ឍ Koh Slaket Lifestyle Resort ឱ្យក្លាយជាគោលដៅរបៀបរស់នៅ និងទេសចរណ៍វប្បធម៌ឈានមុខ ដែលរួមបញ្ចូលវប្បធម៌ ធម្មជាតិ បទពិសោធន៍ម្ហូបអាហារចម្រុះ ព្រឹត្តិការណ៍ ការកម្សាន្ត និងសេវាកម្មប្រកបដោយភាពកក់ក្តៅ។',
        },
      },
      {
        code: { en: 'Goal 2', km: 'គោលដៅទី២' },
        title: {
          en: 'Education and Human Development',
          km: 'ការអប់រំ និងអភិវឌ្ឍធនធានមនុស្ស',
        },
        body: {
          en: 'Develop Davitra Institute to provide practical education and training that strengthens knowledge, professional skills, ethics, leadership, and employment opportunities.',
          km: 'អភិវឌ្ឍ Davitra Institute ឱ្យផ្តល់ការអប់រំ និងការបណ្តុះបណ្តាលដែលអាចអនុវត្តបាន ដើម្បីពង្រឹងចំណេះដឹង ជំនាញវិជ្ជាជីវៈ សីលធម៌ ភាពជាអ្នកដឹកនាំ និងឱកាសការងារ។',
        },
      },
      {
        code: { en: 'Goal 3', km: 'គោលដៅទី៣' },
        title: {
          en: 'Natural Wellness Sanctuary and Healthspan',
          km: 'ទីសម្រាកក្នុងធម្មជាតិ និងការរស់នៅប្រកបដោយសុខភាពល្អបានយូរ',
        },
        body: {
          en: 'Develop Koh Slaket as a natural wellness sanctuary where guests can unwind by the lotus pond, under the trees and in floating huts. We encourage daily habits that support a longer healthspan, the years of life spent in good health.',
          km: 'អភិវឌ្ឍកោះស្លាកែតឱ្យក្លាយជាទីសម្រាកលំហែកាយ និងចិត្តក្នុងបរិយាកាសធម្មជាតិ ក្បែរស្រះឈូក ក្រោមម្លប់ឈើ និងតាមខ្យូសលើទឹក។ យើងលើកទឹកចិត្តភ្ញៀវឱ្យប្រកាន់យកទម្លាប់ប្រចាំថ្ងៃដែលជួយឱ្យពួកគេរស់នៅដោយមានសុខភាពល្អបានយូរ។',
        },
        offerings: {
          heading: {
            en: 'Proposed wellness offerings',
            km: 'ប្រភេទផលិតផល និងសេវាសម្រាប់ពិចារណា',
          },
          primary: {
            en: 'Detox Programmes',
            km: 'កម្មវិធីឌីថុក',
          },
          items: [
            { en: 'Health Assessment', km: 'ការវាយតម្លៃសុខភាព' },
            { en: 'Oral Products', km: 'ផលិតផលសម្រាប់ទទួលទាន' },
            { en: 'Treatment Packages', km: 'កញ្ចប់សេវាព្យាបាល' },
            { en: 'Cellular Therapy', km: 'ការព្យាបាលដោយកោសិកា' },
          ],
          note: {
            en: 'Confirm availability, location and provider before publication. Medical services require appropriate licensing and a doctor’s assessment.',
            km: 'មុនផ្សព្វផ្សាយ ត្រូវបញ្ជាក់សេវាដែលមានពិត ទីតាំង និងអ្នកផ្តល់សេវា។ សេវាវេជ្ជសាស្ត្រតម្រូវឱ្យមានអាជ្ញាបណ្ណពាក់ព័ន្ធ និងការវាយតម្លៃពីវេជ្ជបណ្ឌិត។',
          },
        },
      },
      {
        code: { en: 'Goal 4', km: 'គោលដៅទី៤' },
        title: {
          en: 'Media Culture and Creative Content',
          km: 'ប្រព័ន្ធផ្សព្វផ្សាយ វប្បធម៌ និងមាតិកាច្នៃប្រឌិត',
        },
        body: {
          en: 'Develop Davitra Media to produce quality music, film, and educational content that expresses Khmer identity, communicates positive messages, and advances the creative sector.',
          km: 'អភិវឌ្ឍ Davitra Media ដើម្បីផលិតតន្ត្រី ភាពយន្ត និងមាតិកាអប់រំដែលមានគុណភាព បង្ហាញអត្តសញ្ញាណខ្មែរ ផ្សព្វផ្សាយសារវិជ្ជមាន និងជំរុញឧស្សាហកម្មច្នៃប្រឌិត។',
        },
      },
      {
        code: { en: 'Goal 5', km: 'គោលដៅទី៥' },
        title: {
          en: 'Harmony and Family Development',
          km: 'សុខដុមរមនា និងការអភិវឌ្ឍគ្រួសារ',
        },
        body: {
          en: 'Strengthen Kou Preng Pret and Harmony Development Center as platforms for developing couples, families, careers, and communities through education, counselling, training, role-model programmes, and support networks.',
          km: 'ពង្រឹង Kou Preng Pret និង Harmony Development Center ឱ្យក្លាយជាវេទិកាអភិវឌ្ឍគូស្វាមីភរិយា គ្រួសារ អាជីព និងសហគមន៍ តាមរយៈការអប់រំ ការប្រឹក្សា ការបណ្តុះបណ្តាល កម្មវិធីគំរូ និងបណ្តាញគាំទ្រ។',
        },
      },
    ],
    strategicAlignment: {
      title: { en: 'Strategic Alignment Summary', km: 'ការតម្រឹមទិសដៅអង្គភាព' },
      intro: {
        en: 'The five business units have distinct roles but operate as one mutually supporting ecosystem. Hospitality creates experiences, education develops people, wellness supports balance, media creates and communicates meaningful content, and the Harmony Center strengthens relationships, families, and communities.',
        km: 'អង្គភាពទាំងប្រាំមានតួនាទីខុសគ្នា ប៉ុន្តែធ្វើការគាំទ្រគ្នាក្នុងប្រព័ន្ធតែមួយ។ បដិសណ្ឋារកិច្ចបង្កើតបទពិសោធន៍ ការអប់រំអភិវឌ្ឍមនុស្ស សុខុមាលភាពបង្កើតតុល្យភាព ប្រព័ន្ធផ្សព្វផ្សាយបង្កើត និងផ្សព្វផ្សាយសារ ខណៈ Harmony Center ពង្រឹងទំនាក់ទំនង គ្រួសារ និងសហគមន៍។',
      },
      columns: {
        unit: { en: 'Business Unit', km: 'អង្គភាពអាជីវកម្ម' },
        contribution: { en: 'Primary Contribution', km: 'ការរួមចំណែកចម្បង' },
        outcome: { en: 'Shared Group Outcome', km: 'លទ្ធផលរួមរបស់ក្រុមហ៊ុន' },
      },
      rows: [
        {
          unit: 'Lifestyle Resort',
          contribution: {
            en: 'Meaningful guest experiences',
            km: 'បទពិសោធន៍ប្រកបដោយអត្ថន័យសម្រាប់ភ្ញៀវ',
          },
          outcome: {
            en: 'Quality of life and cultural pride',
            km: 'គុណភាពជីវិត និងមោទនភាពវប្បធម៌',
          },
        },
        {
          unit: 'Davitra Institute',
          contribution: {
            en: 'Knowledge and human capability',
            km: 'ចំណេះដឹង និងសមត្ថភាពមនុស្ស',
          },
          outcome: {
            en: 'Competent and ethical people',
            km: 'ធនធានមនុស្សមានសមត្ថភាព និងសីលធម៌',
          },
        },
        {
          unit: 'Koh Slaket Wellness',
          contribution: {
            en: 'Natural Wellness Sanctuary and Healthspan',
            km: 'ទីសម្រាកក្នុងធម្មជាតិ និងការរស់នៅប្រកបដោយសុខភាពល្អបានយូរ',
          },
          outcome: {
            en: 'Personal and family wellbeing',
            km: 'សុខុមាលភាពបុគ្គល និងគ្រួសារ',
          },
        },
        {
          unit: 'Davitra Media',
          contribution: {
            en: 'Creative and cultural content',
            km: 'មាតិកាច្នៃប្រឌិត និងវប្បធម៌',
          },
          outcome: {
            en: 'Positive social influence',
            km: 'ឥទ្ធិពលវិជ្ជមានក្នុងសង្គម',
          },
        },
        {
          unit: 'Kou Preng Pret and HDC',
          contribution: {
            en: 'Couple family and community development',
            km: 'ការអភិវឌ្ឍគូស្វាមីភរិយា គ្រួសារ និងសហគមន៍',
          },
          outcome: {
            en: 'Harmony and social resilience',
            km: 'សុខដុមរមនា និងភាពរឹងមាំនៃសង្គម',
          },
        },
      ],
    },
    closingDirectionTitle: {
      en: 'Corporate Direction',
      km: 'ទិសដៅរួម',
    },
  },
  foundersMessage: {
    quote: {
      en: 'We built Koh Slaket as a welcoming Cambodian sanctuary where families can share a meal in nature, young people can build real skills, artists can tell Khmer stories, and couples can grow together in harmony.',
      km: 'យើងបានបង្កើតកោះស្លាកែតជាទីកន្លែងដ៏កក់ក្តៅសម្រាប់គ្រួសារខ្មែរជួបជុំក្នុងធម្មជាតិ យុវជនអភិវឌ្ឍជំនាញពិតប្រាកដ សិល្បករនិទានរឿងរ៉ាវខ្មែរ និងគូស្វាមីភរិយារីកចម្រើនរួមគ្នាប្រកបដោយសុខដុមរមនា។',
    },
  },
  teamProfiles: [
    {
      id: 'pich-chetra',
      initials: 'PC',
      name: { en: 'Mr. PICH CHETRA', km: 'លោក ពេជ្រ ចិត្រា' },
      role: { en: 'Founder', km: 'ស្ថាបនិក' },
      unit: null,
      bioHeading: { en: 'Professional Biography', km: 'ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' },
      businessFocus: {
        en: 'Business Focus: Hospitality & Tourism Innovation | Wellness | Education | Film, Media & Entertainment',
        km: 'វិស័យអាជីវកម្ម៖ នវានុវត្តន៍ផ្នែកបដិសណ្ឋារកិច្ច និងទេសចរណ៍ | សុខុមាលភាព | ការអប់រំ | ភាពយន្ត ប្រព័ន្ធផ្សព្វផ្សាយ និងការកម្សាន្ត',
      },
      bioParagraphs: [
        {
          en: 'Mr. Pich Chetra is a Cambodian entrepreneur, producer, advocate and host with more than 30 years of professional experience spanning hospitality, corporate leadership, brand management and development, and the creative industries. His work connects business innovation with Khmer cultural preservation, education and the advancement of harmonious couples, families and communities.',
          km: 'លោក ពេជ្រ ចិត្រា ជាសហគ្រិន ផលិតករ អ្នកជំរុញការអភិវឌ្ឍសង្គម និងពិធីករជនជាតិខ្មែរ ដែលមានបទពិសោធន៍វិជ្ជាជីវៈជាង ៣០ ឆ្នាំ ក្នុងវិស័យបដិសណ្ឋារកិច្ច ការដឹកនាំសាជីវកម្ម ការគ្រប់គ្រង និងអភិវឌ្ឍម៉ាកយីហោ ព្រមទាំងឧស្សាហកម្មច្នៃប្រឌិត។ ការងាររបស់លោកផ្សារភ្ជាប់នវានុវត្តន៍អាជីវកម្មជាមួយការអភិរក្សវប្បធម៌ខ្មែរ ការអប់រំ និងការលើកកម្ពស់សុខដុមរមនារបស់គូស្វាមីភរិយា អាជីព គ្រួសារ និងសហគមន៍។',
        },
        {
          en: 'As Chairman of Koh Slaket Studios, he guides the destination’s strategic development around its positioning, “Blending Culture, Nature and Diverse Culinary Experiences.” His entrepreneurial portfolio includes Koh Slaket Studios Co.,Ltd., Davitra Cambodia, Davitra Media, Davitra Institute, the Shop&Luck e-commerce platform and KonPheek, a movie and music application. His business interests extend across tourism, wellness, education and digital entertainment.',
          km: 'ក្នុងតួនាទីជាប្រធានក្រុមប្រឹក្សាភិបាលនៃ Koh Slaket Studios លោកដឹកនាំយុទ្ធសាស្ត្រអភិវឌ្ឍន៍គោលដៅនេះ ក្រោមគោលជំហរម៉ាកយីហោ «ការរួមបញ្ចូលវប្បធម៌ ធម្មជាតិ និងបទពិសោធន៍ម្ហូបអាហារដ៏សម្បូរបែប»។ អាជីវកម្មរបស់លោករួមមានក្រុមហ៊ុនកោះស្លាកែត ស្ទូឌីយោ ឯ.ក ក្រុមហ៊ុន ដាវីត្រា, ផលិតកម្មចម្រៀង ដាវីត្រា មីឌា, វិទ្យាស្ថាន ដាវីត្រា, ប្រព័ន្ធពាណិជ្ជកម្មអេឡិចត្រូនិក Shop&Luck និងកម្មវិធីភាពយន្ត និងតន្ត្រី Kon Pheek។ វិស័យអាជីវកម្មដែលលោកផ្តោតលើ រួមមានទេសចរណ៍ សុខុមាលភាព ការអប់រំ និងការកម្សាន្តឌីជីថល។',
        },
      ],
      photo: null,
    },
    {
      id: 'chan-davy',
      initials: 'CD',
      name: { en: 'Mrs. CHAN DAVY', km: 'លោកស្រី ច័ន្ទ ដាវី' },
      role: { en: 'Co-Founder & President', km: 'សហស្ថាបនិក និងអគ្គនាយិកា' },
      unit: null,
      bioHeading: { en: 'Professional Biography', km: 'ជីវប្រវត្តិសង្ខេប' },
      businessFocus: {
        en: 'Professional Focus: Corporate Leadership | Business Development | Media | Hospitality & Entrepreneurship',
        km: 'វិស័យជំនាញ និងបទពិសោធន៍៖ ការដឹកនាំសាជីវកម្ម | ការអភិវឌ្ឍអាជីវកម្ម | ប្រព័ន្ធផ្សព្វផ្សាយ | បដិសណ្ឋារកិច្ច និងសហគ្រិនភាព',
      },
      bioParagraphs: [
        {
          en: 'Mrs. Chan Davy is an accomplished Cambodian entrepreneur and executive leader with more than 30 years of professional experience spanning corporate leadership, business development, media, hospitality, and entrepreneurship.',
          km: 'លោកស្រី ច័ន្ទ ដាវី គឺជាសហគ្រិន និងថ្នាក់ដឹកនាំប្រតិបត្តិជនជាតិខ្មែរ ដែលមានបទពិសោធន៍វិជ្ជាជីវៈជាង ៣០ឆ្នាំ លើវិស័យគ្រប់គ្រងសាជីវកម្ម អភិវឌ្ឍន៍អាជីវកម្ម ប្រព័ន្ធផ្សព្វផ្សាយ បដិសណ្ឋារកិច្ច និងសហគ្រិនភាព។',
        },
        {
          en: 'She holds a Master’s Degree in Business Management, complemented by extensive professional experience and international training, providing a strong foundation for her leadership, entrepreneurship, and commitment to lifelong learning.',
          km: 'លោកស្រីទទួលបាន សញ្ញាបត្រថ្នាក់អនុបណ្ឌិតផ្នែកគ្រប់គ្រងអាជីវកម្ម ព្រមទាំងបានឆ្លងកាត់បទពិសោធន៍ការងារ និងការបណ្តុះបណ្តាលអន្តរជាតិជាច្រើន ដែលបានក្លាយជាមូលដ្ឋានដ៏រឹងមាំសម្រាប់ភាពជាអ្នកដឹកនាំ សហគ្រិនភាព និងការបន្តសិក្សាអភិវឌ្ឍសមត្ថភាពពេញមួយជីវិត។',
        },
        {
          en: 'Throughout her distinguished career, Davy has built extensive experience in the media industry, holding senior commercial and executive leadership positions with prominent English-language newspapers in Cambodia, including The Cambodia Daily, The Phnom Penh Post, and Khmer Times. Her professional expertise spans commercial management, business development, strategic marketing, corporate leadership, and executive operations.',
          km: 'ក្នុងដំណើរអាជីពរបស់លោកស្រី លោកស្រីមានបទពិសោធន៍យ៉ាងទូលំទូលាយក្នុងវិស័យប្រព័ន្ធផ្សព្វផ្សាយ ដោយធ្លាប់បានទទួលតំណែងជាន់ខ្ពស់ផ្នែកពាណិជ្ជកម្ម និងការគ្រប់គ្រងប្រតិបត្តិ នៅតាមស្ថាប័នសារព័ត៌មានភាសាអង់គ្លេសល្បីៗក្នុងប្រទេសកម្ពុជា រួមមាន The Cambodia Daily, The Phnom Penh Post និង Khmer Times។ ជំនាញវិជ្ជាជីវៈរបស់លោកស្រីគ្របដណ្តប់លើការគ្រប់គ្រងពាណិជ្ជកម្ម ការអភិវឌ្ឍអាជីវកម្ម យុទ្ធសាស្ត្រទីផ្សារ ភាពជាអ្នកដឹកនាំសាជីវកម្ម និងការគ្រប់គ្រងប្រតិបត្តិការ។',
        },
      ],
      photo: null,
    },
  ],
  milestones: [
    {
      year: '2020',
      title: { en: 'Koh Slaket Studios Established', km: 'បង្កើតកោះស្លាកែតស្ទូឌីយោ' },
      detail: {
        en: 'The creative and 100,000 square meters lakeside destination foundation opened in Kien Svay, Kandal.',
        km: 'ចាប់ផ្ដើមអភិវឌ្ឍន៍គោលដៅច្នៃប្រឌិត និងធម្មជាតិលើផ្ទៃដីប្រមាណ ១០០,០០០ ម៉ែត្រការ៉េ នៅស្រុកកៀនស្វាយ ខេត្តកណ្តាល។',
      },
    },
    {
      year: 'Jan 2023',
      title: { en: 'Kou Preng Pret Launched at Koh Slaket', km: 'សម្ពោធ គូព្រេងព្រឹទ្ធ នៅកោះស្លាកែត' },
      detail: {
        en: 'Founded by Pich Chetra and Chan Davy to share real couple and family stories and strengthen Cambodian families.',
        km: 'បង្កើតឡើងដោយលោក ពេជ្រ ចិត្រា និងលោកស្រី ចាន់ ដាវី ដើម្បីចែករំលែករឿងរ៉ាវពិត និងពង្រឹងគ្រួសារខ្មែរ។',
      },
    },
    {
      year: 'Feb 2025',
      title: { en: 'MoU with Ministry of Culture and Fine Arts', km: 'អនុស្សរណៈជាមួយក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ' },
      detail: {
        en: 'Formal cooperation supporting cultural and artistic promotion, original content production and Khmer traditions.',
        km: 'កិច្ចសហប្រតិបត្តិការផ្លូវការក្នុងការលើកស្ទួយវប្បធម៌ សិល្បៈ ការផលិតមាតិកា និងប្រពៃណីខ្មែរ។',
      },
    },
    {
      year: '2026',
      title: { en: 'Unified Five-Unit Koh Slaket Group Architecture', km: 'រចនាសម្ព័ន្ធក្រុមអាជីវកម្ម កោះស្លាកែត ទាំង ៥ អង្គភាព' },
      detail: {
        en: 'Bringing Lifestyle Resort, Koh Slaket Wellness, Davitra Institute, Davitra Media and Harmony Development Center together under one bilingual digital gateway.',
        km: 'ប្រមូលផ្តុំអង្គភាពអាជីវកម្មទាំង ៥ ក្រោមដំបូលគេហទំព័រសាជីវកម្ម ២ ភាសាតែមួយ។',
      },
    },
  ],
  recognition: [
    {
      title: { en: 'Ministry of Culture and Fine Arts Cooperation (2025)', km: 'កិច្ចសហប្រតិបត្តិការជាមួយក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ (២០២៥)' },
      source: { en: 'Reported in Phnom Penh Post, 18 February 2025', km: 'ផ្សព្វផ្សាយដោយ Phnom Penh Post ថ្ងៃទី ១៨ កុម្ភៈ ២០២៥' },
      summary: {
        en: 'Formal Memorandum of Understanding advancing Khmer cultural promotion, original music, educational video and local creative employment.',
        km: 'អនុស្សរណៈយោគយល់គ្នាលើកស្ទួយវប្បធម៌ខ្មែរ បទចម្រៀងដើម វីដេអូអប់រំ និងការបង្កើតការងារផ្នែកច្នៃប្រឌិត។',
      },
    },
    {
      title: { en: 'Community Recognition through Kou Preng Pret', km: 'ការទទួលស្គាល់ពីសហគមន៍តាមរយៈ គូព្រេងព្រឹទ្ធ' },
      source: { en: 'Koh Slaket Group Community Records', km: 'កំណត់ត្រាសហគមន៍ ក្រុមអាជីវកម្ម កោះស្លាកែត' },
      summary: {
        en: 'Recognising positive actions and supporting thousands of Cambodian couples and families through authentic stories and workshops.',
        km: 'លើកទឹកចិត្តអំពើល្អ និងគាំទ្រគូស្វាមីភរិយា និងគ្រួសារខ្មែរតាមរយៈរឿងរ៉ាវពិត និងសិក្ខាសាលា។',
      },
    },
  ],
}

export function getProgrammeBySlug(slug) {
  return programmes.find((p) => p.slug === slug) || null
}
