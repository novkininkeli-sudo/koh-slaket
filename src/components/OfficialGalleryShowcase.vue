<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  realExperienceCovers,
  recreationCategories,
  retailsCategories,
} from '@/data/cms/resortExperiencesMedia'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

// 1. Six Restaurants — signature dishes & dining per restaurant
import shoreDish1 from '@/assets/images/Food & Beverage/1.The Shore Cafe (done)/the Shore/the-shore-1.webp'
import shoreDish2 from '@/assets/images/Food & Beverage/1.The Shore Cafe (done)/the Shore/the-shore-10.webp'
import lertekDish1 from '@/assets/images/Food & Beverage/3. LERTEK  (done)/LERTEK/Poster-1.webp'
import lertekDish2 from '@/assets/images/Food & Beverage/3. LERTEK  (done)/LERTEK/Poster-5.webp'
import bokleakDish1 from '@/assets/images/Food & Beverage/4. Bokleak (done)/Tilean Bokleak/bokleak-11.webp'
import bokleakDish2 from '@/assets/images/Food & Beverage/4. Bokleak (done)/Tilean Bokleak/bokleak-5.webp'
import lotusDish1 from '@/assets/images/Food & Beverage/2. LotusPond (done)/LotusPond Restaurant/IMG_8448.webp'
import lotusDish2 from '@/assets/images/Food & Beverage/2. LotusPond (done)/LotusPond Restaurant/IMG_1834.webp'
import kampingLerDish1 from '@/assets/images/Food & Beverage/6. Kompingpouy Krom (done)/Kamping Pouy/IMG_0213.webp'
import kampingLerDish2 from '@/assets/images/Food & Beverage/5. Kompingpouy Ler (done)/Kamping Pouy/4.webp'
import kampingKromDish1 from '@/assets/images/Food & Beverage/6. Kompingpouy Krom (done)/Kamping Pouy/23.webp'
import kampingKromDish2 from '@/assets/images/Food & Beverage/6. Kompingpouy Krom (done)/Kamping Pouy/22.webp'

// 2. Wedding
import weddingPhoto1 from '@/assets/images/press/28-nov-2026/06.webp'
import weddingPhoto2 from '@/assets/images/press/28-nov-2026/08.webp'

// 3. Stays
import staysPhoto1 from '@/assets/images/accommodation/khmer-house/02.webp'
import staysPhoto2 from '@/assets/images/accommodation/french-house/01.webp'

// 6. Culture
import culturePhoto1 from '@/assets/images/impact/culture/01.webp'
import culturePhoto2 from '@/assets/images/impact/culture/03.webp'

// 7. People & Skills
import peoplePhoto1 from '@/assets/images/impact/people-skills/04.webp'
import peoplePhoto2 from '@/assets/images/impact/people-skills/09.webp'

// 8. Harmony
import harmonyPhoto1 from '@/assets/images/impact/family-wellbeing/couple-02.webp'
import harmonyPhoto2 from '@/assets/images/impact/family-wellbeing/couple-05.webp'

// 9. Community
import communityPhoto1 from '@/assets/images/impact/community/01.webp'
import communityPhoto2 from '@/assets/images/impact/community/04.webp'

// 10. Environment
import envPhoto1 from '@/assets/images/impact/environment/01.webp'
import envPhoto2 from '@/assets/images/impact/environment/03.webp'

// 13. Recognition
import recognitionPhoto1 from '@/assets/images/recognition/min-of-culture-2025/20.webp'
import recognitionPhoto2 from '@/assets/images/recognition/min-of-info-2022/05.webp'

const { isKhmer, t, lp } = useSiteLocale()

const quadBikePhoto = recreationCategories[0]?.items?.[0]?.src || ''
const pedalBoatPhoto = recreationCategories[1]?.items?.[0]?.src || ''

const ccMartItems = retailsCategories.find((c) => c.id === 'cc-mart')?.items || []
const romdoulItems = retailsCategories.find((c) => c.id === 'romdoul-malis-rout')?.items || []

