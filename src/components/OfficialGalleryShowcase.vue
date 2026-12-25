<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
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
        srcByLang: romdoulItems[0]?.srcByLang || null,
        caption: {
          en: 'Romdoul Malis Rout — Exquisite Cambodian traditional jewelry and craft',
          km: 'រំដួលម្លិះរួត — ស្នាដៃគ្រឿងអលង្ការ និងសិប្បកម្មប្រពៃណីខ្មែរប្រណីត',
        },
        objectPosition: 'center top',
      },
      {
        id: 'gal-romdoul-2',
        src: romdoulItems[1]?.src || romdoulItems[0]?.src || '',
        srcByLang: romdoulItems[1]?.srcByLang || romdoulItems[0]?.srcByLang || null,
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

const GALLERY_GROUPS = [
  {
    id: 'all',
    label: { en: 'All Photos', km: 'រូបភាពទាំងអស់' },
    placeIds: null,
  },
  {
    id: 'resort-dining',
    label: { en: 'Resort & Dining', km: 'រមណីយដ្ឋាន និងអាហារ' },
    placeIds: ['six-restaurants', 'wedding', 'stays', 'recreation', 'retreat'],
  },
  {
    id: 'culture-impact',
    label: { en: 'Culture & Impact', km: 'វប្បធម៌ និងផលជះ' },
    placeIds: ['culture', 'people-skills', 'harmony', 'community', 'environment'],
  },
  {
    id: 'retail-recognition',
    label: { en: 'Retail & Recognition', km: 'លក់រាយ និងការទទួលស្គាល់' },
    placeIds: ['cc-mart', 'romdoul-malis-rout', 'recognition'],
  },
]

const activeGroupId = ref('all')
const activePlaceId = ref('all')
const dropdownOpen = ref(false)
const dropdownRef = ref(null)
const showAllPhotos = ref(false)
const viewerOpen = ref(false)
const viewerIndex = ref(0)

const INITIAL_VISIBLE = 12

function resolvePhotoSrc(photo) {
  if (photo?.srcByLang) {
    return (isKhmer.value ? photo.srcByLang.km : photo.srcByLang.en) || photo.src
  }
  return photo?.src || ''
}

function getPlacePhotos(place) {
  const list = []
  if (place.restaurants?.length) {
    for (const rest of place.restaurants) {
      for (const photo of rest.photos) {
        list.push({
          id: photo.id,
          src: resolvePhotoSrc(photo),
          alt: t(photo.caption),
          caption: t(photo.caption),
          eyebrow: `${t(place.title)} · ${t(rest.name)}`,
          tag: t(rest.name),
          route: rest.slug ? `/dining/${rest.slug}` : place.route,
          objectPosition: photo.objectPosition || 'center center',
          isPortrait: Boolean(rest.isPosterPair),
          placeId: place.id,
        })
      }
    }
  }
  for (const photo of place.photos) {
    list.push({
      id: photo.id,
      src: resolvePhotoSrc(photo),
      alt: t(photo.caption),
      caption: t(photo.caption),
      eyebrow: t(place.title),
      tag: t(place.title),
      route: place.route,
      objectPosition: photo.objectPosition || 'center center',
      isPortrait: Boolean(place.isPortraitPair),
      placeId: place.id,
    })
  }
  return list
}

const allFlatPhotos = computed(() => galleryPlaces.flatMap((place) => getPlacePhotos(place)))

const activePlace = computed(() =>
  activePlaceId.value === 'all'
    ? null
    : galleryPlaces.find((p) => p.id === activePlaceId.value) || null,
)

const filteredPhotos = computed(() => {
  if (activePlace.value) {
    return getPlacePhotos(activePlace.value)
  }
  const grp = GALLERY_GROUPS.find((g) => g.id === activeGroupId.value)
  if (!grp || !grp.placeIds) {
    return allFlatPhotos.value
  }
  return allFlatPhotos.value.filter((p) => grp.placeIds.includes(p.placeId))
})

const visiblePhotos = computed(() => {
  if (showAllPhotos.value || activePlace.value || filteredPhotos.value.length <= INITIAL_VISIBLE) {
    return filteredPhotos.value
  }
  return filteredPhotos.value.slice(0, INITIAL_VISIBLE)
})

const hiddenCount = computed(() =>
  activePlace.value ? 0 : Math.max(0, filteredPhotos.value.length - INITIAL_VISIBLE),
)

const dropdownLabel = computed(() => {
  if (activePlace.value) return t(activePlace.value.title)
  return isKhmer.value ? `គ្រប់ផ្នែកទាំង ${galleryPlaces.length}` : `All ${galleryPlaces.length} Collections`
})

function placePhotoCount(place) {
  let count = place.photos.length
  if (place.restaurants?.length) {
    for (const r of place.restaurants) count += r.photos.length
  }
  return count
}

function selectGroup(groupId) {
  activeGroupId.value = groupId
  activePlaceId.value = 'all'
  showAllPhotos.value = false
  dropdownOpen.value = false
}

function selectPlace(placeId) {
  activePlaceId.value = placeId
  if (placeId !== 'all') {
    const matchedGrp = GALLERY_GROUPS.find((g) => g.placeIds?.includes(placeId))
    activeGroupId.value = matchedGrp ? matchedGrp.id : 'all'
  }
  showAllPhotos.value = false
  dropdownOpen.value = false
}

function openPhotoById(photoId) {
  const idx = filteredPhotos.value.findIndex((p) => p.id === photoId)
  viewerIndex.value = idx >= 0 ? idx : 0
  viewerOpen.value = true
}

function handleDocClick(e) {
  if (!dropdownOpen.value) return
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    dropdownOpen.value = false
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape' && dropdownOpen.value) {
    dropdownOpen.value = false
  }
}

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.addEventListener('click', handleDocClick)
    document.addEventListener('keydown', handleKeydown)
  }
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('click', handleDocClick)
    document.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <div class="og-wrap">
    <!-- 1. CLEAN EDITORIAL HEADER -->
    <header class="og-head">
      <div>
        <span class="eyebrow">
          {{ isKhmer ? 'វិចិត្រសាលរូបភាពផ្លូវការ' : 'Official Visual Showcase' }}
        </span>
        <h2>
          {{
            isKhmer
              ? 'វិចិត្រសាលរូបភាពតាមទីតាំង និងផ្នែកសំខាន់ៗទាំង ១៣'
              : 'Highlights Across All 13 Koh Slaket Destinations'
          }}
        </h2>
      </div>

      <div class="og-head-stat">
        <span class="og-stat-num">{{ filteredPhotos.length }}</span>
        <span class="og-stat-label">
          {{ isKhmer ? 'រូបភាពផ្លូវការ' : 'Official Photos' }}
        </span>
      </div>
    </header>

    <!-- 2. SINGLE-ROW CLEAN FILTER BAR (4 GROUP TABS LEFT + LUXURY DROPDOWN RIGHT) -->
    <div class="og-toolbar">
      <div
        class="og-group-tabs"
        role="tablist"
        :aria-label="isKhmer ? 'ក្រុមរូបភាព' : 'Gallery groups'"
      >
        <button
          v-for="grp in GALLERY_GROUPS"
          :key="grp.id"
          type="button"
          role="tab"
          class="og-group-tab"
          :class="{ 'is-active': activePlaceId === 'all' && activeGroupId === grp.id }"
          :aria-selected="activePlaceId === 'all' && activeGroupId === grp.id"
          @click="selectGroup(grp.id)"
        >
          {{ t(grp.label) }}
        </button>
      </div>

      <!-- Luxury Antique Gold Underline Dropdown for all 13 Collections -->
      <div ref="dropdownRef" class="og-dropdown">
        <button
          type="button"
          class="og-dropdown-trigger"
          :class="{ 'is-open': dropdownOpen }"
          :aria-expanded="dropdownOpen"
          aria-haspopup="listbox"
          @click="dropdownOpen = !dropdownOpen"
        >
          <span class="og-dd-kicker">{{ isKhmer ? 'ទីតាំង / ផ្នែក' : 'Collection' }}</span>
          <span class="og-dd-value">{{ dropdownLabel }}</span>
          <svg
            class="og-dd-chev"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        <Transition name="og-dd-fade">
          <ul v-if="dropdownOpen" class="og-dropdown-menu" role="listbox">
            <li>
              <button
                type="button"
                class="og-dd-option"
                :class="{ 'is-active': activePlaceId === 'all' }"
                @click="selectPlace('all')"
              >
                <span class="og-dd-opt-title">
                  {{ isKhmer ? `គ្រប់ផ្នែកទាំង ${galleryPlaces.length}` : `All ${galleryPlaces.length} Collections` }}
                </span>
                <span class="og-dd-opt-meta">{{ allFlatPhotos.length }}</span>
              </button>
            </li>
            <li v-for="place in galleryPlaces" :key="place.id">
              <button
                type="button"
                class="og-dd-option"
                :class="{ 'is-active': activePlaceId === place.id }"
                @click="selectPlace(place.id)"
              >
                <span class="og-dd-opt-title">{{ t(place.title) }}</span>
                <span class="og-dd-opt-meta">{{ placePhotoCount(place) }}</span>
              </button>
            </li>
          </ul>
        </Transition>
      </div>
    </div>

    <!-- 3. OPTIONAL CONTEXT STRIP WHEN VIEWING A SPECIFIC COLLECTION -->
    <div v-if="activePlace" class="og-collection-bar">
      <div>
        <h3>{{ t(activePlace.title) }}</h3>
        <p>{{ t(activePlace.subtitle) }}</p>
      </div>
      <RouterLink :to="lp(activePlace.route)" class="og-explore-link">
        <span>{{ isKhmer ? 'ចូលមើលទំព័រផ្នែកនេះ' : 'Explore Full Page' }}</span>
        <span aria-hidden="true">→</span>
      </RouterLink>
    </div>

    <!-- 4. UNIFIED CLEAN BORDERLESS 3-COLUMN PHOTOGRAPHY WALL -->
    <Transition name="og-fade" mode="out-in">
      <div :key="`${activeGroupId}-${activePlaceId}`" class="og-grid-wrap">
        <div
          class="og-grid"
          :class="{
            'is-pair': visiblePhotos.length === 2,
            'is-portrait-pair': Boolean(activePlace?.isPortraitPair),
          }"
        >
          <button
            v-for="photo in visiblePhotos"
            :key="photo.id"
            type="button"
            class="og-card"
            :aria-label="photo.caption"
            @click="openPhotoById(photo.id)"
          >
            <div class="og-frame" :class="{ 'is-portrait': Boolean(activePlace?.isPortraitPair) }">
              <img
                :src="photo.src"
                :alt="photo.caption"
                :style="{ objectPosition: photo.objectPosition }"
                loading="lazy"
                decoding="async"
              />
              <span class="og-hover-veil" aria-hidden="true"></span>
              <span class="og-hover-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M15 3h6v6" />
                  <path d="M9 21H3v-6" />
                  <path d="M21 3l-7 7" />
                  <path d="M3 21l7-7" />
                </svg>
              </span>
            </div>

            <div class="og-card-body">
              <span class="og-card-tag">{{ photo.tag }}</span>
              <p class="og-caption">{{ photo.caption }}</p>
            </div>
          </button>
        </div>

        <div v-if="hiddenCount > 0" class="og-expand-row">
          <button
            type="button"
            class="og-expand-btn"
            @click="showAllPhotos = !showAllPhotos"
          >
            <template v-if="!showAllPhotos">
              {{
                isKhmer
                  ? `បង្ហាញរូបភាពបន្ថែម (+${hiddenCount})`
                  : `Show ${hiddenCount} More Photos`
              }}
            </template>
            <template v-else>
              {{ isKhmer ? 'បង្ហាញតិចវិញ' : 'Show Fewer Photos' }}
            </template>
          </button>
        </div>
      </div>
    </Transition>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="filteredPhotos"
      :initial-index="viewerIndex"
      :title="activePlace ? t(activePlace.title) : (isKhmer ? 'វិចិត្រសាលរូបភាពផ្លូវការ កោះស្លាកែត' : 'Koh Slaket Official Gallery')"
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

