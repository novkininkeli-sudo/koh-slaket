import { mediaAssets } from './globalSettings'
import { realDiningMedia } from './diningAndVenues'
import { realExperienceCovers } from './resortExperiencesMedia'
import { davitraInstituteContent, davitraPhotos } from './davitraInstituteContent'
import { davitraMediaAssets } from './davitraMediaContent'
import lifestyleResortHero from '@/assets/images/lifestyle-resort/pavilion-garden-hero.webp'
import lifestyleResortCourtyard from '@/assets/images/lifestyle-resort/pavilion-courtyard-hero.webp'
import logoLifestyleResort from '@/assets/images/lifestyle-resort/koh-slaket-lifestyle-resort-logo.webp'
import logoWellnessHero from '@/assets/images/wellness/koh-slaket-wellness-hero-logo.webp'
import logoDavitraMediaNew from '@/assets/images/media-entertainment/logo-davitra-media.webp'
import logoKohSlaketStudiosNew from '@/assets/images/media-entertainment/logo-koh-slaket-studios.webp'

/**
 * Five Mandatory Business Units (Brief V2, Sections 2 & 7)
 * Every unit uses the exact same 8-module page structure:
 * 1. Hero  2. Overview  3. Services (3-6 cards)  4. Featured Experiences
 * 5. Proof  6. Gallery  7. Related Content  8. Contact (preselected enquiry type)
 */