const galleryPlaces = [
  {
    id: 'six-restaurants',
    route: '/experiences/dining',
    isRestaurantsShowcase: true,
    title: { en: 'Six Restaurants', km: 'ភោជនីយដ្ឋានទាំង ៦' },
    subtitle: {
      en: 'Signature dishes and Khmer culinary experiences across each of our six restaurants',
      km: 'មុខម្ហូបពិសេស និងបទពិសោធន៍អាហារតាមភោជនីយដ្ឋានទាំង ៦ របស់កោះស្លាកែត',
    },
    restaurants: [
      {
        slug: 'the-shore-cafe',
        isPosterPair: true,
        name: { en: 'The Shore Café', km: 'The Shore Café' },
        cuisine: { en: 'Noodles · Pasta · Café Plates', km: 'គុយទាវ · ស្ប៉ាហ្គេទី · អាហារកាហ្វេ' },
        photos: [
          {
            id: 'gal-shore-1',
            src: shoreDish1,
            caption: {
              en: 'The Shore Café — Beef Meatball Noodle Soup (Kuy Teav)',
              km: 'The Shore Café — គុយទាវប្រហិតសាច់គោ',
            },
            objectPosition: 'center 52%',
          },
          {
            id: 'gal-shore-2',
            src: shoreDish2,
            caption: {
              en: 'The Shore Café — Creamy Spaghetti Carbonara',
              km: 'The Shore Café — ស្ប៉ាហ្គេទីកាបូណារ៉ា',
            },
            objectPosition: 'center 52%',
          },
        ],
      },
      {
        slug: 'lertek',
        isPosterPair: true,
        name: { en: 'LERTEK', km: 'LERTEK (លើទឹក)' },
        cuisine: { en: 'Khmer Rice Plates & Grill', km: 'បាយភ្លៅមាន់ · បាយផាឡាក់ឡូវ' },
        photos: [
          {
            id: 'gal-lertek-1',
            src: lertekDish1,
            caption: {
              en: 'LERTEK — Honey-Glazed Roasted Chicken Rice',
              km: 'LERTEK — បាយភ្លៅមាន់ដុតទឹកឃ្មុំ',
            },
            objectPosition: 'center 54%',
          },
          {
            id: 'gal-lertek-2',
            src: lertekDish2,
            caption: {
              en: 'LERTEK — Braised Five-Spice Pork Rice (Bai Phak Lov)',
              km: 'LERTEK — បាយផាឡាក់ឡូវ',
            },
            objectPosition: 'center 54%',
          },
        ],
      },
      {
        slug: 'bok-leak',
        isPosterPair: true,
        name: { en: 'Bok Leak Food Court', km: 'ទីលានបុកល័ក្ខ (Bok Leak)' },
        cuisine: { en: 'Khmer Salads & Local Specialties', km: 'ម្ជូរចំរុះ · នំបញ្ចុកសម្លណាំយ៉ា' },
        photos: [
          {
            id: 'gal-bokleak-1',
            src: bokleakDish1,
            caption: {
              en: 'Bok Leak — Fresh Seasonal Fruit & Chili Dip Platter',
              km: 'ទីលានបុកល័ក្ខ — ម្ជូរចំរុះស្រស់ៗ',
            },
            objectPosition: 'center 52%',
          },
          {
            id: 'gal-bokleak-2',
            src: bokleakDish2,
            caption: {
              en: 'Bok Leak — Traditional Khmer Num Banh Chok Nam Ya',
              km: 'ទីលានបុកល័ក្ខ — នំបញ្ចុកសម្លណាំយ៉ា',
            },
            objectPosition: 'center 52%',
          },
        ],
      },
      {
        slug: 'lotus-pond',
        isPosterPair: false,
        name: { en: 'Lotus Pond', km: 'ភោជនីយដ្ឋាន Lotus Pond' },
        cuisine: { en: 'Khmer Heritage & Fine Dining', km: 'ម្ហូបខ្មែរប្រពៃណី និងឈុតអាហារពិសេស' },
        photos: [
          {
            id: 'gal-lotus-1',
            src: lotusDish1,
            caption: {
              en: 'Lotus Pond — Steamed Fish Amok & Traditional Khmer Feast Set',
              km: 'Lotus Pond — អាម៉ុកត្រីចំហុយស្លឹកចេក និងឈុតម្ហូបខ្មែរប្រពៃណី',
            },
            objectPosition: 'center 55%',
          },
          {
            id: 'gal-lotus-2',
            src: lotusDish2,
            caption: {
              en: 'Lotus Pond — Clay-Pot Khmer Specialties & Fresh Garden Herbs',
              km: 'Lotus Pond — ម្ហូបខ្មែរឆ្នាំងដី និងបន្លែធម្មជាតិស្រស់ៗ',
            },
            objectPosition: 'center 60%',
          },
        ],
      },
      {
        slug: 'kamping-pouy-ler',
        isPosterPair: false,
        name: { en: 'Kamping Pouy Ler', km: 'កំពីងពួយលើ (Kamping Pouy Ler)' },
        cuisine: { en: 'Family Clay-Pot & Regional Khmer', km: 'ម្ហូបខ្មែរគ្រួសារ និងសាលាឈើខាងលើ' },
        photos: [
          {
            id: 'gal-kler-1',
            src: kampingLerDish1,
            caption: {
              en: 'Kamping Pouy Ler — Family Khmer Clay-Pot & Shared Dishes',
              km: 'កំពីងពួយលើ — ឈុតម្ហូបគ្រួសារ និងសម្លប្រពៃណីខ្មែរ',
            },
            objectPosition: 'center 42%',
          },
          {
            id: 'gal-kler-2',
            src: kampingLerDish2,
            caption: {
              en: 'Kamping Pouy Ler — Upper Lakeside Timber Dining Pavilion',
              km: 'កំពីងពួយលើ — សាលាឈើទទួលទានអាហារមាត់បឹងផ្នែកខាងលើ',
            },
            objectPosition: 'center 45%',
          },
        ],
      },
      {
        slug: 'kamping-pouy-krom',
        isPosterPair: false,
        name: { en: 'Kamping Pouy Krom', km: 'កំពីងពួយក្រោម (Kamping Pouy Krom)' },
        cuisine: { en: 'Roasted Chicken & Floating-Hut Feast', km: 'មាន់ដុត និងឈុតអាហារខ្ចូសលើផ្ទៃទឹក' },
        photos: [
          {
            id: 'gal-kkrom-1',
            src: kampingKromDish1,
            caption: {
              en: 'Kamping Pouy Krom — Roasted Chicken & Lotus-Leaf Herb Platters',
              km: 'កំពីងពួយក្រោម — មាន់ដុត និងឈុតបន្លែស្លឹកឈូកក្នុងខ្ចូសលើផ្ទៃទឹក',
            },
            objectPosition: 'center 42%',
          },
          {
            id: 'gal-kkrom-2',
            src: kampingKromDish2,
            caption: {
              en: 'Kamping Pouy Krom — Lakeside Family Gathering & Khmer Feast',
              km: 'កំពីងពួយក្រោម — ការជួបជុំពិសាអាហារខ្មែរលើខ្ចូសមាត់ទឹក',
            },
            objectPosition: 'center 38%',
          },
        ],
      },
    ],
    photos: [],
  },
  {
    id: 'wedding',
    route: '/experiences/weddings',
    title: { en: 'Wedding', km: 'ពិធីមង្គលការ' },
    subtitle: {
      en: 'Sacred Khmer wedding rituals and timeless heritage celebrations',
      km: 'ពិធីមង្គលការប្រពៃណីខ្មែរដ៏ល្អផូរផង់ និងកក់ក្ដៅ',
    },
    photos: [
      {
        id: 'gal-wedding-1',
        src: weddingPhoto1,
        caption: {
          en: 'Traditional Khmer Buddhist wedding blessing ceremony at Koh Slaket',
          km: 'ពិធីសូត្រមន្ត និងប្រសិទ្ធពរជ័យមង្គលការប្រពៃណីខ្មែរនៅកោះស្លាកែត',
        },
        objectPosition: 'center 22%',
      },
      {
        id: 'gal-wedding-2',
        src: weddingPhoto2,
        caption: {
          en: 'Joyful Khmer wedding procession beneath our shaded green canopy',
          km: 'ក្បួនដង្ហែពិធីមង្គលការប្រពៃណីខ្មែរក្រោមម្លប់ធម្មជាតិបៃតង',
        },
        objectPosition: 'center 22%',
      },
    ],
  },
  {
    id: 'stays',
    route: '/experiences/stays',
    title: { en: 'Stays', km: 'ការស្នាក់នៅ' },
    subtitle: {
      en: 'Heritage Khmer timber houses and serene private garden villas',
      km: 'ផ្ទះឈើបុរាណខ្មែរ និងវីឡាសម្រាកឯកជនក្នុងសួនធម្មជាតិ',
    },
    photos: [
      {
        id: 'gal-stays-1',
        src: staysPhoto1,
        caption: {
          en: 'The Khmer House — Hand-crafted Khmer timber veranda and hospitality',
          km: 'ផ្ទះខ្មែរ — ស្ថាបត្យកម្មផ្ទះឈើបុរាណ និងបដិសណ្ឋារកិច្ចខ្មែរ',
        },
        objectPosition: 'center 25%',
      },
      {
        id: 'gal-stays-2',
        src: staysPhoto2,
        caption: {
          en: 'The French House — Refined contemporary villa suite at Koh Slaket',
          km: 'ផ្ទះបារាំង — បន្ទប់ស្នាក់នៅបែបប្រណីត និងផាសុកភាព',
        },
        objectPosition: 'center 50%',
      },
    ],
  },
  {
    id: 'recreation',
    route: '/experiences/recreation',
    title: { en: 'Recreation', km: 'ការកម្សាន្ត និងលំហែកាយ' },
    subtitle: {
      en: 'ATV trails, swan pedal boating and open-air family adventures',
      km: 'ជិះម៉ូតូកង់ ៤ ជិះទាទឹក និងសកម្មភាពកម្សាន្តសម្រាប់គ្រួសារ',
    },
    photos: [
      {
        id: 'gal-rec-1',
        src: quadBikePhoto,
        caption: {
          en: 'Quad Bike (ATV) adventure along scenic Koh Slaket resort trails',
          km: 'ជិះម៉ូតូកង់ ៤ (ATV) កម្សាន្តតាមផ្លូវធម្មជាតិជុំវិញកោះស្លាកែត',
        },
        objectPosition: 'center 30%',
      },
      {
        id: 'gal-rec-2',
        src: pedalBoatPhoto,
        caption: {
          en: 'Swan pedal boating across calm waters surrounded by greenery',
          km: 'ជិះទាទឹកកម្សាន្តលើផ្ទៃបឹងដ៏ស្ងប់ស្ងាត់អមដោយធម្មជាតិ',
        },
        objectPosition: 'center 35%',
      },
    ],
  },
  {
    id: 'retreat',
    route: '/experiences/retreats',
    title: { en: 'Retreat', km: 'កម្មវិធីសម្រាកស្ដារសុខភាព' },
    subtitle: {
      en: 'Natural Wellness Sanctuary and restorative healthspan experiences',
      km: 'ទីសម្រាកក្នុងធម្មជាតិ និងការរស់នៅប្រកបដោយសុខភាពល្អបានយូរ',
    },
    photos: [
      {
        id: 'gal-retreat-1',
        src: realExperienceCovers.wellnessDayTripper,
        caption: {
          en: 'Koh Slaket Natural Wellness Sanctuary — Quiet restoration in nature',
          km: 'ទីសម្រាកសុខុមាលភាពធម្មជាតិ កោះស្លាកែត',
        },
        objectPosition: 'center 40%',
      },
      {
        id: 'gal-retreat-2',
        src: realExperienceCovers.wellnessBoat,
        caption: {
          en: 'Serene wellness boat cruise across lotus-filled waterways',
          km: 'ដំណើរកម្សាន្តតាមទូកបន្ធូរអារម្មណ៍លើផ្ទៃទឹកស្រះឈូក',
        },
        objectPosition: 'center 40%',
      },
    ],
  },
  {
    id: 'culture',
    route: '/impact/culture',
    title: { en: 'Culture', km: 'វប្បធម៌ខ្មែរ' },
    subtitle: {
      en: 'Celebrating UNESCO Khmer Wedding heritage and living Cambodian arts',
      km: 'អបអរសាទរ «អាពាហ៍ពិពាហ៍ខ្មែរ» បេតិកភណ្ឌ UNESCO និងសិល្បៈវប្បធម៌ខ្មែរ',
    },
    photos: [
      {
        id: 'gal-culture-1',
        src: culturePhoto1,
        caption: {
          en: 'UNESCO Intangible Cultural Heritage — Khmer Wedding celebration at Koh Slaket',
          km: 'ការអបអរសាទរ «អាពាហ៍ពិពាហ៍ខ្មែរ» បេតិកភណ្ឌវប្បធម៌អរូបី UNESCO នៅកោះស្លាកែត',
        },
        objectPosition: 'center 35%',
      },
      {
        id: 'gal-culture-2',
        src: culturePhoto2,
        caption: {
          en: 'Preah Thong Holding Neang Neak’s Sbai — Iconic Khmer cultural ceremony',
          km: 'ពិធី «ព្រះថោងតោងស្បៃ» — ប្រពៃណីវប្បធម៌ខ្មែរដ៏ល្អផូរផង់',
        },
        objectPosition: 'center 22%',
      },
    ],
  },
  {
    id: 'people-skills',
    route: '/impact/people-skills',
    title: { en: 'People & Skills', km: 'ធនធានមនុស្ស និងជំនាញ' },
    subtitle: {
      en: 'Hospitality, service excellence and human development training',
      km: 'វគ្គបណ្ដុះបណ្ដាលជំនាញបដិសណ្ឋារកិច្ច សេវាកម្មម្ហូបអាហារ និងធនធានមនុស្ស',
    },
    photos: [
      {
        id: 'gal-people-1',
        src: peoplePhoto1,
        caption: {
          en: 'Mr. Pich Chetra conducting hospitality and F&B service training for staff',
          km: 'លោក ពេជ្រ ចិត្រា បើកវគ្គបណ្ដុះបណ្ដាលជំនាញបដិសណ្ឋារកិច្ចជូនបុគ្គលិកកោះស្លាកែត',
        },
        objectPosition: 'center 22%',
      },
      {
        id: 'gal-people-2',
        src: peoplePhoto2,
        caption: {
          en: 'Building professional mindset, teamwork and warm Cambodian guest care',
          km: 'ពង្រឹងផ្នត់គំនិតវិជ្ជាជីវៈ ការងារជាក្រុម និងសេវាកម្មអតិថិជនដ៏ឆ្នើម',
        },
        objectPosition: 'center 22%',
      },
    ],
  },
  {
    id: 'harmony',
    route: '/impact/family-wellbeing',
    title: { en: 'Harmony', km: 'សុខដុមរមនា (គូព្រេងព្រឹទ្ធ)' },
    subtitle: {
      en: 'KouPrenGPret role model couples strengthening Cambodian families',
      km: 'គូស្វាមីភរិយាគំរូ គូព្រេងព្រឹទ្ធ ពង្រឹងសុខដុមរមនាជីវិតគូ និងគ្រួសារ',
    },
    photos: [
      {
        id: 'gal-harmony-1',
        src: harmonyPhoto1,
        caption: {
          en: 'KouPrenGPret role model couple in traditional Khmer silk attire',
          km: 'គូស្វាមីភរិយាគំរូ គូព្រេងព្រឹទ្ធ ក្នុងសម្លៀកបំពាក់ប្រពៃណីខ្មែរ',
        },
        objectPosition: 'center 20%',
      },
      {
        id: 'gal-harmony-2',
        src: harmonyPhoto2,
        caption: {
          en: 'Celebrating enduring love, respect and family harmony at Koh Slaket',
          km: 'លើកតម្កើងសេចក្ដីស្រឡាញ់ ការគោរព និងសុខដុមរមនាគ្រួសារនៅកោះស្លាកែត',
        },
        objectPosition: 'center 20%',
      },
    ],
  },
  {
    id: 'community',
    route: '/impact/community',
    title: { en: 'Community', km: 'សហគមន៍' },
    subtitle: {
      en: 'Open-air community markets, local artisans and warm public gatherings',
      km: 'ផ្សារសហគមន៍ សិប្បករក្នុងស្រុក និងការជួបជុំដ៏កក់ក្ដៅ',
    },
    photos: [
      {
        id: 'gal-community-1',
        src: communityPhoto1,
        caption: {
          en: 'Tree-shaded community market connecting local entrepreneurs and families',
          km: 'ផ្សារសហគមន៍ក្រោមម្លប់ឈើបៃតង ផ្សារភ្ជាប់អាជីវករក្នុងស្រុក និងគ្រួសារ',
        },
        objectPosition: 'center 22%',
      },
      {
        id: 'gal-community-2',
        src: communityPhoto2,
        caption: {
          en: 'Traditional Khmer cakes, fresh fruit and welcoming community hospitality',
          km: 'នំប្រពៃណីខ្មែរ ផ្លែឈើស្រស់ និងបដិសណ្ឋារកិច្ចដ៏កក់ក្ដៅជូនសហគមន៍',
        },
        objectPosition: 'center 25%',
      },
    ],
  },
  {
    id: 'environment',
    route: '/impact/environment',
    title: { en: 'Environment', km: 'បរិស្ថាន' },
    subtitle: {
      en: '100,000 m² of waterways, shaded green canopy and natural architecture',
      km: 'ផ្ទៃដីធម្មជាតិ ១០០,០០០ ម៉ែត្រការ៉េ ផ្ទៃទឹក និងគម្របដើមឈើបៃតង',
    },
    photos: [
      {
        id: 'gal-env-1',
        src: envPhoto1,
        caption: {
          en: 'Orchid-lined timber footbridge over Koh Slaket’s tranquil waterways',
          km: 'ស្ពានឈើផ្កាអ័រគីដេឆ្លងកាត់ផ្ទៃទឹកដ៏ស្ងប់ស្ងាត់នៅកោះស្លាកែត',
        },
        objectPosition: 'center 50%',
      },
      {
        id: 'gal-env-2',
        src: envPhoto2,
        caption: {
          en: 'Lush green waterfront walkway shaded by cascading vines and trees',
          km: 'ផ្លូវដើរមាត់ទឹកគ្របដណ្ដប់ដោយធម្មជាតិបៃតង និងផ្កាចម្រុះពណ៌',
        },
        objectPosition: 'center 40%',
      },
    ],
  },
  {
    id: 'cc-mart',
    route: '/experiences/dining',
    title: { en: 'C & C Mart', km: 'ហាង C & C Mart' },
    subtitle: {
      en: 'Resort convenience store offering daily essentials, drinks and souvenirs',
      km: 'ហាងទំនិញក្នុងរមណីយដ្ឋាន ផ្ដល់ជូនភេសជ្ជៈ គ្រឿងប្រើប្រាស់ និងវត្ថុអនុស្សាវរីយ៍',
    },
    photos: [
      {
        id: 'gal-ccmart-1',
        src: ccMartItems[0]?.src || '',
        caption: {
          en: 'Friendly everyday service at C & C Mart inside Koh Slaket Resort',
          km: 'សេវាកម្មរួសរាយរាក់ទាក់នៅហាង C & C Mart ក្នុងរមណីយដ្ឋានកោះស្លាកែត',
        },
        objectPosition: 'center 25%',
      },
      {
        id: 'gal-ccmart-2',
        src: ccMartItems[3]?.src || ccMartItems[1]?.src || '',
        caption: {
          en: 'Clean, bright interior at C & C Mart for visiting families and guests',
          km: 'បរិយាកាសស្អាតទំនើប និងងាយស្រួលសម្រាប់ភ្ញៀវនៅហាង C & C Mart',
        },
        objectPosition: 'center 45%',
      },
    ],
  },
  {
    id: 'romdoul-malis-rout',
    route: '/experiences/cultural-experiences',
    isPortraitPair: true,
    title: { en: 'Romdoul Malis Rout', km: 'រំដួលម្លិះរួត' },
    subtitle: {
      en: 'Authentic Cambodian craft, traditional silk and exquisite Khmer jewelry',
      km: 'ស្នាដៃប្រណីត រក្សាព្រលឹងវប្បធម៌ខ្មែរ — សូត្រខ្មែរ និងគ្រឿងអលង្ការប្រពៃណី',
    },
    photos: [
      {
        id: 'gal-romdoul-1',
        src: romdoulItems[0]?.src || '',
        caption: {
          en: 'Romdoul Malis Rout — Exquisite Cambodian traditional jewelry and craft',
          km: 'រំដួលម្លិះរួត — ស្នាដៃគ្រឿងអលង្ការ និងសិប្បកម្មប្រពៃណីខ្មែរប្រណីត',
        },
        objectPosition: 'center top',
      },
      {
        id: 'gal-romdoul-2',
        src: romdoulItems[3]?.src || romdoulItems[1]?.src || '',
        caption: {
          en: 'Romdoul Malis Rout — Authentic Khmer silk weaving and royal heritage',
          km: 'រំដួលម្លិះរួត — សូត្រខ្មែរ និងអត្តសញ្ញាណសិប្បកម្មវប្បធម៌ខ្មែរ',
        },
        objectPosition: 'center top',
      },
    ],
  },
  {
    id: 'recognition',
    route: '/about/recognition',
    title: { en: 'Recognition', km: 'ការទទួលស្គាល់' },
    subtitle: {
      en: 'Official Memoranda of Understanding with Royal Government ministries',
      km: 'អនុស្សរណៈយោគយល់គ្នាផ្លូវការជាមួយក្រសួងពាក់ព័ន្ធ និងការទទួលស្គាល់សាធារណៈ',
    },
    photos: [
      {
        id: 'gal-recog-1',
        src: recognitionPhoto1,
        caption: {
          en: 'MoU Ceremony with the Ministry of Culture and Fine Arts (18 February 2025)',
          km: 'ពិធីចុះអនុស្សរណៈជាមួយក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ (១៨ កុម្ភៈ ២០២៥)',
        },
        objectPosition: 'center 20%',
      },
      {
        id: 'gal-recog-2',
        src: recognitionPhoto2,
        caption: {
          en: 'MoU Signing with National Television of Cambodia (TVK) & Ministry of Information',
          km: 'ពិធីចុះអនុស្សរណៈជាមួយទូរទស្សន៍ជាតិកម្ពុជា (ទទក) និងក្រសួងព័ត៌មាន',
        },
        objectPosition: 'center 28%',
      },
    ],
  },
].map((place) => ({
  ...place,
  photos: place.photos.filter((p) => Boolean(p.src)),
}))