/* 1. EDITORIAL HEADER */
.og-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px 28px;
  flex-wrap: wrap;
}

.og-head h2 {
  font-family: var(--font-display-en);
  font-size: clamp(1.48rem, 2.6vw, 2.15rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.26;
  margin: 8px 0 0;
}

html[lang='km'] .og-head h2 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.22rem, 2.2vw, 1.72rem);
  line-height: 1.6;
  letter-spacing: 0;
}

.og-head-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding-left: 22px;
  border-left: 1px solid rgba(166, 124, 53, 0.32);
}

.og-stat-num {
  font-family: var(--font-display-en);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
  color: #481d29;
}

.og-stat-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #8a6424;
  white-space: nowrap;
}

/* 2. SINGLE-ROW TOOLBAR (GROUP TABS + LUXURY DROPDOWN) */
.og-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px 32px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
}

.og-group-tabs {
  display: flex;
  align-items: center;
  gap: clamp(18px, 2.4vw, 30px);
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.og-group-tabs::-webkit-scrollbar {
  display: none;
}

.og-group-tab {
  position: relative;
  flex-shrink: 0;
  padding: 6px 0 14px;
  border: none;
  background: transparent;
  color: #6b5c61;
  font-size: 0.88rem;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.2s ease;
}

.og-group-tab::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2.5px;
  background: #a67c35;
  transform: scaleX(0);
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.og-group-tab:hover {
  color: #481d29;
}

.og-group-tab.is-active {
  color: #481d29;
  font-weight: 700;
}

.og-group-tab.is-active::after {
  transform: scaleX(1);
}

/* Luxury Antique Gold Underline Dropdown */
.og-dropdown {
  position: relative;
  flex-shrink: 0;
  padding-bottom: 8px;
}

.og-dropdown-trigger {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 230px;
  padding: 6px 2px 7px;
  border: none;
  border-bottom: 1.5px solid rgba(166, 124, 53, 0.6);
  background: transparent;
  color: #481d29;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.og-dropdown-trigger:hover,
.og-dropdown-trigger.is-open {
  border-bottom-color: #481d29;
}

.og-dd-kicker {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8a6424;
}

html[lang='km'] .og-dd-kicker {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.76rem;
}

.og-dd-value {
  flex: 1;
  text-align: left;
  font-size: 0.86rem;
  font-weight: 700;
  color: #481d29;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.og-dd-chev {
  color: #8a6424;
  transition: transform 0.22s ease;
}

.og-dropdown-trigger.is-open .og-dd-chev {
  transform: rotate(180deg);
}

.og-dropdown-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 4px);
  z-index: 40;
  width: 280px;
  max-height: 360px;
  overflow-y: auto;
  list-style: none;
  margin: 0;
  padding: 8px;
  border-radius: 14px;
  background: #481d29;
  box-shadow: 0 22px 48px rgba(24, 8, 13, 0.36);
  border: 1px solid rgba(232, 202, 137, 0.26);
}