export const businessUnits = [
  {
    slug: 'lifestyle-resort',
    unitNumber: '01',
    accentColor: '#481D29',
    logo: logoLifestyleResort,
    heroLogoPosition: 'left',
    name: {
      en: 'Koh Slaket Lifestyle Resort',
      km: 'រមណីយដ្ឋាន កោះស្លាកែត',
    },
    shortName: {
      en: 'Lifestyle Resort',
      km: 'រមណីយដ្ឋាន',
    },
    descriptor: {
      en: 'Blending Culture, Nature and Diverse Culinary Experiences.',
      km: 'រួមបញ្ចូលវប្បធម៌ ធម្មជាតិ និងបទពិសោធន៍ម្ហូបអាហារដ៏សម្បូរបែប។',
    },
    benefitSummary: {
      en: 'Hospitality, tourism, destination dining, weddings, MICE, leisure and accommodation on 100,000 square meters in Kien Svay, Kandal.',
      km: 'បដិសណ្ឋារកិច្ច ទេសចរណ៍ ភោជនីយដ្ឋាន ពិធីមង្គលការ MICE ការកម្សាន្ត និងការស្នាក់នៅលើផ្ទៃដីប្រមាណ ១០០,០០០ ម៉ែត្រការ៉េ នៅស្រុកកៀនស្វាយ។',
    },
    ctaLabel: {
      en: 'Plan Your Visit',
      km: 'រៀបចំដំណើរទស្សនកិច្ច',
    },
    enquiryType: 'visit',
    enquiryOwner: {
      en: 'Resort Guest Relations & Events Team',
      km: 'ក្រុមការងារទំនាក់ទំនងភ្ញៀវ និងរៀបចំកម្មវិធីរមណីយដ្ឋាន',
    },
    hero: {
      image: lifestyleResortHero,
      alt: {
        en: 'Traditional Khmer wooden pavilion surrounded by lush tropical gardens at Koh Slaket Lifestyle Resort',
        km: 'សាលាឈើប្រពៃណីខ្មែរហ៊ុមព័ទ្ធដោយសួនផ្កាធម្មជាតិនៅរមណីយដ្ឋាន កោះស្លាកែត',
      },
      valueProp: {
        en: 'A 100,000 square meters Cambodian lakeside destination in Kien Svay — 20 minutes from Phnom Penh — where families dine, couples celebrate and teams gather in nature.',
        km: 'គោលដៅធម្មជាតិមាត់ទឹកលើផ្ទៃដីប្រមាណ ១០០,០០០ ម៉ែត្រការ៉េ នៅស្រុកកៀនស្វាយ ចម្ងាយប្រមាណ ២០ នាទីពីភ្នំពេញ សម្រាប់គ្រួសារ គូស្វាមីភរិយា និងស្ថាប័ន។',
      },
    },
    overview: {
      purpose: {
        en: 'Koh Slaket Lifestyle Resort serves as the flagship physical destination of Koh Slaket Group — welcoming local families, dining guests, wedding couples and corporate organisations into tranquil Khmer architecture and water gardens.',
        km: 'រមណីយដ្ឋាន កោះស្លាកែត គឺជាគោលដៅធំរបស់ក្រុមអាជីវកម្មកោះស្លាកែត ដែលស្វាគមន៍គ្រួសារ ភ្ញៀវអាហារដ្ឋាន គូស្វាមីភរិយា និងក្រុមហ៊ុនក្នុងបរិយាកាសស្ថាបត្យកម្មខ្មែរ និងសួនទឹក។',
      },
      audiences: {
        en: 'Families & leisure visitors, dining guests, wedding couples, and corporate MICE organisers.',
        km: 'គ្រួសារ និងភ្ញៀវទេសចរ ភ្ញៀវភោជនីយដ្ឋាន គូមង្គលការ និងស្ថាប័នរៀបចំសន្និសីទ។',
      },
      groupRole: {
        en: 'Flagship destination anchoring hospitality, dining, celebrations, recreation and stays across the Group ecosystem.',
        km: 'គោលដៅធំដែលតភ្ជាប់សេវាបដិសណ្ឋារកិច្ច ម្ហូបអាហារ ពិធីមង្គលការ ការកម្សាន្ត និងការស្នាក់នៅ។',
      },
      differentiator: {
        en: 'Six distinct Khmer and European dining outlets, floating huts, authentic Khmer cultural settings and marriage-support wedding value under one roof.',
        km: 'ភោជនីយដ្ឋានទាំង ៦ ខ្ចូសលើទឹក ស្ថាបត្យកម្មវប្បធម៌ខ្មែរពិតប្រាកដ និងកម្មវិធីគាំទ្រជីវិតអាពាហ៍ពិពាហ៍ក្នុងទីតាំងតែមួយ។',
      },
    },
    services: [
      {
        code: '01',
        title: { en: 'Six Dining Brands', km: 'ភោជនីយដ្ឋាន និងកាហ្វេទាំង ៦' },
        description: {
          en: 'LERTEK, Lotus Pond Wellness Restaurant, The Shore Café, Bok Leak, Kamping Pouy LER and Kamping Pouy KROM serving breakfast, lunch and dinner.',
          km: 'LERTEK, ភោជនីយដ្ឋានស្រះឈូក, The Shore Café, បុកល័ក្ត, កំពីងពួយលើ និងកំពីងពួយក្រោម បម្រើអាហារពេលព្រឹក ថ្ងៃត្រង់ និងល្ងាច។',
        },
        to: '/experiences/dining',
      },
      {
        code: '02',
        title: { en: 'Weddings & Celebrations', km: 'ពិធីមង្គលការ និងការប្រារព្ធពិធី' },
        description: {
          en: 'Traditional Khmer weddings, micro weddings, pre-wedding shoots and marriage-support value paired with Kou Preng Pret.',
          km: 'ពិធីមង្គលការប្រពៃណីខ្មែរ ពិធីខ្នាតតូច ការថតរូប Pre-wedding និងការគាំទ្រជីវិតអាពាហ៍ពិពាហ៍។',
        },
        to: '/experiences/weddings',
      },
      {
        code: '03',
        title: { en: 'MICE & Corporate Events', km: 'កិច្ចប្រជុំ សន្និសីទ និងកម្មវិធី (MICE)' },
        description: {
          en: 'Meetings, conferences, incentives, executive retreats, ceremonies and private gatherings with lakeside catering.',
          km: 'កិច្ចប្រជុំ សន្និសីទ កម្មវិធីលើកទឹកចិត្ត និងការជួបជុំស្ថាប័នជាមួយសេវាអាហារមាត់ទឹក។',
        },
        to: '/experiences/mice-events',
      },
      {
        code: '04',
        title: { en: 'Floating Huts & Stays', km: 'ខ្ចូសលើទឹក និងការស្នាក់នៅ' },
        description: {
          en: 'Lakeside accommodation, shaded floating huts and quiet garden rooms designed for unhurried family rest.',
          km: 'កន្លែងស្នាក់នៅមាត់ទឹក ខ្ចូសលើទឹក និងបន្ទប់សួនច្បារសម្រាប់ការសម្រាកលំហែគ្រួសារ។',
        },
        to: '/experiences/stays',
      },
      {
        code: '05',
        title: { en: 'Recreation & Retails', km: 'ការកម្សាន្ត និងហាងទំនិញ' },
        description: {
          en: 'Open lawns, waterside cycling, family leisure spaces, C & C Mart and Romdoul Malis Rout Cambodian craft boutique.',
          km: 'ទីធ្លាបៃតង ជិះកង់មាត់ទឹក សកម្មភាពគ្រួសារ ហាង C & C Mart និង Romdoul Malis Rout។',
        },
        to: '/experiences/recreation',
      },
      {
        code: '06',
        title: { en: 'Cultural Experiences', km: 'បទពិសោធន៍វប្បធម៌ខ្មែរ' },
        description: {
          en: 'Traditional Khmer costume photography, cooking classes, live performances and seasonal cultural gatherings.',
          km: 'ការថតរូបឈុតប្រពៃណីខ្មែរ វគ្គចម្អិនម្ហូប ការសម្តែងសិល្បៈ និងពិធីវប្បធម៌តាមរដូវកាល។',
        },
        to: '/experiences/cultural-experiences',
      },
    ],
    featuredExperiences: [
      {
        title: { en: 'Lotus Pond Wellness Restaurant', km: 'ភោជនីយដ្ឋានស្រះឈូក' },
        meta: { en: 'Wellness Dining', km: 'អាហារសុខុមាលភាព' },
        image: realDiningMedia.lotusPond,
        to: '/dining/lotus-pond',
      },
      {
        title: { en: 'Sala Sokdom', km: 'សាលសុខុដុម (Sala Sokdom)' },
        meta: {
          en: 'Indoor Multipurpose Event Hall · Up to 200 Guests',
          km: 'សាលកម្មវិធីក្នុងអគារ · ដល់ ២០០ នាក់',
        },
        image: realDiningMedia.harmonyHall,
        to: '/venues/harmony-hall',
      },
      {
        title: { en: 'The Shore Café', km: 'The Shore Café' },
        meta: { en: 'Waterfront Café & Fast-Casual Dining', km: 'កាហ្វេមាត់ទឹក និងអាហាររហ័ស' },
        image: realDiningMedia.shoreCafe,
        to: '/dining/the-shore-cafe',
      },
    ],
    proof: [
      { value: '~100,000 square meters', label: { en: 'Lakeside nature & cultural grounds in Kien Svay', km: 'ផ្ទៃដីធម្មជាតិ និងវប្បធម៌នៅកៀនស្វាយ' } },
      { value: '6', label: { en: 'Distinct culinary outlets across the resort', km: 'ភោជនីយដ្ឋាន និងកាហ្វេទាំង ៦' } },
      { value: '~20 min', label: { en: 'Approximate travel time from Phnom Penh', km: 'ចម្ងាយប្រមាណ ២០ នាទីពីភ្នំពេញ' } },
      { value: '2020', label: { en: 'Destination foundation established', km: 'ឆ្នាំចាប់ផ្ដើមអភិវឌ្ឍន៍គោលដៅ' } },
    ],
    gallery: [
      { image: lifestyleResortCourtyard, caption: { en: 'Traditional Khmer wooden pavilion and heritage courtyard at Koh Slaket Lifestyle Resort', km: 'សាលាឈើប្រពៃណីខ្មែរ និងទីធ្លាស្វាគមន៍នៅរមណីយដ្ឋាន កោះស្លាកែត' } },
      { image: realDiningMedia.lotusPondAerial, caption: { en: 'Lakeside pavilions and lotus waters at Koh Slaket', km: 'សាលាឈើមាត់ទឹក និងស្រះឈូកកោះស្លាកែត' } },
      { image: realDiningMedia.shoreCafe, caption: { en: 'The Shore Café warm timber interior', km: 'បរិយាកាសកក់ក្តៅនៅ The Shore Café' } },
      { image: realDiningMedia.kampingLer, caption: { en: 'Kamping Pouy Ler waterside dining pavilion', km: 'សាលាអាហារមាត់ទឹក កំពីងពួយលើ' } },
      { image: realDiningMedia.kampingKrom, caption: { en: 'Kamping Pouy Krom floating huts', km: 'ខ្ចូសលើផ្ទៃទឹក កំពីងពួយក្រោម' } },
    ],
    relatedUnits: ['wellness', 'harmony-development', 'media-entertainment'],
  },

  {
    slug: 'wellness',
    unitNumber: '02',
    accentColor: '#481D29',
    logo: logoWellnessHero,
    heroLogoPosition: 'left',
    name: {
      en: 'Koh Slaket Wellness',
      km: 'សុខុមាលភាព កោះស្លាកែត',
    },
    shortName: {
      en: 'Wellness',
      km: 'សុខុមាលភាព',
    },
    /* MANDATORY EXACT POSITIONING (Brief V2, Page 8) */
    descriptor: {
      en: 'Natural Wellness Sanctuary and Healthspan',
      km: 'ទីសម្រាកក្នុងធម្មជាតិ និងការរស់នៅប្រកបដោយសុខភាពល្អបានយូរ។',
    },
    benefitSummary: {
      en: 'Natural Wellness Sanctuary and Healthspan — retreats, restorative experiences and daily habits supporting more years in good health.',
      km: 'ទីសម្រាកក្នុងធម្មជាតិ និងការរស់នៅប្រកបដោយសុខភាពល្អបានយូរ — កម្មវិធីសម្រាកស្ដារសុខភាព ឱសថធម្មជាតិ និងទម្លាប់ល្អប្រចាំថ្ងៃ។',
    },
    ctaLabel: {
      en: 'Explore Wellness',
      km: 'ស្វែងយល់ពីសុខុមាលភាព',
    },
    enquiryType: 'wellness',
    enquiryOwner: {
      en: 'Koh Slaket Wellness Sanctuary Team',
      km: 'ក្រុមការងារសុខុមាលភាព កោះស្លាកែត',
    },
    hero: {
      image: realExperienceCovers.wellnessDayTripper,
      alt: {
        en: 'Koh Slaket Wellness botanical garden sanctuary',
        km: 'សួនរុក្ខជាតិសុខុមាលភាព កោះស្លាកែត',
      },
      valueProp: {
        en: 'Natural Wellness Sanctuary and Healthspan — helping guests cultivate physical wellbeing, emotional balance and more years in good health through time in nature and restorative daily habits.',
        km: 'ទីសម្រាកក្នុងធម្មជាតិ និងការរស់នៅប្រកបដោយសុខភាពល្អបានយូរ — ជួយឱ្យភ្ញៀវថែទាំសុខភាពផ្លូវកាយ តុល្យភាពផ្លូវចិត្ត និងអាយុវែងប្រកបដោយសុខភាពល្អ។',
      },
    },
    overview: {
      purpose: {
        en: 'Koh Slaket Wellness brings together calm natural environments, traditional Khmer botanical wisdom and practical healthspan habits so guests leave with sustainable routines for everyday living.',
        km: 'សុខុមាលភាព កោះស្លាកែត រួមបញ្ចូលបរិយាកាសធម្មជាតិស្ងប់ស្ងាត់ ប្រាជ្ញាឱសថបុរាណខ្មែរ និងទម្លាប់ថែទាំសុខភាពប្រចាំថ្ងៃដែលអាចអនុវត្តបានយូរអង្វែង។',
      },
      audiences: {
        en: 'Individuals, couples, corporate teams and long-term wellbeing guests seeking calm restoration and sustainable healthspan practices.',
        km: 'បុគ្គល គូស្វាមីភរិយា ក្រុមការងារស្ថាប័ន និងភ្ញៀវដែលស្វែងរកការសម្រាកស្ដារសុខភាព និងការរស់នៅមានសុខភាពល្អបានយូរ។',
      },
      groupRole: {
        en: 'Dedicated natural sanctuary and healthspan pillar integrating with resort stays, nourishing dining and Harmony retreats.',
        km: 'សសរស្តម្ភសុខុមាលភាពដែលផ្សារភ្ជាប់ជាមួយការស្នាក់នៅ អាហារសុខភាព និងកម្មវិធីសុខដុមរមនា។',
      },
      differentiator: {
        en: 'Grounded in Cambodian botanical care and serene water-garden architecture, focused on lasting healthspan habits rather than rushed spa transactions.',
        km: 'ឈរលើការថែទាំដោយឱសថធម្មជាតិខ្មែរ និងស្ថាបត្យកម្មសួនទឹក ដោយផ្តោតលើសុខភាពរយៈពេលវែង។',
      },
    },
    services: [
      {
        code: '01',
        title: { en: 'Healthspan Retreats', km: 'កម្មវិធីសម្រាក និងសុខភាពល្អបានយូរ' },
        description: {
          en: 'Half-day, full-day and multi-day nature immersions focused on sleep quality, breathwork, mobility and emotional calm.',
          km: 'កម្មវិធីសម្រាកកន្លះថ្ងៃ ពេញមួយថ្ងៃ ឬច្រើនថ្ងៃ ដែលផ្តោតលើការគេង ដង្ហើម ចលនារាងកាយ និងភាពស្ងប់ចិត្ត។',
        },
        to: '/programmes/healthspan-sanctuary-retreat',
      },
      {
        code: '02',
        title: { en: 'Traditional Khmer Herbal Care', km: 'ការថែទាំដោយឱសថបុរាណខ្មែរ' },
        description: {
          en: 'Warm herbal compresses, botanical steam pavilions and restorative massage crafted with locally harvested Cambodian herbs.',
          km: 'ការស្អំឱសថបុរាណក្តៅ ការឆ្ពុងរុក្ខជាតិក្រអូប និងការម៉ាស្សាសម្រួលសរសៃដោយឱសថធម្មជាតិក្នុងស្រុក។',
        },
        to: '/contact/wellness',
      },
      {
        code: '03',
        title: { en: 'Mindfulness & Nature Movement', km: 'សមាធិ និងចលនាសុខភាពក្នុងធម្មជាតិ' },
        description: {
          en: 'Guided morning breathing, gentle stretching and quiet lakeside walking designed to lower stress and rebuild focus.',
          km: 'ការហ្វឹកហាត់ដង្ហើមពេលព្រឹក ការហាត់ប្រាណស្រាលៗ និងការដើរស្ងប់ស្ងាត់នៅមាត់ទឹក។',
        },
        to: '/experiences/retreats',
      },
      {
        code: '04',
        title: { en: 'Wellbeing Products & Botanicals', km: 'ផលិតផលសុខុមាលភាពធម្មជាតិ' },
        description: {
          en: 'Curated herbal infusions, aromatic balms and natural home-care essentials extending sanctuary calm into daily life.',
          km: 'តែឱសថធម្មជាតិ ប្រេងក្រអូប និងផលិតផលថែទាំសុខភាពសម្រាប់ប្រើប្រាស់ប្រចាំថ្ងៃនៅផ្ទះ។',
        },
        to: '/partnerships/wellness',
      },
    ],
    featuredExperiences: [
      {
        title: { en: 'Serene Escape', km: 'លំហែស្ងប់ចិត្ត' },
        meta: { en: '7AM - 5PM', km: '៧:០០ ព្រឹក – ៥:០០ ល្ងាច' },
        image: realExperienceCovers.wellnessDayTripper,
        to: '/experiences/retreats',
      },
      {
        title: { en: 'Love & Harmony', km: 'ស្នេហា សុខដុមរមនា' },
        meta: { en: '2 Days / 1 Night · For Two Guests', km: '២ ថ្ងៃ / ១ យប់ · សម្រាប់ភ្ញៀវ ២ នាក់' },
        image: realExperienceCovers.wellnessOvernight,
        to: '/experiences/retreats',
      },
      {
        title: { en: 'Timeless Love', km: 'ក្តីស្នេហ៍អមតៈ' },
        meta: { en: '3 Days / 2 Nights (Wed–Thu–Fri)', km: '៣ ថ្ងៃ / ២ យប់ (ពុធ–ព្រហស្បតិ៍–សុក្រ)' },
        image: realExperienceCovers.wellnessRelax,
        to: '/experiences/retreats',
      },
    ],
    proof: [
      { value: '100%', label: { en: 'Nature-centred sanctuary environment', km: 'បរិយាកាសធម្មជាតិស្ងប់ស្ងាត់សុទ្ធសាធ' } },
      { value: '3 Retreats', label: { en: 'Serene Escape, Love & Harmony & Timeless Love', km: 'លំហែស្ងប់ចិត្ត, ស្នេហា សុខដុមរមនា និង ក្តីស្នេហ៍អមតៈ' } },
      { value: '8+', label: { en: 'Complimentary sanctuary facilities included', km: 'គ្រឿងបរិក្ខារ និងសកម្មភាពឥតគិតថ្លៃ' } },
    ],
    gallery: [
      { image: realExperienceCovers.wellnessDayTripper, caption: { en: 'Botanical garden walk and nature sound immersion', km: 'ការដើរកម្សាន្តក្នុងសួនរុក្ខជាតិបៃតង' } },
      { image: realExperienceCovers.wellnessOvernight, caption: { en: 'Lakeside private villa and Khmer bungalow stays', km: 'វីឡាឯកជនមាត់ទឹក និងផ្ទះឈើខ្មែរ' } },
      { image: realExperienceCovers.wellnessBoat, caption: { en: 'Traditional lake boat cruise with herbal tea', km: 'ជិះទូកប្រពៃណីលើផ្ទៃបឹងអមដោយតែឱសថ' } },
    ],
    relatedUnits: ['lifestyle-resort', 'harmony-development', 'davitra-institute'],
  },

  {
    slug: 'davitra-institute',
    unitNumber: '03',
    accentColor: '#481D29',
    logo: davitraInstituteContent.logo,
    name: {
      en: 'Davitra Institute',
      km: 'វិទ្យាស្ថាន ដាវីត្រា',
    },
    shortName: {
      en: 'Education',
      km: 'ការអប់រំ',
    },
    descriptor: {
      en: 'Education, capability building, hospitality training and leadership development.',
      km: 'ការអប់រំ ការកសាងសមត្ថភាព ការបណ្តុះបណ្តាលបដិសណ្ឋារកិច្ច និងការអភិវឌ្ឍភាពជាអ្នកដឹកនាំ។',
    },
    benefitSummary: {
      en: 'Practical learning, hospitality and service training, professional capability, leadership and human development for learners and organisations.',
      km: 'ការសិក្សាជាក់ស្តែង ការបណ្តុះបណ្តាលសេវាកម្មបដិសណ្ឋារកិច្ច ជំនាញវិជ្ជាជីវៈ និងភាពជាអ្នកដឹកនាំសម្រាប់អ្នកសិក្សា និងស្ថាប័ន។',
    },
    ctaLabel: {
      en: 'View Programmes',
      km: 'មើលកម្មវិធីសិក្សា',
    },
    enquiryType: 'education',
    enquiryOwner: {
      en: 'Davitra Institute Admissions & Partnerships Office',
      km: 'ការិយាល័យសិក្សា និងដៃគូ វិទ្យាស្ថាន ដាវីត្រា',
    },
    hero: {
      image: davitraInstituteContent.heroImage,
      alt: {
        en: 'Davitra Institute students and Khmer timber pavilion',
        km: 'សិស្សានុសិស្ស និងអគារឈើប្រពៃណីខ្មែរ វិទ្យាស្ថានដាវីត្រា',
      },
      valueProp: {
        en: 'Building practical capability for work and life — uniting applied hospitality training, structured education pathways and leadership development in Cambodia.',
        km: 'កសាងសមត្ថភាពជាក់ស្តែងសម្រាប់ការងារ និងជីវិត — រួមបញ្ចូលការបណ្តុះបណ្តាលបដិសណ្ឋារកិច្ច ការអប់រំជាប្រព័ន្ធ និងភាពជាអ្នកដឹកនាំ។',
      },
    },
    overview: {
      purpose: {
        en: 'Davitra Institute is Koh Slaket Group’s education and capacity-building platform — equipping young learners, hospitality professionals and organisational teams with skills they can apply immediately.',
        km: 'វិទ្យាស្ថាន ដាវីត្រា គឺជាវេទិកាអប់រំ និងកសាងសមត្ថភាពរបស់ក្រុមអាជីវកម្មកោះស្លាកែត ដើម្បីផ្តល់ជំនាញជាក់ស្តែងដល់សិស្ស និស្សិត និងស្ថាប័ន។',
      },
      audiences: {
        en: 'Students, parents, adult learners, hospitality staff, corporate training buyers and institutional education partners.',
        km: 'សិស្សានុសិស្ស មាតាបិតា អ្នកសិក្សាពេញវ័យ បុគ្គលិកសេវាកម្ម និងដៃគូអប់រំ។',
      },
      groupRole: {
        en: 'Develops skilled local talent across hospitality, media, education and community leadership while partnering with institutions across Cambodia.',
        km: 'បណ្តុះបណ្តាលធនធានមនុស្សក្នុងស្រុកលើវិស័យបដិសណ្ឋារកិច្ច ប្រព័ន្ធផ្សព្វផ្សាយ និងភាពជាអ្នកដឹកនាំ។',
      },
      differentiator: {
        en: 'Real-world workplace practice embedded inside an operating resort, wellness and media ecosystem — pairing classroom learning with live mentoring.',
        km: 'ការអនុវត្តផ្ទាល់ក្នុងបរិយាកាសការងារពិតប្រាកដនៃរមណីយដ្ឋាន សុខុមាលភាព និងប្រព័ន្ធផ្សព្វផ្សាយ។',
      },
    },
    services: [
      {
        code: '01',
        title: { en: 'Hospitality & Service Training', km: 'ការបណ្តុះបណ្តាលបដិសណ្ឋារកិច្ច និងសេវាកម្ម' },
        description: {
          en: 'Applied front-of-house, culinary, guest-care and event-hosting training grounded in warm Cambodian hospitality.',
          km: 'ការបណ្តុះបណ្តាលផ្នែកទទួលភ្ញៀវ ម្ហូបអាហារ និងការរៀបចំកម្មវិធីប្រកបដោយស្តង់ដារខ្ពស់។',
        },
        to: '/programmes/hospitality-service-excellence',
      },
      {
        code: '02',
        title: { en: 'Structured Education Pathways', km: 'កម្មវិធីអប់រំជាប្រព័ន្ធ (Nursery – Associate Degree)' },
        description: {
          en: 'Progressive learning pathways spanning early childhood, K1–K12 foundations and applied Associate Degree qualifications.',
          km: 'ផ្លូវសិក្សាពីកុមារភាព ចំណេះដឹងទូទៅ K1–K12 រហូតដល់ថ្នាក់បរិញ្ញាបត្ររង។',
        },
        to: '/contact/education',
      },
      {
        code: '03',
        title: { en: 'Vocational & Professional Capability', km: 'ការបណ្តុះបណ្តាលវិជ្ជាជីវៈ និងសមត្ថភាពការងារ' },
        description: {
          en: 'Short-course vocational skills and workplace readiness programmes creating sustainable local career pathways.',
          km: 'វគ្គបណ្តុះបណ្តាលជំនាញវិជ្ជាជីវៈខ្លីៗ និងសមត្ថភាពការងារសម្រាប់អាជីពប្រកបដោយចីរភាព។',
        },
        to: '/programmes/hospitality-service-excellence',
      },
      {
        code: '04',
        title: { en: 'Leadership & Human Development', km: 'ការអភិវឌ្ឍភាពជាអ្នកដឹកនាំ និងធនធានមនុស្ស' },
        description: {
          en: 'Customised workshops for managers, educators and organisations focusing on communication, ethics and team harmony.',
          km: 'សិក្ខាសាលាសម្រាប់អ្នកគ្រប់គ្រង និងស្ថាប័នផ្តោតលើការទំនាក់ទំនង សុចរិតភាព និងភាពជាអ្នកដឹកនាំ។',
        },
        to: '/partnerships/education',
      },
    ],
    featuredExperiences: [
      {
        title: { en: 'Hospitality & Service Capability Track', km: 'វគ្គបណ្តុះបណ្តាលសមត្ថភាពបដិសណ្ឋារកិច្ច' },
        meta: { en: 'Applied Skills · Cohort Enrolment', km: 'ជំនាញជាក់ស្តែង · ចុះឈ្មោះតាមវគ្គ' },
        image: davitraPhotos[0]?.src || davitraInstituteContent.heroImage,
        to: '/programmes/hospitality-service-excellence',
      },
      {
        title: { en: 'Education & Institutional Partnerships', km: 'ដៃគូសហការផ្នែកអប់រំ និងស្ថាប័ន' },
        meta: { en: 'NGOs · Universities · Employers', km: 'អង្គការ · សាកលវិទ្យាល័យ · ក្រុមហ៊ុន' },
        image: davitraPhotos[1]?.src || davitraInstituteContent.heroImage,
        to: '/partnerships/education',
      },
    ],
    proof: [
      { value: '4 Tracks', label: { en: 'From foundational schooling to vocational & leadership', km: 'កម្មវិធីសិក្សា ៤ កម្រិត ពីមូលដ្ឋានដល់ជំនាញវិជ្ជាជីវៈ' } },
      { value: 'Applied', label: { en: 'Live hospitality & media workplace practice', km: 'ការអនុវត្តជាក់ស្តែងក្នុងទីតាំងការងារពិត' } },
      { value: 'Verified', label: { en: 'Programme schedules confirmed directly by Admissions', km: 'កាលវិភាគ និងសញ្ញាបត្របញ្ជាក់ផ្ទាល់ដោយការិយាល័យសិក្សា' } },
    ],
    gallery: [
      { image: davitraPhotos[2]?.src || davitraInstituteContent.heroImage, caption: { en: 'Davitra Institute campus and student activities', km: 'បរិវេណ និងសកម្មភាពសិស្សានុសិស្ស វិទ្យាស្ថានដាវីត្រា' } },
      { image: davitraPhotos[3]?.src || davitraInstituteContent.heroImage, caption: { en: 'Applied learning and training environment', km: 'បរិយាកាសសិក្សា និងបណ្តុះបណ្តាលជាក់ស្តែង' } },
    ],
    relatedUnits: ['lifestyle-resort', 'harmony-development', 'media-entertainment'],
  },

  {
    slug: 'media-entertainment',
    unitNumber: '04',
    accentColor: '#481D29',
    logo: logoDavitraMediaNew,
    brandCards: [
      {
        id: 'davitra-media',
        logo: logoDavitraMediaNew,
        logoType: 'wide',
        badge: { en: 'Media & Production', km: 'ប្រព័ន្ធផ្សព្វផ្សាយ និងផលិតកម្ម' },
        name: { en: 'Davitra Media', km: 'ដាវីត្រា មេឌា (Davitra Media)' },
        paragraphs: [
          {
            en: 'Davitra Media produces original Cambodian music, music videos, and creative short-form content that entertain, inspire, and share Khmer cultural values with audiences of all ages.',
            km: 'ដាវីត្រា មេឌា ផលិតបទចម្រៀងខ្មែរដើម វីដេអូចម្រៀង និងមាតិកាវីដេអូខ្លីប្រកបដោយភាពច្នៃប្រឌិត ដែលផ្តល់ការកម្សាន្ត ការអប់រំ និងលើកស្ទួយតម្លៃវប្បធម៌ខ្មែរដល់ទស្សនិកជនគ្រប់វ័យ។',
          },
        ],
        divisions: [
          {
            id: 'song-mv',
            coverImage: 'https://i.ytimg.com/vi/dY93ZDeoIh0/maxresdefault.jpg',
            kicker: {
              en: 'Davitra Media · Original Music & MV',
              km: 'ដាវីត្រា មេឌា · ចម្រៀង និង MV',
            },
            metaLine: {
              en: 'YouTube · Official MV & Video Lyrics',
              km: 'YouTube · វីដេអូចម្រៀងផ្លូវការ',
            },
            title: { en: 'Song & MV', km: 'បទចម្រៀង និងវីដេអូចម្រៀង (Song & MV)' },
            description: {
              en: 'Original Khmer songwriting, studio recording, sound production, and music video (MV) production spotlighting Cambodian artists and heritage.',
              km: 'ការនិពន្ធបទចម្រៀងខ្មែរដើម ការថតសំឡេងក្នុងស្ទូឌីយោ និងការផលិតវីដេអូចម្រៀង (MV) ដែលលើកតម្កើងសិល្បករ និងវប្បធម៌ខ្មែរ។',
            },
            videos: [
              {
                id: 'yt-pHDJmP3D-Z4',
                platform: 'youtube',
                platformLabel: 'YouTube',
                aspect: 'landscape',
                title: {
                  en: 'ខកស្នេហ៍មុខរោងចក្រ — វឿន ជីវ៉ា [Video Lyrics]',
                  km: 'ខកស្នេហ៍មុខរោងចក្រ — វឿន ជីវ៉ា [Video Lyrics]',
                },
                thumbnail: 'https://i.ytimg.com/vi/pHDJmP3D-Z4/maxresdefault.jpg',
                url: 'https://youtu.be/pHDJmP3D-Z4?si=oNRX10lT8bOcjAv3',
                embedUrl: 'https://www.youtube.com/embed/pHDJmP3D-Z4?autoplay=1&rel=0',
              },
              {
                id: 'yt-dY93ZDeoIh0',
                platform: 'youtube',
                platformLabel: 'YouTube',
                aspect: 'landscape',
                title: {
                  en: 'អូនលែងប្តីហើយ — ខាត់ សុឃីម [Official MV]',
                  km: 'អូនលែងប្តីហើយ — ខាត់ សុឃីម [Official MV]',
                },
                thumbnail: 'https://i.ytimg.com/vi/dY93ZDeoIh0/maxresdefault.jpg',
                url: 'https://youtu.be/dY93ZDeoIh0?si=40XSJewv0qfrAH-b',
                embedUrl: 'https://www.youtube.com/embed/dY93ZDeoIh0?autoplay=1&rel=0',
              },
            ],
          },
          {
            id: 'educational-funny-clip',
            coverImage: davitraMediaAssets.studioHall,
            kicker: {
              en: 'Davitra Media · Short Films & Comedy',
              km: 'ដាវីត្រា មេឌា · វីដេអូអប់រំ និងកំប្លែង',
            },
            metaLine: {
              en: 'Facebook & TikTok · Short-Form Clips',
              km: 'Facebook និង TikTok · វីដេអូខ្លី',
            },
            title: {
              en: 'Educational & Funny Clip',
              km: 'វីដេអូអប់រំ និងកំប្លែងខ្លី (Educational & Funny Clip)',
            },
            description: {
              en: 'Short educational films, light-hearted comedy sketches, and relatable everyday stories designed to bring joy and meaningful life lessons to families and youth.',
              km: 'ភាពយន្តអប់រំខ្លីៗ វីដេអូកំប្លែងកម្សាន្ត និងរឿងរ៉ាវជីវិតប្រចាំថ្ងៃ ដែលផ្តល់ភាពរីករាយ និងមេរៀនជីវិតល្អៗដល់គ្រួសារ និងយុវជន។',
            },
            videos: [
              {
                id: 'fb-238545054519633',
                platform: 'facebook',
                platformLabel: 'Facebook ↗',
                openExternal: true,
                thumbnail: davitraMediaAssets.studioHall,
                title: {
                  en: 'Watch Educational & Funny Clip on Facebook',
                  km: 'ទស្សនាវីដេអូអប់រំ និងកំប្លែងខ្លី លើ Facebook',
                },
                url: 'https://www.facebook.com/share/v/1Jd1qchozU/',
              },
              {
                id: 'tt-6861090079247502593',
                platform: 'tiktok',
                platformLabel: 'TikTok ↗',
                openExternal: true,
                thumbnail: davitraMediaAssets.studioVocal,
                title: {
                  en: 'Watch Educational & Funny Clip on TikTok (@chetradavy1)',
                  km: 'ទស្សនាវីដេអូអប់រំ និងកំប្លែងខ្លី លើ TikTok (@chetradavy1)',
                },
                url: 'https://www.tiktok.com/@chetradavy1/video/6861090079247502593?is_from_webapp=1&sender_device=pc&web_id=7686763944250099221',
              },
            ],
          },
        ],
        ctaLabel: { en: 'Discuss a Project', km: 'ពិភាក្សាអំពីគម្រោង' },
        to: '/contact/media',
      },
      {
        id: 'koh-slaket-studios',
        logo: logoKohSlaketStudiosNew,
        logoType: 'emblem',
        badge: {
          en: 'Film & Media Production — In Development',
          km: 'ការផលិតភាពយន្ត និងប្រព័ន្ធផ្សព្វផ្សាយ — កំពុងអភិវឌ្ឍ',
        },
        name: { en: 'Koh Slaket Studios', km: 'កោះស្លាកែតស្ទូឌីយោ (Koh Slaket Studios)' },
        paragraphs: [
          {
            en: 'Koh Slaket Studios is an emerging film and media production platform dedicated to bringing meaningful Cambodian stories to local and international audiences.',
            km: 'កោះស្លាកែតស្ទូឌីយោ គឺជាវេទិកាផលិតភាពយន្ត និងប្រព័ន្ធផ្សព្វផ្សាយថ្មីមួយ ដែលប្តេជ្ញានាំយករឿងរ៉ាវកម្ពុជាប្រកបដោយអត្ថន័យ ទៅកាន់ទស្សនិកជនជាតិ និងអន្តរជាតិ។',
          },
          {
            en: 'Currently in the development and pre-production stage, the studio is building its creative team, production capabilities, and strategic partnerships for upcoming film and media projects.',
            km: 'បច្ចុប្បន្នស្ថិតក្នុងដំណាក់កាលអភិវឌ្ឍន៍ និងត្រៀមផលិត ស្ទូឌីយោកំពុងកសាងក្រុមការងារច្នៃប្រឌិត សមត្ថភាពផលិតកម្ម និងភាពជាដៃគូយុទ្ធសាស្ត្រសម្រាប់គម្រោងភាពយន្ត និងប្រព័ន្ធផ្សព្វផ្សាយនាពេលខាងមុខ។',
          },
          {
            en: 'Inspired by Khmer culture, real-life experiences, and contemporary society, our ambition is to create compelling stories that entertain, educate, and contribute to preserving Cambodia’s cultural identity.',
            km: 'ដោយទទួលបានការបំផុសគំនិតពីវប្បធម៌ខ្មែរ បទពិសោធន៍ជីវិតពិត និងសង្គមសហសម័យ មហិច្ឆតារបស់យើងគឺបង្កើតរឿងរ៉ាវដ៏ទាក់ទាញ ដែលផ្តល់ការកម្សាន្ត ការអប់រំ និងរួមចំណែកអភិរក្សអត្តសញ្ញាណវប្បធម៌កម្ពុជា។',
          },
        ],
        focusSection: {
          title: { en: 'Our Current Focus', km: 'ផ្នែកផ្តោតសំខាន់បច្ចុប្បន្ន' },
          items: [
            { en: 'Story and script development', km: 'ការអភិវឌ្ឍសាច់រឿង និងសេណារីយ៉ូ' },
            { en: 'Film planning and pre-production', km: 'ការរៀបចំផែនការភាពយន្ត និងដំណាក់កាលមុនផលិត' },
            { en: 'Creative talent and production team development', km: 'ការអភិវឌ្ឍទេពកោសល្យច្នៃប្រឌិត និងក្រុមផលិតកម្ម' },
            { en: 'Local and international partnerships', km: 'ភាពជាដៃគូក្នុងស្រុក និងអន្តរជាតិ' },
            { en: 'Filming locations and production facilities', km: 'ទីតាំងថតភាពយន្ត និងគ្រឿងបរិក្ខារផលិតកម្ម' },
          ],
        },
        noteSection: {
          title: { en: 'Upcoming Projects', km: 'គម្រោងនាពេលខាងមុខ' },
          text: {
            en: 'Our first film and media projects are currently in development. Further announcements will be shared as production progresses.',
            km: 'គម្រោងភាពយន្ត និងប្រព័ន្ធផ្សព្វផ្សាយដំបូងរបស់យើងកំពុងស្ថិតក្នុងដំណាក់កាលអភិវឌ្ឍន៍។ ព័ត៌មានលម្អិតបន្ថែមនឹងត្រូវបានផ្សព្វផ្សាយតាមវឌ្ឍនភាពនៃការផលិត។',
          },
        },
        ctaLabel: { en: 'Production Partnerships', km: 'សហការផ្នែកផលិតកម្ម' },
        to: '/partnerships/production',
      },
    ],
    name: {
      en: 'Davitra Media & Koh Slaket Studios',
      km: 'ដាវីត្រា មេឌា និងកោះស្លាកែតស្ទូឌីយោ',
    },
    shortName: {
      en: 'Media & Entertainment',
      km: 'ប្រព័ន្ធផ្សព្វផ្សាយ និងកម្សាន្ត',
    },
    descriptor: {
      en: 'Film, music, cultural storytelling, content and production services.',
      km: 'ភាពយន្ត តន្ត្រី ការនិទានរឿងវប្បធម៌ ការផលិតមាតិកា និងសេវាកម្មផលិតកម្ម។',
    },
    benefitSummary: {
      en: 'Original Cambodian film, music, educational video and audio-visual production — supported by Koh Slaket Studios’ authentic filming locations.',
      km: 'ការផលិតភាពយន្ត បទចម្រៀងដើម វីដេអូអប់រំ និងសេវាផលិតកម្មសោតទស្សន៍ គាំទ្រដោយទីតាំងថតប្រពៃណីនៃកោះស្លាកែតស្ទូឌីយោ។',
    },
    ctaLabel: {
      en: 'Discuss a Project',
      km: 'ពិភាក្សាអំពីគម្រោង',
    },
    enquiryType: 'media',
    enquiryOwner: {
      en: 'Davitra Media Production Desk',
      km: 'ក្រុមផលិតកម្ម ដាវីត្រា មេឌា',
    },
    hero: {
      image: davitraMediaAssets.studioHero,
      alt: {
        en: 'Davitra Media and Koh Slaket Studios acoustic recording studio and production space',
        km: 'ស្ទូឌីយោថតសំឡេង និងផលិតកម្ម ដាវីត្រា មេឌា / កោះស្លាកែតស្ទូឌីយោ',
      },
      valueProp: {
        en: 'Original Cambodian film, music and cultural storytelling — uniting Davitra Media’s production capabilities with Koh Slaket Studios’ heritage filming facilities established in 2020.',
        km: 'ការផលិតភាពយន្ត តន្ត្រី និងការនិទានរឿងវប្បធម៌ខ្មែរ — រួមបញ្ចូលសមត្ថភាពផលិតកម្មរបស់ដាវីត្រា មេឌា និងទីតាំងថតនៃកោះស្លាកែតស្ទូឌីយោ (បង្កើតឆ្នាំ ២០២០)។',
      },
    },
    overview: {
      purpose: {
        en: 'Davitra Media leads film, original music, audio-visual production and educational storytelling across Cambodia, keeping Khmer talent and traditions visible to contemporary audiences.',
        km: 'ដាវីត្រា មេឌា ដឹកនាំការផលិតភាពយន្ត បទចម្រៀងដើម និងវីដេអូអប់រំ ដើម្បីលើកតម្កើងទេពកោសល្យ និងវប្បធម៌ខ្មែរដល់ទស្សនិកជនជំនាន់ថ្មី។',
      },
      audiences: {
        en: 'Creative clients, brands, film & music collaborators, cultural institutions, broadcasters and audiences.',
        km: 'អតិថិជនផ្នែកច្នៃប្រឌិត ម៉ាកយីហោ ដៃគូភាពយន្ត-តន្ត្រី ស្ថាប័នវប្បធម៌ និងទស្សនិកជន។',
      },
      groupRole: {
        en: 'Creative storytelling arm of Koh Slaket Group, built upon Koh Slaket Studios (est. 2020) — the destination facility brand providing authentic Cambodian architecture and waterways for shoots.',
        km: 'ផ្នែកនិទានរឿង និងផលិតកម្មរបស់ក្រុមអាជីវកម្មកោះស្លាកែត ដោយឈរលើមូលដ្ឋានកោះស្លាកែតស្ទូឌីយោ (ឆ្នាំ ២០២០) ដែលជាទីតាំងថតបែបខ្មែរពិតប្រាកដ។',
      },
      differentiator: {
        en: 'End-to-end production paired with dedicated Khmer-architecture studio grounds, casting networks, original musical composition and cultural advisory.',
        km: 'សេវាផលិតកម្មពេញលេញភ្ជាប់ជាមួយទីតាំងថតស្ថាបត្យកម្មខ្មែរ បណ្តាញសិល្បករ និងការនិពន្ធតន្ត្រីដើម។',
      },
    },
    services: [
      {
        code: '01',
        title: { en: 'Film & Audio-Visual Production', km: 'ការផលិតភាពយន្ត និងសោតទស្សន៍' },
        description: {
          en: 'Feature films, short educational movies, documentaries and branded cultural campaigns from script to post-production.',
          km: 'ភាពយន្តខ្នាតធំ ភាពយន្តអប់រំខ្លីៗ ភាពយន្តឯកសារ និងវីដេអូផ្សព្វផ្សាយវប្បធម៌។',
        },
        to: '/contact/media',
      },
      {
        code: '02',
        title: { en: 'Original Music & Recording', km: 'ការផលិតតន្ត្រី និងបទចម្រៀងដើម' },
        description: {
          en: 'Original Khmer songwriting, studio recording, sound design and artist collaborations celebrating local musicians.',
          km: 'ការនិពន្ធបទចម្រៀងខ្មែរដើម ការថតសំឡេងក្នុងស្ទូឌីយោ និងការសហការជាមួយសិល្បករក្នុងស្រុក។',
        },
        to: '/contact/media',
      },
      {
        code: '03',
        title: { en: 'Koh Slaket Studios — Filming Locations', km: 'កោះស្លាកែតស្ទូឌីយោ — ទីតាំងថតភាពយន្ត' },
        description: {
          en: 'Established in 2020 as the Group’s destination facility brand offering authentic Khmer pavilions, lotus waterways and staging support.',
          km: 'បង្កើតឡើងក្នុងឆ្នាំ ២០២០ ផ្តល់ជូនទីតាំងស្ថាបត្យកម្មខ្មែរ ស្រះឈូក និងសម្ភារៈគាំទ្រសម្រាប់ការថតភាពយន្ត និងពាណិជ្ជកម្ម។',
        },
        to: '/partnerships/production',
      },
      {
        code: '04',
        title: { en: 'Talent, Casting & Cultural Events', km: 'សិល្បករ ការជ្រើសរើសតួ និងកម្មវិធីវប្បធម៌' },
        description: {
          en: 'Local talent coordination, cultural performance staging and co-productions with cultural ministries and partners.',
          km: 'ការសម្របសម្រួលសិល្បករក្នុងស្រុក ការសម្តែងវប្បធម៌ និងការសហផលិតជាមួយដៃគូ។',
        },
        to: '/partnerships/production',
      },
    ],
    featuredExperiences: [
      {
        title: { en: 'Davitra Sound Recording Studios', km: 'ស្ទូឌីយោថតសំឡេងដាវីត្រា' },
        meta: { en: 'Sound Recording & Music Production', km: 'ថតសំឡេង និងផលិតតន្ត្រី' },
        image: davitraMediaAssets.studioConsole,
        to: '/contact/media',
      },
      {
        title: { en: 'Koh Slaket Studios Heritage Locations', km: 'ទីតាំងថតបែបខ្មែរ កោះស្លាកែតស្ទូឌីយោ' },
        meta: { en: 'Est. 2020 · Filming & Commercial Shoots', km: 'បង្កើតឆ្នាំ ២០២០ · ទីតាំងថតភាពយន្ត' },
        image: davitraMediaAssets.studioVocal,
        to: '/partnerships/production',
      },
    ],
    proof: [
      { value: '2020', label: { en: 'Koh Slaket Studios creative foundation established', km: 'ឆ្នាំបង្កើតកោះស្លាកែតស្ទូឌីយោ' } },
      { value: 'MoU 2025', label: { en: 'Cultural promotion cooperation with Ministry of Culture & Fine Arts', km: 'អនុស្សរណៈសហការជាមួយក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ' } },
      { value: 'Original', label: { en: 'Cambodian film, music & educational storytelling', km: 'ស្នាដៃភាពយន្ត តន្ត្រី និងវីដេអូអប់រំខ្មែរដើម' } },
    ],
    gallery: [
      { image: davitraMediaAssets.studioConsole, caption: { en: 'Davitra Sound Recording Studios — Sound Recording & Music Production', km: 'ស្ទូឌីយោថតសំឡេងដាវីត្រា — ថតសំឡេង និងផលិតតន្ត្រី' } },
      { image: davitraMediaAssets.studioHall, caption: { en: 'Davitra Sound Recording Studios acoustic recording space', km: 'បន្ទប់ថតសំឡេង និងផលិតតន្ត្រី ស្ទូឌីយោថតសំឡេងដាវីត្រា' } },
    ],
    relatedUnits: ['lifestyle-resort', 'davitra-institute', 'harmony-development'],
  },

  {
    slug: 'harmony-development',
    unitNumber: '05',
    accentColor: '#481D29',
    logo: mediaAssets.logoKouprengpret,
    externalUrl: 'https://www.kouprengpret.com/',
    name: {
      en: 'Kou Preng Pret — Harmony Development Center',
      km: 'គូព្រេងព្រឹទ្ធ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា',
    },
    shortName: {
      en: 'Harmony Center',
      km: 'មជ្ឈមណ្ឌលសុខដុមរមនា',
    },
    descriptor: {
      en: 'Couple, career and family education, retreats, coaching and community programmes.',
      km: 'ការអប់រំ កម្មវិធីសម្រាក ការប្រឹក្សា និងកម្មវិធីសហគមន៍សម្រាប់ជីវិតគូ អាជីព និងគ្រួសារ។',
    },
    benefitSummary: {
      en: 'Founded in January 2023 at Koh Slaket by Pich Chetra and Chan Davy — strengthening couples, careers, families and harmonious communities.',
      km: 'បង្កើតឡើងក្នុងខែមករា ឆ្នាំ ២០២៣ នៅកោះស្លាកែត ដោយលោក ពេជ្រ ចិត្រា និងលោកស្រី ចាន់ ដាវី ដើម្បីគាំទ្រជីវិតគូ អាជីព និងសុខដុមរមនាគ្រួសារ។',
    },
    ctaLabel: {
      en: 'Visit KouPrengPret',
      km: 'ចូលមើល KouPrengPret.com',
    },
    enquiryType: 'harmony',
    enquiryOwner: {
      en: 'Kou Preng Pret — Harmony Development Center Team',
      km: 'ក្រុមការងារ គូព្រេងព្រឹទ្ធ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា',
    },
    hero: {
      image: mediaAssets.logoKouprengpret,
      isLogo: true,
      alt: {
        en: 'Kou Preng Pret — Harmony Development Center official logo',
        km: 'និមិត្តសញ្ញាផ្លូវការ គូព្រេងព្រឹទ្ធ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា',
      },
      valueProp: {
        en: 'Part of Koh Slaket Group since January 2023 — sharing real couple and family stories while equipping people with practical skills for stronger marriages, careers and homes.',
        km: 'ផ្នែកមួយនៃក្រុមអាជីវកម្មកោះស្លាកែត ចាប់តាំងពីខែមករា ឆ្នាំ ២០២៣ — ចែករំលែករឿងរ៉ាវពិត និងផ្តល់ជំនាញជាក់ស្តែងសម្រាប់ជីវិតគូ អាជីព និងគ្រួសារ។',
      },
    },
    overview: {
      purpose: {
        en: 'Founded by Pich Chetra and Chan Davy in January 2023 at Koh Slaket, Kou Preng Pret — Harmony Development Center shares real couple and family stories and delivers applied education, coaching, retreats and community programmes.',
        km: 'បង្កើតឡើងដោយលោក ពេជ្រ ចិត្រា និងលោកស្រី ចាន់ ដាវី ក្នុងខែមករា ឆ្នាំ ២០២៣ នៅកោះស្លាកែត គូព្រេងព្រឹទ្ធចែករំលែករឿងរ៉ាវពិត និងរៀបចំវគ្គអប់រំ ការប្រឹក្សា និងសិក្ខាសាលាសម្រាប់គ្រួសារ។',
      },
      audiences: {
        en: 'Couples, engaged partners, parents, families, working professionals and social-impact partners.',
        km: 'គូស្វាមីភរិយា គូដណ្តឹង មាតាបិតា គ្រួសារ បុគ្គលិក និងដៃគូសង្គម។',
      },
      groupRole: {
        en: 'Social-impact and human-harmony unit of Koh Slaket Group, with its dedicated public story & programme platform at KouPrengPret.com.',
        km: 'អង្គភាពអភិវឌ្ឍន៍សុខដុមរមនាសង្គមរបស់ក្រុមអាជីវកម្មកោះស្លាកែត ដែលមានគេហទំព័រផ្ទាល់ខ្លួន KouPrengPret.com។',
      },
      differentiator: {
        en: 'Combines authentic Cambodian couple and family storytelling with safe, practical workshops where participants practise listening, resolving differences and planning together.',
        km: 'រួមបញ្ចូលការចែករំលែករឿងរ៉ាវពិតក្នុងសង្គមខ្មែរ ជាមួយសិក្ខាសាលាអនុវត្តជាក់ស្តែងប្រកបដោយភាពកក់ក្តៅ និងរក្សាការសម្ងាត់។',
      },
    },
    services: [
      {
        code: '01',
        title: { en: 'Couple Education & Pre-Marriage Support', km: 'ការអប់រំជីវិតគូ និងការត្រៀមខ្លួនមុនអាពាហ៍ពិពាហ៍' },
        description: {
          en: 'Guided couple dialogues and practical relationship tools integrated with Koh Slaket’s wedding celebration journey.',
          km: 'កម្មវិធីសន្ទនា និងជំនាញទំនាក់ទំនងជីវិតគូ ដែលភ្ជាប់ជាមួយសេវាពិធីមង្គលការនៅកោះស្លាកែត។',
        },
        to: '/programmes/couple-family-harmony-retreat',
      },
      {
        code: '02',
        title: { en: 'Career & Personal Coaching', km: 'ការប្រឹក្សាអាជីព និងការអភិវឌ្ឍខ្លួន' },
        description: {
          en: 'Structured coaching helping individuals align purposeful careers with healthy personal and family life.',
          km: 'ការណែនាំដែលជួយបុគ្គលកសាងតុល្យភាពរវាងអាជីពការងារ និងសុភមង្គលគ្រួសារ។',
        },
        to: '/contact/harmony',
      },
      {
        code: '03',
        title: { en: 'Family Retreats & Community Programmes', km: 'កម្មវិធីគ្រួសារ និងសហគមន៍' },
        description: {
          en: 'Weekend retreats, parenting workshops and community events recognising positive actions across Cambodia.',
          km: 'កម្មវិធីសម្រាកចុងសប្តាហ៍ សិក្ខាសាលាមាតាបិតា និងការលើកទឹកចិត្តអំពើល្អក្នុងសហគមន៍។',
        },
        to: '/programmes/couple-family-harmony-retreat',
      },
    ],
    featuredExperiences: [
      {
        title: { en: 'Couple & Family Harmony Retreat', km: 'កម្មវិធីសម្រាកសុខដុមរមនាជីវិតគូ និងគ្រួសារ' },
        meta: { en: 'Guided Workshop & Retreat', km: 'សិក្ខាសាលា និងកម្មវិធីសម្រាក' },
        image: '/images/pillar-harmony.jpg',
        to: '/programmes/couple-family-harmony-retreat',
      },
      {
        title: { en: 'Visit Official Platform: KouPrengPret.com', km: 'ចូលមើលគេហទំព័រផ្លូវការ KouPrengPret.com' },
        meta: { en: 'Real Stories & Community Portal', km: 'រឿងរ៉ាវពិត និងសហគមន៍' },
        image: '/images/hero-koh-slaket.jpg',
        externalUrl: 'https://www.kouprengpret.com/',
      },
    ],
    proof: [
      { value: 'Jan 2023', label: { en: 'Founded at Koh Slaket by Pich Chetra & Chan Davy', km: 'បង្កើតឡើងនៅខែមករា ២០២៣ ដោយលោក ពេជ្រ ចិត្រា និងលោកស្រី ចាន់ ដាវី' } },
      { value: '3 Pillars', label: { en: 'Couple, Career and Family development', km: 'ជីវិតគូ អាជីព និងគ្រួសារ' } },
      { value: 'Community', label: { en: 'Recognising good actions & real Cambodian stories', km: 'លើកទឹកចិត្តអំពើល្អ និងចែករំលែករឿងរ៉ាវពិត' } },
    ],
    gallery: [
      { image: '/images/pillar-harmony.jpg', caption: { en: 'Harmony Development Center gathering hall', km: 'សាលប្រជុំមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' } },
      { image: '/images/hero-koh-slaket.jpg', caption: { en: 'Tranquil Koh Slaket grounds for couple and family retreats', km: 'បរិវេណកោះស្លាកែតសម្រាប់កម្មវិធីសម្រាកគ្រួសារ' } },
    ],
    relatedUnits: ['wellness', 'lifestyle-resort', 'davitra-institute'],
  },
]

export function getBusinessUnitBySlug(slug) {
  return businessUnits.find((unit) => unit.slug === slug) || null
}