const activePlaceId = ref('all')
const viewerOpen = ref(false)
const viewerIndex = ref(0)

const visiblePlaces = computed(() =>
  activePlaceId.value === 'all'
    ? galleryPlaces
    : galleryPlaces.filter((p) => p.id === activePlaceId.value),
)

const allFlatPhotos = computed(() => {
  const flat = []
  for (const place of galleryPlaces) {
    if (place.restaurants?.length) {
      for (const rest of place.restaurants) {
        for (const photo of rest.photos) {
          flat.push({
            id: photo.id,
            src: photo.src,
            alt: t(photo.caption),
            caption: t(photo.caption),
            eyebrow: `${t(place.title)} · ${t(rest.name)}`,
          })
        }
      }
    }
    for (const photo of place.photos) {
      flat.push({
        id: photo.id,
        src: photo.src,
        alt: t(photo.caption),
        caption: t(photo.caption),
        eyebrow: t(place.title),
      })
    }
  }
  return flat
})

function openPhotoById(photoId) {
  const idx = allFlatPhotos.value.findIndex((p) => p.id === photoId)
  viewerIndex.value = idx >= 0 ? idx : 0
  viewerOpen.value = true
}
</script>

<template>
  <div class="og-wrap">
    <!-- HEADER -->
    <div class="og-head">
      <div>
        <span class="og-kicker">
          {{ isKhmer ? 'វិចិត្រសាលរូបភាពផ្លូវការ' : 'Official Visual Showcase' }}
        </span>
        <h2>
          {{
            isKhmer
              ? 'រូបភាពពិសេសតាមទីតាំង និងផ្នែកសំខាន់ៗទាំង ១៣'
              : 'Highlights Across All 13 Koh Slaket Destinations & Pillars'
          }}
        </h2>
      </div>
      <span class="og-count-pill">
        {{
          isKhmer
            ? `${galleryPlaces.length} ផ្នែក · ${allFlatPhotos.length} រូបភាព`
            : `${galleryPlaces.length} Highlights · ${allFlatPhotos.length} Photos`
        }}
      </span>
    </div>

    <!-- QUICK PLACE FILTER PILLS -->
    <div
      class="og-filter-bar"
      role="tablist"
      :aria-label="isKhmer ? 'ជ្រើសរើសផ្នែក' : 'Filter gallery by highlight'"
    >
      <button
        type="button"
        role="tab"
        class="og-pill"
        :class="{ 'is-active': activePlaceId === 'all' }"
        :aria-selected="activePlaceId === 'all'"
        @click="activePlaceId = 'all'"
      >
        {{ isKhmer ? 'ទាំងអស់ (១៣)' : 'All (13)' }}
      </button>
      <button
        v-for="place in galleryPlaces"
        :key="place.id"
        type="button"
        role="tab"
        class="og-pill"
        :class="{ 'is-active': activePlaceId === place.id }"
        :aria-selected="activePlaceId === place.id"
        @click="activePlaceId = place.id"
      >
        {{ t(place.title) }}
      </button>
    </div>

    <!-- 13 PLACE SHOWCASE BLOCKS (2 DISTINCT CURATED PHOTOS PER PLACE) -->
    <div class="og-places-stack">
      <section
        v-for="place in visiblePlaces"
        :key="place.id"
        class="og-place-block"
      >
        <header class="og-place-head">
          <div class="og-place-copy">
            <h3>{{ t(place.title) }}</h3>
            <p>{{ t(place.subtitle) }}</p>
          </div>
          <RouterLink :to="lp(place.route)" class="og-explore-link">
            {{ isKhmer ? 'ចូលមើលផ្នែកនេះ' : 'Explore' }} →
          </RouterLink>
        </header>

        <!-- SPECIAL 6-RESTAURANT CULINARY GRID (DISHES PER RESTAURANT) -->
        <div v-if="place.isRestaurantsShowcase && place.restaurants?.length" class="og-rest-grid">
          <article
            v-for="rest in place.restaurants"
            :key="rest.slug"
            class="og-rest-card"
          >
            <div class="og-rest-head">
              <div>
                <h4>{{ t(rest.name) }}</h4>
                <span class="og-rest-cuisine">{{ t(rest.cuisine) }}</span>
              </div>
              <RouterLink :to="lp(`/dining/${rest.slug}`)" class="og-rest-link">
                {{ isKhmer ? 'ម៉ឺនុយ' : 'Menu' }} →
              </RouterLink>
            </div>

            <div
              class="og-rest-pair"
              :class="{ 'is-poster': rest.isPosterPair }"
            >
              <button
                v-for="photo in rest.photos"
                :key="photo.id"
                type="button"
                class="og-rest-tile"
                :aria-label="t(photo.caption)"
                @click="openPhotoById(photo.id)"
              >
                <img
                  :src="photo.src"
                  :alt="t(photo.caption)"
                  :style="{ objectPosition: photo.objectPosition || 'center center' }"
                  loading="lazy"
                  decoding="async"
                />
                <div class="og-scrim" aria-hidden="true"></div>
                <span class="og-zoom-chip" aria-hidden="true">
                  {{ isKhmer ? 'ពង្រីក' : 'View' }}
                </span>
              </button>
            </div>
          </article>
        </div>

        <!-- STANDARD 2-PHOTO PAIR GRID -->
        <div
          v-else
          class="og-pair-grid"
          :class="{ 'is-portrait-pair': place.isPortraitPair }"
        >
          <button
            v-for="photo in place.photos"
            :key="photo.id"
            type="button"
            class="og-photo-card"
            :aria-label="t(photo.caption)"
            @click="openPhotoById(photo.id)"
          >
            <div class="og-frame">
              <img
                :src="photo.src"
                :alt="t(photo.caption)"
                :style="{ objectPosition: photo.objectPosition || 'center center' }"
                loading="lazy"
                decoding="async"
              />
              <div class="og-scrim" aria-hidden="true"></div>
              <span class="og-zoom-chip" aria-hidden="true">
                {{ isKhmer ? 'ពង្រីក' : 'View' }}
              </span>
            </div>
            <p class="og-caption">{{ t(photo.caption) }}</p>
          </button>
        </div>
      </section>
    </div>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="allFlatPhotos"
      :initial-index="viewerIndex"
      :title="isKhmer ? 'វិចិត្រសាលរូបភាពផ្លូវការ កោះស្លាកែត' : 'Koh Slaket Official Gallery'"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.og-wrap {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.og-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
}