.og-dd-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 9px 12px;
  border-radius: 9px;
  border: none;
  background: transparent;
  color: rgba(247, 242, 232, 0.9);
  font-size: 0.84rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.og-dd-option:hover {
  background: rgba(232, 202, 137, 0.14);
  color: #fff6e0;
}

.og-dd-option.is-active {
  background: rgba(166, 124, 53, 0.28);
  color: #f3dc9f;
  font-weight: 700;
}

.og-dd-opt-meta {
  font-size: 0.75rem;
  font-weight: 700;
  color: #e8ca89;
  opacity: 0.85;
}

.og-dd-fade-enter-active,
.og-dd-fade-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.og-dd-fade-enter-from,
.og-dd-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* 3. COLLECTION CONTEXT STRIP */
.og-collection-bar {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px 28px;
  flex-wrap: wrap;
}

.og-collection-bar h3 {
  font-family: var(--font-display-en);
  font-size: clamp(1.26rem, 2.1vw, 1.62rem);
  font-weight: 600;
  color: #481d29;
  margin: 0 0 4px;
}

html[lang='km'] .og-collection-bar h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.12rem, 1.9vw, 1.42rem);
}

.og-collection-bar p {
  margin: 0;
  font-size: 0.9rem;
  color: #5a4b50;
  line-height: 1.7;
}