.og-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 4px;
}

html[lang='km'] .og-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.og-head h2 {
  font-size: clamp(1.38rem, 2.5vw, 1.98rem);
  color: #481d29;
  line-height: 1.3;
  margin: 0;
}

html[lang='km'] .og-head h2 {
  line-height: 1.54;
}

.og-count-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
}

/* FILTER BAR */
.og-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 6px;
}

.og-pill {
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid #e4d8c1;
  background-color: #faf6ee;
  color: #481d29;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.og-pill:hover {
  border-color: #c8a256;
}

.og-pill.is-active {
  background-color: #481d29;
  border-color: #481d29;
  color: #faf6ee;
}

/* PLACES STACK */
.og-places-stack {
  display: flex;
  flex-direction: column;
  gap: 44px;
}

.og-place-block {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-top: 28px;
  border-top: 1px solid #ece3d2;
}

.og-place-block:first-child {
  padding-top: 4px;
  border-top: none;
}

.og-place-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
}

.og-place-copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.og-place-copy h3 {
  font-size: clamp(1.22rem, 2vw, 1.55rem);
  color: #481d29;
  line-height: 1.3;
  margin: 0;
}

html[lang='km'] .og-place-copy h3 {
  line-height: 1.52;
}

.og-place-copy p {
  font-size: 0.9rem;
  color: #6b5b61;
  line-height: 1.65;
  margin: 0;
}

.og-explore-link {
  font-size: 0.84rem;
  font-weight: 700;
  color: #8c6623;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.og-explore-link:hover {
  color: #481d29;
}

/* 6-RESTAURANT CULINARY SHOWCASE GRID */
.og-rest-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.og-rest-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 15px;
  border-radius: 16px;
  border: 1px solid #e6dcc8;
  background-color: #faf6ee;
  transition: border-color 0.24s ease, box-shadow 0.24s ease;
}

.og-rest-card:hover {
  border-color: #c8a256;
  box-shadow: 0 12px 28px rgba(72, 29, 41, 0.08);
}

.og-rest-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.og-rest-head h4 {
  font-size: 1rem;
  color: #481d29;
  line-height: 1.35;
  margin: 0 0 2px;
}

.og-rest-cuisine {
  display: block;
  font-size: 0.76rem;
  color: #7c645a;
  line-height: 1.45;
}

.og-rest-link {
  flex-shrink: 0;
  font-size: 0.76rem;
  font-weight: 700;
  color: #8c6623;
  white-space: nowrap;
  padding-top: 2px;
  transition: color 0.2s ease;
}

.og-rest-link:hover {
  color: #481d29;
}

.og-rest-pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px;
}

.og-rest-tile {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 0;
  border: 1px solid #e4d8c1;
  border-radius: 10px;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
}