.og-explore-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding-bottom: 3px;
  font-size: 0.86rem;
  font-weight: 700;
  color: #481d29;
  white-space: nowrap;
  border-bottom: 1.5px solid rgba(166, 124, 53, 0.55);
  transition: color 0.2s ease, border-color 0.2s ease;
}

.og-explore-link:hover {
  color: #8a6424;
  border-bottom-color: #a67c35;
}

/* 4. UNIFIED BORDERLESS 3-COLUMN CHAMPAGNE-GOLD PHOTOGRAPHY WALL */
.og-grid-wrap {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.og-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(18px, 2.2vw, 24px);
  align-items: stretch;
}

.og-grid.is-pair {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.og-grid.is-portrait-pair {
  grid-template-columns: repeat(2, minmax(0, 400px));
}

.og-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  border: none;
  border-radius: 16px;
  overflow: hidden;
  background: var(--card-surface);
  box-shadow: var(--shadow-soft);
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.og-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.og-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
}

.og-frame.is-portrait {
  aspect-ratio: 3 / 4;
  background: #241016;
}

.og-frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.og-card:hover .og-frame img {
  transform: scale(1.045);
}

.og-card-body {
  flex: 1;
  padding: 15px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.og-card-tag {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8a6424;
}

html[lang='km'] .og-card-tag {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.78rem;
  font-weight: 600;
}

.og-caption {
  margin: 0;
  font-size: 0.88rem;
  font-weight: 600;
  color: #481d29;
  line-height: 1.56;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

html[lang='km'] .og-caption {
  font-size: 0.86rem;
  line-height: 1.76;
}

/* Hover-only subtle veil & expand icon */
.og-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(42, 14, 24, 0.36) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.og-card:hover .og-hover-veil,
.og-card:focus-visible .og-hover-veil {
  opacity: 1;
}

.og-hover-icon {
  position: absolute;
  right: 12px;
  bottom: 12px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(72, 29, 41, 0.86);
  color: #e8ca89;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  opacity: 0;
  transform: translateY(6px) scale(0.92);
  transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.og-card:hover .og-hover-icon,
.og-card:focus-visible .og-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.og-expand-row {
  display: flex;
  justify-content: center;
}

.og-expand-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 12px 30px;
  border-radius: 999px;
  border: none;
  background: var(--card-surface);
  color: #481d29;
  font-size: 0.88rem;
  font-weight: 700;
  box-shadow: var(--shadow-soft);
  cursor: pointer;
  transition:
    background-color 0.24s ease,
    color 0.24s ease,
    transform 0.24s ease,
    box-shadow 0.24s ease;
}

.og-expand-btn:hover {
  background: #481d29;
  color: #e8ca89;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(72, 29, 41, 0.22);
}

/* Smooth filter transition */
.og-fade-enter-active {
  transition: opacity 0.26s ease, transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.og-fade-leave-active {
  transition: opacity 0.14s ease;
}

.og-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.og-fade-leave-to {
  opacity: 0;
}

@media (max-width: 1024px) {
  .og-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .og-toolbar {
    flex-direction: column;
    align-items: stretch;
    gap: 14px;
    border-bottom: none;
  }

  .og-group-tabs {
    border-bottom: 1px solid rgba(166, 124, 53, 0.28);
  }

  .og-dropdown {
    width: 100%;
    padding-bottom: 0;
  }

  .og-dropdown-trigger {
    width: 100%;
    min-height: 44px;
  }

  .og-dropdown-menu {
    left: 0;
    right: 0;
    min-width: 0;
    width: 100%;
    max-height: 54dvh;
    -webkit-overflow-scrolling: touch;
  }

  .og-group-tab {
    min-height: 40px;
    display: inline-flex;
    align-items: center;
  }

  .og-head-stat {
    padding-left: 0;
    border-left: none;
  }
}

@media (max-width: 640px) {
  .og-section-head {
    margin-bottom: 16px;
  }

  .og-grid,
  .og-grid.is-pair {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .og-grid.is-portrait-pair {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .og-card-body {
    padding: 13px 14px 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .og-fade-enter-active,
  .og-fade-leave-active,
  .og-card,
  .og-frame img {
    transition: none;
  }
}
</style>