.og-rest-pair.is-poster .og-rest-tile {
  aspect-ratio: 3 / 4;
}

.og-rest-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.og-rest-tile:hover img {
  transform: scale(1.05);
}

.og-rest-tile:hover .og-scrim {
  opacity: 1;
}

.og-rest-tile:hover .og-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

/* 2-PHOTO PAIR GRID */
.og-pair-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.og-pair-grid.is-portrait-pair {
  max-width: 780px;
}

.og-photo-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  border-radius: 16px;
  border: 1px solid #e8dfd0;
  background-color: #ffffff;
  overflow: hidden;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 6px 22px rgba(72, 29, 41, 0.05);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.og-photo-card:hover {
  transform: translateY(-4px);
  border-color: #c8a256;
  box-shadow: 0 16px 36px rgba(72, 29, 41, 0.12);
}

.og-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  background-color: #f3ede2;
}

.og-pair-grid.is-portrait-pair .og-frame {
  aspect-ratio: 3 / 4;
  background-color: #241016;
}

.og-frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.og-photo-card:hover .og-frame img {
  transform: scale(1.045);
}

.og-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(36, 13, 21, 0.38) 100%);
  opacity: 0;
  transition: opacity 0.26s ease;
  pointer-events: none;
}

.og-photo-card:hover .og-scrim {
  opacity: 1;
}

.og-zoom-chip {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.og-photo-card:hover .og-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

.og-caption {
  padding: 13px 16px 15px;
  font-size: 0.88rem;
  color: #4a3d42;
  line-height: 1.62;
  margin: 0;
  background-color: #ffffff;
}

html[lang='km'] .og-caption {
  line-height: 1.84;
}

@media (max-width: 1024px) {
  .og-rest-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .og-filter-bar {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding-bottom: 4px;
  }

  .og-filter-bar::-webkit-scrollbar {
    display: none;
  }

  .og-pill {
    flex: 0 0 auto;
    white-space: nowrap;
  }
}

@media (max-width: 680px) {
  .og-places-stack {
    gap: 34px;
  }

  .og-rest-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .og-pair-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .og-pair-grid.is-portrait-pair {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
}
</style>
