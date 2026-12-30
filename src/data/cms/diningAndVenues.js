import realShoreCafeCover from '@/assets/images/Food & Beverage/1.The Shore Cafe (done)/the Shore/5-Cafe/1.webp'
import realShoreCafeAlt1 from '@/assets/images/Food & Beverage/1.The Shore Cafe (done)/the Shore/5-Cafe/14.webp'
import realShoreCafeAlt2 from '@/assets/images/Food & Beverage/1.The Shore Cafe (done)/the Shore/5-Cafe/2.webp'
import realLotusPondCover from '@/assets/images/Food & Beverage/2. LotusPond (done)/LotusPond Restaurant/IMG_4563.webp'
import realLotusPondAerial from '@/assets/images/Food & Beverage/2. LotusPond (done)/LotusPond Restaurant/5.webp'
import realLotusPondDinner from '@/assets/images/Food & Beverage/2. LotusPond (done)/LotusPond Restaurant/IMG_0031.webp'
import realLertekCover from '@/assets/images/Food & Beverage/3. LERTEK  (done)/LERTEK/Poster-7.webp'
import realLertekBrochure from '@/assets/images/Food & Beverage/3. LERTEK  (done)/LERTEK/front-and-back-page.webp'
import realLertekMenu from '@/assets/images/Food & Beverage/3. LERTEK  (done)/LERTEK/inside-page.webp'
import realLertekSpecial from '@/assets/images/Food & Beverage/3. LERTEK  (done)/LERTEK/LerTekchristmas01.webp'
import realBokleakCover from '@/assets/images/Tilean Bokleak-Menu/bokleak-11.webp'
import realBokleakDish2 from '@/assets/images/Tilean Bokleak-Menu/bokleak-05.webp'
import realBokleakDish3 from '@/assets/images/Tilean Bokleak-Menu/bokleak-07.webp'
import realKampingLerCover from '@/assets/images/Food & Beverage/5. Kompingpouy Ler (done)/Kamping Pouy/6.webp'
import realKampingLerDining from '@/assets/images/Food & Beverage/5. Kompingpouy Ler (done)/Kamping Pouy/4.webp'
import realKampingKromCover from '@/assets/images/Food & Beverage/6. Kompingpouy Krom (done)/Kamping Pouy/1.webp'
import realKampingKromAerial from '@/assets/images/Food & Beverage/6. Kompingpouy Krom (done)/Kamping Pouy/3.webp'
import logoTheShoreCafe from '@/assets/images/dining-logos/the-shore-cafe.webp'
import logoLertek from '@/assets/images/dining-logos/lertek.webp'
import logoBokLeak from '@/assets/images/dining-logos/bok-leak.webp'
import logoKampingPouy from '@/assets/images/dining-logos/kamping-pouy.webp'
import logoLotusPond from '@/assets/images/dining-logos/lotus-pond.webp'
import realMiceHero from '@/assets/images/mice/mice-hero.webp'
import realHarmonyHall from '@/assets/images/mice/harmony-hall.webp'
import { realExperienceCovers } from './resortExperiencesMedia'
import { davitraMediaAssets } from './davitraMediaContent'
import { accommodationHeroImage } from './accommodationData'

export const realDiningMedia = {
  shoreCafe: realShoreCafeCover,
  lotusPond: realLotusPondCover,
  lotusPondAerial: realLotusPondAerial,
  lertek: realLertekCover,
  bokleak: realBokleakCover,
  kampingLer: realKampingLerCover,
  kampingKrom: realKampingKromCover,
  kampingKromAerial: realKampingKromAerial,
  harmonyHall: realHarmonyHall,
}

/**
 * Reusable CMS Content Types: Dining Outlets, Venues, Accommodation & Experiences
 * (Brief V2, Sections 4, 6, 7 & 8)
 */

export const diningOutlets = [
  {
    slug: 'the-shore-cafe',
    order: '01',
    logo: logoTheShoreCafe,
    logoTone: 'ivory',
    logoShape: 'square',
    name: { en: 'The Shore Café', km: 'The Shore Café' },
    concept: {
      en: 'Waterfront Café & Fast-Casual Dining — freshly brewed coffee, pastries and fast-casual plates beside the water.',
      km: 'កាហ្វេមាត់ទឹក និងអាហាររហ័ស — កាហ្វេពិសេស នំដុតថ្មីៗ និងអាហាររហ័សមាត់ទឹក។',
    },
    cuisine: {
      en: 'Waterfront Café & Fast-Casual Dining',
      km: 'កាហ្វេមាត់ទឹក និងអាហាររហ័ស',
    },
    hours: { en: 'Daily · 07:00 – 19:00', km: 'រៀងរាល់ថ្ងៃ · ០៧:០០ – ១៩:០០' },
    phone: '+855 23 000 003',
    location: { en: 'Lakeside Shore Terrace, Koh Slaket Lifestyle Resort', km: 'រានហាលមាត់ទឹក រមណីយដ្ឋាន កោះស្លាកែត' },
    reservationMethod: { en: 'Walk-in welcome or group table enquiry', km: 'ស្វាគមន៍ការមកដល់ផ្ទាល់ ឬកក់តុជាក្រុម' },
    image: realShoreCafeCover,
    imagePosition: 'center center',
    description: {
      en: 'A serene waterfront coffee pavilion serving freshly baked pastries, comforting breakfast plates, specialty espresso and iced botanical drinks beside calm morning waters.',
      km: 'ហាងកាហ្វេមាត់ទឹកដ៏ស្ងប់ស្ងាត់ បម្រើនំដុតថ្មីៗ អាហារពេលព្រឹក កាហ្វេពិសេស និងភេសជ្ជៈត្រជាក់ប្រចាំរដូវ។',
    },
    signatureDishes: [
      { en: 'Warm butter croissants and tropical fruit tarts', km: 'នំក្រូសង់ក្តៅៗ និងនំផ្លែឈើស្រស់' },
      { en: 'Single-origin espresso and palm-sugar iced latte', km: 'កាហ្វេ Espresso និងឡាតេស្ករត្នោតត្រជាក់' },
      { en: 'Savoury morning café plates', km: 'ឈុតអាហារពេលព្រឹកបែបកាហ្វេ' },
    ],
    menuSections: [
      { category: { en: 'Food (Food & Drink Menu)', km: 'អាហារ (Food)' }, summary: { en: 'Artisan pastries, savoury breakfast pairings and light café plates.', km: 'នំដុតថ្មីៗ អាហារពេលព្រឹក និងអាហារសម្រន់។' } },
      { category: { en: 'Drinks (Food & Drink Menu)', km: 'ភេសជ្ជៈ (Drinks)' }, summary: { en: 'Specialty espresso, pour-overs, herbal teas and seasonal iced drinks.', km: 'កាហ្វេ Espresso, Pour-Over តែឱសថ និងភេសជ្ជៈត្រជាក់។' } },
    ],
    gallery: [
      { image: realShoreCafeCover, caption: { en: 'Warm timber interior at The Shore Café', km: 'បរិយាកាសខាងក្នុង The Shore Café' } },
      { image: realShoreCafeAlt1, caption: { en: 'Outdoor garden café seating', km: 'កន្លែងអង្គុយសួនច្បារខាងក្រៅ' } },
      { image: realShoreCafeAlt2, caption: { en: 'Relaxed coffee and pastry space', km: 'ទីធ្លាពិសាកាហ្វេ និងនំដុត' } },
    ],
  },
  {
    slug: 'lotus-pond',
    order: '02',
    logo: logoLotusPond,
    logoTone: 'circle',
    logoShape: 'circle',
    name: { en: 'Lotus Pond Wellness Restaurant', km: 'ភោជនីយដ្ឋានស្រះឈូក (Lotus Pond Wellness Restaurant)' },
    concept: {
      en: 'Wellness Dining — nourishing Khmer wellness cuisine overlooking the tranquil lotus pond.',
      km: 'អាហារសុខុមាលភាព — ភោជនីយដ្ឋានអាហារសុខុមាលភាពមាត់ស្រះឈូកដ៏ស្ងប់ស្ងាត់។',
    },
    cuisine: {
      en: 'Wellness Dining',
      km: 'អាហារសុខុមាលភាព',
    },
    hours: { en: 'Daily · 07:00 – 21:00 (Breakfast, Lunch & Dinner)', km: 'រៀងរាល់ថ្ងៃ · ០៧:០០ – ២១:០០ (ព្រឹក ថ្ងៃត្រង់ ល្ងាច)' },
    phone: '+855 23 000 002',
    location: { en: 'Main Lotus Pond Pavilion, Koh Slaket Lifestyle Resort', km: 'សាលាស្រះឈូកធំ រមណីយដ្ឋាន កោះស្លាកែត' },
    reservationMethod: { en: 'Online reservation enquiry or telephone', km: 'កក់តាមទម្រង់គេហទំព័រ ឬទូរស័ព្ទ' },
    image: realLotusPondCover,
    imagePosition: 'center center',
    description: {
      en: 'Surrounded by blooming lotus gardens and open teak architecture, Lotus Pond serves seasonal Cambodian specialities and European favourites for family feasts and executive hosting.',
      km: 'ហ៊ុមព័ទ្ធដោយស្រះឈូក និងស្ថាបត្យកម្មឈើខ្មែរ Lotus Pond បម្រើម្ហូបខ្មែរប្រចាំរដូវ និងម្ហូបអឺរ៉ុបសម្រាប់គ្រួសារ និងភ្ញៀវពិសេស។',
    },
    signatureDishes: [
      { en: 'Traditional Khmer fish amok steamed in banana leaf', km: 'អាម៉ុកត្រីខ្មែរចំហុយស្លឹកចេក' },
      { en: 'Lotus-stem prawn and local herb salad', km: 'ញាំក្រអៅឈូកបង្គា និងជីរធម្មជាតិ' },
      { en: 'Family feast sets and curated European mains', km: 'ឈុតអាហារគ្រួសារ និងម្ហូបអឺរ៉ុបជ្រើសរើស' },
    ],
    menuSections: [
      { category: { en: 'Khmer Heritage', km: 'ម្ហូបខ្មែរប្រពៃណី' }, summary: { en: 'Regional curries, slow-simmered soups, river fish and seasonal salads.', km: 'សម្លខ្មែរ ត្រីទន្លេ និងញាំប្រចាំរដូវ។' } },
      { category: { en: 'European Selection', km: 'ម្ហូបអឺរ៉ុប' }, summary: { en: 'Artisan pastas, grilled cuts and light family dining options.', km: 'ផាស្តា សាច់អាំង និងម្ហូបសម្រាប់គ្រួសារ។' } },
    ],
    gallery: [
      { image: realLotusPondAerial, caption: { en: 'Lakeside pavilion by the lotus pond', km: 'សាលាឈើមាត់ស្រះឈូក' } },
      { image: realLotusPondCover, caption: { en: 'Seasonal Khmer heritage dishes', km: 'មុខម្ហូបខ្មែរប្រចាំរដូវ' } },
      { image: realLotusPondDinner, caption: { en: 'Private group evening dining', km: 'បរិយាកាសអាហារពេលល្ងាច' } },
    ],
  },
  {
    slug: 'lertek',
    order: '03',
    logo: logoLertek,
    logoTone: 'ivory',
    logoShape: 'wide',
    name: { en: 'LERTEK Restaurant — Overwater Restaurant', km: 'ភោជនីយដ្ឋានលើទឹក (LERTEK)' },
    concept: {
      en: 'Overwater Restaurant · À la Carte Dining — select handcrafted dishes above the calm lake waters.',
      km: 'ភោជនីយដ្ឋានលើទឹក · ជ្រើសម្ហូបតាមមុខលើផ្ទៃទឹកដ៏ស្ងប់ស្ងាត់។',
    },
    cuisine: {
      en: 'À la Carte Dining',
      km: 'ជ្រើសម្ហូបតាមមុខ',
    },
    hours: { en: 'Daily · 10:00 – 21:00', km: 'រៀងរាល់ថ្ងៃ · ១០:០០ – ២១:០០' },
    phone: '+855 23 000 001',
    location: { en: 'Over-water Deck, Koh Slaket Lifestyle Resort, Kien Svay', km: 'រានហាលលើផ្ទៃទឹក រមណីយដ្ឋាន កោះស្លាកែត' },
    reservationMethod: { en: 'Online reservation enquiry or telephone', km: 'កក់តាមទម្រង់គេហទំព័រ ឬទូរស័ព្ទ' },
    image: realLertekCover,
    imagePosition: 'center 58%',
    description: {
      en: 'Poised directly above open lake waters, LERTEK invites guests to enjoy panoramic golden-hour views, grilled platters and botanical refreshments with family and friends.',
      km: 'សាងសង់ឡើងលើផ្ទៃទឹកផ្ទាល់ LERTEK ផ្តល់ជូនទេសភាពថ្ងៃលិចដ៏ស្រស់ស្អាត អាហារអាំង និងភេសជ្ជៈធម្មជាតិសម្រាប់ការជួបជុំ។',
    },
    signatureDishes: [
      { en: 'Charcoal-grilled river fish with green mango dip', km: 'ត្រីទន្លេអាំងជាមួយទឹកត្រីស្វាយខ្ចី' },
      { en: 'Lemongrass marinated beef skewers', km: 'សាច់គោអាំងគ្រឿងស្លឹកគ្រៃ' },
      { en: 'Botanical sunset coolers and tropical infusions', km: 'ភេសជ្ជៈផ្លែឈើ និងរុក្ខជាតិធម្មជាតិត្រជាក់' },
    ],
    menuSections: [
      { category: { en: 'Food', km: 'អាហារ' }, summary: { en: 'Shareable lakeside platters, seasonal Khmer grill and light evening plates.', km: 'ឈុតអាហារជួបជុំ សាច់អាំង និងម្ហូបសម្រន់ពេលល្ងាច។' } },
      { category: { en: 'Drinks', km: 'ភេសជ្ជៈ' }, summary: { en: 'Fresh tropical coolers, herbal teas and handcrafted sunset refreshments.', km: 'ភេសជ្ជៈផ្លែឈើស្រស់ តែឱសថ និងភេសជ្ជៈពិសេសពេលល្ងាច។' } },
    ],
    gallery: [
      { image: realLertekBrochure, caption: { en: 'LERTEK official menu & signature plates', km: 'ម៉ឺនុយ និងមុខម្ហូបពិសេសនៅ LERTEK' } },
      { image: realLertekMenu, caption: { en: 'Full food & noodle menu selection', km: 'បញ្ជីមុខម្ហូបបាយ និងគុយទាវ' } },
      { image: realLertekSpecial, caption: { en: 'Seasonal handcrafted drinks', km: 'ភេសជ្ជៈពិសេសតាមរដូវកាល' } },
    ],
  },
  {
    slug: 'bok-leak',
    order: '04',
    logo: logoBokLeak,
    logoTone: 'burgundy',
    logoShape: 'wide',
    name: { en: 'Bok Leak', km: 'បុកល័ក្ត (Bok Leak)' },
    concept: {
      en: 'Live-Cooking Food Court — vibrant pounded salads, traditional snacks and local favourites prepared fresh on the spot.',
      km: 'ចម្អិនភ្លាមៗ — ទីលានម្ហូបបុកខ្មែរ នំប្រពៃណី និងម្ហូបប្រចាំតំបន់ចម្អិនថ្មីៗភ្លាមៗ។',
    },
    cuisine: {
      en: 'Live-Cooking Food Court',
      km: 'ចម្អិនភ្លាមៗ',
    },
    hours: { en: 'Daily · 09:00 – 20:00', km: 'រៀងរាល់ថ្ងៃ · ០៩:០០ – ២០:០០' },
    phone: '+855 23 000 004',
    location: { en: 'Garden Food Court, Koh Slaket Lifestyle Resort', km: 'ទីធ្លាសួនច្បារ រមណីយដ្ឋាន កោះស្លាកែត' },
    reservationMethod: { en: 'Walk-in friendly or group reservation', km: 'អាចមកផ្ទាល់ ឬកក់សម្រាប់ក្រុមគ្រួសារ' },
    image: realBokleakCover,
    imagePosition: 'center 56%',
    description: {
      en: 'Freshly pounded Cambodian green papaya and mango salads, fragrant garden herbs, smoky grilled skewers and hearty local favourites made fresh to order in a welcoming garden setting.',
      km: 'បុកល្ហុង បុកស្វាយ ជីរធម្មជាតិ សាច់អាំងឈ្ងុយឆ្ងាញ់ និងម្ហូបប្រចាំតំបន់បុកធ្វើថ្មីៗតាមការកម្ម៉ង់ក្នុងបរិយាកាសសួនច្បារ។',
    },
    signatureDishes: [
      { en: 'Clay-mortar pounded green papaya & crab salad', km: 'បុកល្ហុងក្តាមស្រែរសជាតិដើម' },
      { en: 'Charcoal-grilled chicken wings & sticky rice', km: 'ស្លាបមាន់អាំង និងបាយដំណើប' },
      { en: 'Fresh local herb platters and dipping sauces', km: 'បន្លែជីរធម្មជាតិ និងទឹកជ្រលក់ពិសេស' },
    ],
    menuSections: [
      { category: { en: 'Pounded Salads', km: 'មុខម្ហូបបុក និងញាំ' }, summary: { en: 'Custom spice levels pounded fresh with local lime, garlic and herbs.', km: 'បុកថ្មីៗតាមកម្រិតហឹរដែលអ្នកពេញចិត្ត។' } },
      { category: { en: 'Grill & Sides', km: 'សាច់អាំង និងម្ហូបបន្ទាប់បន្សំ' }, summary: { en: 'Smoky marinated skewers, sticky rice and street-heritage favourites.', km: 'សាច់អាំង បាយដំណើប និងគ្រឿងក្លែមខ្មែរ។' } },
    ],
    gallery: [
      { image: realBokleakCover, caption: { en: 'Fresh tropical fruit & chili platter', km: 'ម្ជូរចំរុះស្រស់ៗនៅទីលានបុកល័ក្ខ' } },
      { image: realBokleakDish2, caption: { en: 'Traditional Khmer Num Banh Chok', km: 'នំបញ្ចុកសម្លណាំយ៉ា' } },
      { image: realBokleakDish3, caption: { en: 'Handmade Cambodian snacks', km: 'នំប្រពៃណីខ្មែរ' } },
    ],
  },
  {
    slug: 'kamping-pouy-ler',
    order: '05',
    logo: logoKampingPouy,
    logoTone: 'burgundy',
    logoShape: 'wide',
    name: { en: 'Kamping Pouy LER', km: 'កំពីងពួយលើ (Kamping Pouy LER)' },
    concept: {
      en: 'Cambodian Family-Style Table Dining — authentic regional Khmer dishes served around welcoming family tables.',
      km: 'អាហារជុំតុ — ម្ហូបខ្មែរប្រពៃណីសម្រាប់ពិសាជុំតុគ្រួសារដ៏សម្បូរបែប។',
    },
    cuisine: {
      en: 'Cambodian Family-Style Table Dining',
      km: 'អាហារជុំតុ',
    },
    hours: { en: 'Daily · 10:00 – 20:30', km: 'រៀងរាល់ថ្ងៃ · ១០:០០ – ២០:៣០' },
    phone: '+855 23 000 005',
    location: { en: 'Upper Garden Terrace, Koh Slaket Lifestyle Resort', km: 'ទីធ្លាសួនខាងលើ រមណីយដ្ឋាន កោះស្លាកែត' },
    reservationMethod: { en: 'Online reservation enquiry or telephone', km: 'កក់តាមគេហទំព័រ ឬទូរស័ព្ទ' },
    image: realKampingLerCover,
    imagePosition: 'center center',
    description: {
      en: 'Elevated among shady treetops, Kamping Pouy Ler brings multi-generational families together over regional Battambang recipes, aromatic soups and generous shared platters.',
      km: 'ស្ថិតនៅលើទីធ្លាខាងលើក្រោមម្លប់ឈើ កំពីងពួយលើបម្រើម្ហូបខ្មែរតាមរូបមន្តប្រពៃណីបាត់ដំបង និងឈុតអាហារគ្រួសារដ៏សម្បូរបែប។',
    },
    signatureDishes: [
      { en: 'Traditional Battambang slow-simmered sour soup', km: 'សម្លម្ជូរប្រពៃណីខេត្តបាត់ដំបង' },
      { en: 'Wood-fired roasted chicken with kaffir lime salt', km: 'មាន់ដុតជាមួយអំបិលក្រូចសើច' },
      { en: 'Shared multi-generational family set platters', km: 'ឈុតម្ហូបជួបជុំគ្រួសារ' },
    ],
    menuSections: [
      { category: { en: 'Family Platters', km: 'ឈុតអាហារគ្រួសារ' }, summary: { en: 'Hearty regional sharing courses for 4 to 10 guests.', km: 'ឈុតអាហារសម្រាប់គ្រួសារពី ៤ ដល់ ១០ នាក់។' } },
      { category: { en: 'Traditional Broths & Stir-Fries', km: 'សម្ល និងឆាបែបខ្មែរ' }, summary: { en: 'Seasonal produce cooked to classic Cambodian home recipes.', km: 'បន្លែស្រស់ចម្អិនតាមរូបមន្តខ្មែរដើម។' } },
    ],
    gallery: [
      { image: realKampingLerCover, caption: { en: 'Upper timber dining pavilion', km: 'សាលាឈើអាហារផ្នែកខាងលើ' } },
      { image: realKampingLerDining, caption: { en: 'Generous family platters', km: 'ឈុតអាហារគ្រួសារ' } },
    ],
  },
  {
    slug: 'kamping-pouy-krom',
    order: '06',
    logo: logoKampingPouy,
    logoTone: 'burgundy',
    logoShape: 'wide',
    name: { en: 'Kamping Pouy KROM', km: 'កំពីងពួយក្រោម (Kamping Pouy KROM)' },
    concept: {
      en: 'Cambodian Family-Style Floating-Hut Dining — relaxed family dining inside shaded overwater floating huts.',
      km: 'អាហារជុំគ្នាក្នុងកញ្ចុះលើទឹក — ពិសាអាហារគ្រួសារក្នុងកញ្ចុះលើផ្ទៃទឹកដ៏ត្រជាក់ចិត្ត។',
    },
    cuisine: {
      en: 'Cambodian Family-Style Floating-Hut Dining',
      km: 'អាហារជុំគ្នាក្នុងកញ្ចុះលើទឹក',
    },
    hours: { en: 'Daily · 09:30 – 20:00', km: 'រៀងរាល់ថ្ងៃ · ០៩:៣០ – ២០:០០' },
    phone: '+855 23 000 006',
    location: { en: 'Lower Water-Edge Decks, Koh Slaket Lifestyle Resort', km: 'រានហាលមាត់ទឹកខាងក្រោម រមណីយដ្ឋាន កោះស្លាកែត' },
    reservationMethod: { en: 'Online reservation enquiry or walk-in', km: 'កក់តាមគេហទំព័រ ឬមកដល់ផ្ទាល់' },
    image: realKampingKromCover,
    imagePosition: 'center center',
    description: {
      en: 'Low lakeside timber decks shaded by bamboo groves — made for relaxed afternoon dishes, chilled fresh coconut and unhurried conversation right beside the water.',
      km: 'រានហាលឈើទាបជាប់មាត់ទឹកក្រោមម្លប់ឫស្សី ស័ក្តិសមសម្រាប់អាហារពេលរសៀល ដូងស្រស់ត្រជាក់ និងការជជែកកម្សាន្តស្ងប់ស្ងាត់។',
    },
    signatureDishes: [
      { en: 'Fresh whole young coconut and palm-sugar coolers', km: 'ដូងខ្ចីស្រស់ និងភេសជ្ជៈស្ករត្នោត' },
      { en: 'Crispy lakeside spring rolls and grilled snacks', km: 'ចៃយ៉ស្រួយ និងអាហារសម្រន់អាំង' },
      { en: 'Seasonal Cambodian tropical fruit platters', km: 'ឈុតផ្លែឈើស្រស់តាមរដូវកាល' },
    ],
    menuSections: [
      { category: { en: 'Afternoon Bites', km: 'អាហារសម្រន់ពេលរសៀល' }, summary: { en: 'Light Cambodian plates and crisp snacks for lakeside lounging.', km: 'ម្ហូបសម្រន់ងាយៗសម្រាប់អង្គុយលំហែមាត់ទឹក។' } },
      { category: { en: 'Chilled Drinks', km: 'ភេសជ្ជៈត្រជាក់' }, summary: { en: 'Young coconuts, herbal iced teas and citrus blends.', km: 'ទឹកដូងស្រស់ តែត្រជាក់ និងទឹកក្រូចឆ្មារធម្មជាតិ។' } },
    ],
    gallery: [
      { image: realKampingKromCover, caption: { en: 'Water-edge floating huts & dining decks', km: 'ខ្ចូសលើផ្ទៃទឹក និងរានហាលអាហារ' } },
      { image: realKampingKromAerial, caption: { en: 'Panoramic lakeside sanctuary view', km: 'ទេសភាពមាត់ទឹកដ៏ស្រស់ស្អាត' } },
    ],
  },
]

export const lifestyleResortVenueDirectory = [
  {
    id: 'lertek',
    group: 'dining',
    name: { en: 'LERTEK Restaurant', km: 'ភោជនីយដ្ឋានលើទឹក (LERTEK)' },
    subtitle: { en: 'Overwater Restaurant', km: 'ភោជនីយដ្ឋានលើទឹក' },
    identity: { en: 'À la Carte Dining', km: 'ជ្រើសម្ហូបតាមមុខ' },
    note: { en: 'Signature overwater deck dining with à la carte Khmer & fusion plates.', km: 'ជ្រើសម្ហូបតាមមុខលើផ្ទៃទឹកដ៏ស្រស់ស្អាត។' },
    to: '/dining/lertek',
  },
  {
    id: 'bok-leak',
    group: 'dining',
    name: { en: 'Bok Leak', km: 'បុកល័ក្ត' },
    subtitle: { en: 'Live-Cooking Food Court', km: 'ទីលានម្ហូបបុកល័ក្ត' },
    identity: { en: 'Live-Cooking Food Court', km: 'ចម្អិនភ្លាមៗ' },
    note: { en: 'Freshly pounded Khmer salads, traditional snacks and live-cooked favourites.', km: 'ចម្អិនភ្លាមៗ ម្ហូបបុកខ្មែរ និងនំប្រពៃណីស្រស់ៗ។' },
    to: '/dining/bok-leak',
  },
  {
    id: 'kamping-pouy-ler',
    group: 'dining',
    name: { en: 'Kamping Pouy LER', km: 'កំពីងពួយលើ' },
    subtitle: { en: 'Upper Family Pavilion', km: 'សាលាគ្រួសារខាងលើ' },
    identity: { en: 'Cambodian Family-Style Table Dining', km: 'អាហារជុំតុ' },
    note: { en: 'Generous regional Cambodian dishes served around welcoming family tables.', km: 'អាហារជុំតុប្រពៃណីខ្មែរដ៏សម្បូរបែបសម្រាប់គ្រួសារ។' },
    to: '/dining/kamping-pouy-ler',
  },
  {
    id: 'kamping-pouy-krom',
    group: 'dining',
    name: { en: 'Kamping Pouy KROM', km: 'កំពីងពួយក្រោម' },
    subtitle: { en: 'Floating-Hut Sanctuary', km: 'កញ្ចុះលើទឹក' },
    identity: { en: 'Cambodian Family-Style Floating-Hut Dining', km: 'អាហារជុំគ្នាក្នុងកញ្ចុះលើទឹក' },
    note: { en: 'Unhurried Cambodian family dining inside shaded floating huts above the lake.', km: 'អាហារជុំគ្នាក្នុងកញ្ចុះលើទឹកប្រកបដោយភាពកក់ក្តៅ។' },
    to: '/dining/kamping-pouy-krom',
  },
  {
    id: 'the-shore-cafe',
    group: 'dining',
    name: { en: 'The Shore Café', km: 'The Shore Café' },
    subtitle: { en: 'Waterfront Terrace', km: 'កាហ្វេមាត់ទឹក' },
    identity: { en: 'Waterfront Café & Fast-Casual Dining', km: 'កាហ្វេមាត់ទឹក និងអាហាររហ័ស' },
    note: { en: 'Specialty coffee, seasonal iced drinks, pastries and fast-casual meals by the water.', km: 'កាហ្វេមាត់ទឹក ភេសជ្ជៈត្រជាក់ និងអាហាររហ័ស។' },
    to: '/dining/the-shore-cafe',
  },
  {
    id: 'cooking-demo-kitchen',
    group: 'dining',
    name: { en: 'Cooking Demo Kitchen', km: 'ផ្ទះបាយបង្ហាញការចម្អិន' },
    subtitle: { en: 'Located at Bok Leak', km: 'នៅបុកល័ក្ត' },
    identity: { en: 'Culinary Demonstration', km: 'ការបង្ហាញការចម្អិនម្ហូប' },
    note: { en: 'Live Cambodian culinary demonstrations and interactive cooking sessions at Bok Leak.', km: 'ផ្ទះបាយបង្ហាញការចម្អិនម្ហូបខ្មែរ ស្ថិតនៅបុកល័ក្ត។' },
    to: '/dining/bok-leak',
  },
  {
    id: 'pc-restaurant',
    group: 'dining',
    name: { en: 'PC Restaurant', km: 'ភោជនីយដ្ឋាន PC' },
    subtitle: { en: 'Between Cooking Demo & Lotus Pond Wellness Restaurant', km: 'នៅចន្លោះ Cooking Demo និងភោជនីយដ្ឋានស្រះឈូក' },
    identity: { en: 'Exclusive Private Dining', km: 'អាហារឯកជនពិសេស' },
    note: { en: 'Intimate, exclusive private dining nestled between Cooking Demo Kitchen and Lotus Pond Wellness Restaurant.', km: 'ភោជនីយដ្ឋានអាហារឯកជនពិសេស នៅចន្លោះផ្ទះបាយបង្ហាញការចម្អិន និងភោជនីយដ្ឋានស្រះឈូក។' },
    to: '/contact/restaurant',
  },
  {
    id: 'maxs-club-playground',
    group: 'leisure',
    name: { en: 'The Max’s Club Playground', km: 'The Max’s Club Playground' },
    subtitle: { en: 'Family Play Area', km: 'ទីលានកម្សាន្ត' },
    identity: { en: 'Recreational Playground', km: 'ទីលានកម្សាន្ត' },
    note: { en: 'Safe, joyful open-air recreational playground for children and families.', km: 'ទីលានកម្សាន្តប្រកបដោយសុវត្ថិភាព និងភាពរីករាយសម្រាប់កុមារ និងគ្រួសារ។' },
    to: '/experiences/recreation',
  },
  {
    id: 'play-house',
    group: 'leisure',
    name: { en: 'Play House', km: 'ផ្ទះកម្សាន្ត' },
    subtitle: { en: 'Archery · Billiards · Games', km: 'បាញ់ព្រួញ បុកប៊ីយ៉ា និងហ្គេម' },
    identity: { en: 'Youth Recreation', km: 'ការកម្សាន្តសម្រាប់យុវវ័យ' },
    note: { en: 'Youth recreation hub featuring archery, billiards and indoor-outdoor games.', km: 'ផ្ទះកម្សាន្តសម្រាប់យុវវ័យ រួមមានបាញ់ព្រួញ បុកប៊ីយ៉ា និងហ្គេម។' },
    to: '/experiences/recreation',
  },
  {
    id: 'cc-mart',
    group: 'leisure',
    name: { en: 'C&C Mart', km: 'C&C Mart' },
    subtitle: { en: 'Resort Convenience', km: 'ហាងលក់ទំនិញប្រចាំថ្ងៃ' },
    identity: { en: 'Convenience Store', km: 'ហាងលក់ទំនិញប្រចាំថ្ងៃ' },
    note: { en: 'Everyday essentials, refreshments, snacks and travel conveniences on site.', km: 'ហាងលក់ទំនិញប្រចាំថ្ងៃ ភេសជ្ជៈ និងសម្ភារៈប្រើប្រាស់ចាំបាច់។' },
    to: '#cc-mart-gallery',
  },
  {
    id: 'the-shore-splash-pool',
    group: 'leisure',
    name: { en: 'The Shore Splash Pool', km: 'The Shore Splash Pool' },
    subtitle: { en: 'Pool & Poolside Parties', km: 'អាងហែលទឹកគ្រួសារ និងពិធីជប់លៀងមាត់អាង' },
    identity: { en: 'Family Swimming & Water Recreation', km: 'អាងហែលទឹកគ្រួសារ និង Poolside Parties' },
    note: { en: 'Family swimming, water recreation and lively poolside parties beside The Shore.', km: 'អាងហែលទឹកគ្រួសារ និង Poolside Parties (ពិធីជប់លៀងនៅមាត់អាងហែលទឹក)។' },
    to: '/experiences/recreation',
  },
  {
    id: 'romduol-mlis-ruot',
    group: 'leisure',
    name: { en: 'Romduol Mlis Ruot Souvenir Shop', km: 'រំដួលម្លិះរួត' },
    subtitle: { en: 'Cambodian Craft Boutique', km: 'ហាងវត្ថុអនុស្សាវរីយ៍' },
    identity: { en: 'Souvenirs, Gifts & Cultural Keepsakes', km: 'វត្ថុអនុស្សាវរីយ៍' },
    note: { en: 'Curated Khmer handicrafts, thoughtful gifts and cultural keepsakes to remember Koh Slaket.', km: 'វត្ថុអនុស្សាវរីយ៍ កាដូ និងស្នាដៃសិប្បកម្មវប្បធម៌ខ្មែរ។' },
    to: '/experiences/cultural-experiences',
  },
]

export const venues = [
  {
    slug: 'harmony-hall',
    name: { en: 'Sala Sokdom', km: 'សាលសុខុដុម (Sala Sokdom)' },
    category: {
      en: 'Indoor Multipurpose Event Hall · Up to 200 Guests (Workshops, Parties & Birthdays)',
      km: 'សាលកម្មវិធីពហុបំណងក្នុងអគារ · ដល់ ២០០ នាក់ (សិក្ខាសាលា ជប់លៀង ខួបកំណើត)',
    },
    dimensions: { en: 'Indoor multipurpose hall accommodating up to 200 guests', km: 'សាលក្នុងអគារទទួលភ្ញៀវបានរហូតដល់ ២០០ នាក់' },
    capacities: [
      { layout: { en: 'Banquet / Party / Birthday', km: 'ពិធីជប់លៀង / ខួបកំណើត' }, count: 'Up to 200' },
      { layout: { en: 'Workshop / Seminar', km: 'សិក្ខាសាលា / កិច្ចប្រជុំ' }, count: 'Up to 200' },
      { layout: { en: 'Classroom / Training', km: 'ថ្នាក់បណ្តុះបណ្តាល' }, count: '120 – 160' },
    ],
    equipment: {
      en: 'Stage lighting, PA audio system, LED/projection screen, high-speed Wi-Fi and private preparation suites.',
      km: 'ភ្លើងឆាក ប្រព័ន្ធសំឡេង អេក្រង់បញ្ចាំង Wi-Fi ល្បឿនលឿន និងបន្ទប់ត្រៀមខ្លួនឯកជន។',
    },
    catering: {
      en: 'Full in-house Khmer and European banquet catering curated by our resort culinary team.',
      km: 'សេវាអាហារពិធីជប់លៀងខ្មែរ និងអឺរ៉ុបរៀបចំដោយក្រុមចុងភៅរមណីយដ្ឋាន។',
    },
    accessibility: {
      en: 'Ground-level step-free entry, dedicated guest parking and shuttle support from main entrance.',
      km: 'ច្រកចូលស្មើដីងាយស្រួលសម្រាប់ជនមានពិការភាព និងចំណតរថយន្តធំទូលាយ។',
    },
    image: realHarmonyHall,
    description: {
      en: 'Sala Sokdom is Koh Slaket’s indoor multipurpose event hall for up to 200 guests — ideal for workshops, corporate seminars, private parties, birthdays and celebrations.',
      km: 'សាលសុខុដុម គឺជាសាលកម្មវិធីពហុបំណងក្នុងអគារដែលទទួលភ្ញៀវបានរហូតដល់ ២០០ នាក់ ស័ក្តិសមសម្រាប់សិក្ខាសាលា ពិធីជប់លៀង និងខួបកំណើត។',
    },
  },
  {
    slug: 'lotus-pavilion',
    name: { en: 'Lotus Water Pavilion', km: 'សាលាទឹកស្រះឈូក (Lotus Water Pavilion)' },
    category: { en: 'Micro Weddings · Executive Retreats', km: 'ពិធីមង្គលការខ្នាតតូច · កិច្ចប្រជុំថ្នាក់ដឹកនាំ' },
    dimensions: { en: 'Approx. 240 m² open-air lakeside pavilion', km: 'សាលាមាត់ទឹកទំហំប្រមាណ ២៤០ ម៉ែត្រការ៉េ' },
    capacities: [
      { layout: { en: 'Intimate Banquet', km: 'ពិធីជប់លៀងខ្នាតតូច' }, count: '80 – 120' },
      { layout: { en: 'Boardroom / Retreat', km: 'កិច្ចប្រជុំថ្នាក់ដឹកនាំ' }, count: '40 – 60' },
    ],
    equipment: {
      en: 'Acoustic sound support, movable presentation screens, lantern lighting and lakeside tea break terrace.',
      km: 'ប្រព័ន្ធសំឡេង អេក្រង់បង្ហាញ ចង្កៀងលម្អ និងរានហាលសម្រាប់អាហារសម្រន់។',
    },
    catering: {
      en: 'Custom breakfast, tea breaks and riverside set menus.',
      km: 'អាហារពេលព្រឹក អាហារសម្រន់ និងឈុតអាហារមាត់ទឹកតាមតម្រូវការ។',
    },
    accessibility: {
      en: 'Wide timber boardwalk access with lakeside drop-off.',
      km: 'ផ្លូវឈើធំទូលាយងាយស្រួលធ្វើដំណើរ។',
    },
    image: realLotusPondAerial,
    description: {
      en: 'An intimate over-water timber pavilion framed by lotus gardens — ideal for Khmer micro weddings, morning engagement ceremonies and calm leadership offsites.',
      km: 'សាលាឈើមាត់ស្រះឈូកដ៏ប្រណីត ស័ក្តិសមសម្រាប់ពិធីមង្គលការខ្នាតតូច ពិធីភ្ជាប់ពាក្យ និងកិច្ចប្រជុំថ្នាក់ដឹកនាំ។',
    },
  },
  {
    slug: 'floating-huts',
    name: { en: 'Lakeside Floating Huts & Stays', km: 'ខ្ចូសលើទឹក និងកន្លែងស្នាក់នៅមាត់ទឹក' },
    category: { en: 'Day-Use Huts · Overnight Accommodation', km: 'ខ្ចូសសម្រាកថ្ងៃ · បន្ទប់ស្នាក់នៅ' },
    dimensions: { en: 'Private family floating huts & garden accommodation suites', km: 'ខ្ចូសគ្រួសារឯកជន និងបន្ទប់ស្នាក់នៅសួនច្បារ' },
    capacities: [
      { layout: { en: 'Family Floating Hut', km: 'ខ្ចូសគ្រួសារលើទឹក' }, count: '6 – 12' },
      { layout: { en: 'Garden Stay Suite', km: 'បន្ទប់ស្នាក់នៅគ្រួសារ' }, count: '2 – 4' },
    ],
    equipment: {
      en: 'Natural ventilation, shaded seating, Wi-Fi, direct dining service and tranquil lake views.',
      km: 'ខ្យល់អាកាសធម្មជាតិ កន្លែងសម្រាកមានម្លប់ Wi-Fi និងសេវាបញ្ជាអាហារដល់កន្លែង។',
    },
    catering: {
      en: 'Direct table delivery from resort dining outlets.',
      km: 'សេវាដឹកជញ្ជូនអាហារផ្ទាល់ពីភោជនីយដ្ឋានក្នុងរមណីយដ្ឋាន។',
    },
    accessibility: {
      en: 'Dedicated lakeside walkway access and family parking nearby.',
      km: 'មានផ្លូវដើរមាត់ទឹក និងចំណតរថយន្តគ្រួសារនៅក្បែរ។',
    },
    image: realKampingKromCover,
    description: {
      en: 'Spend an unhurried day in a shaded floating hut above calm waters or extend your visit overnight in serene Cambodian garden suites.',
      km: 'សម្រាកពេញមួយថ្ងៃក្នុងខ្ចូសលើផ្ទៃទឹកស្ងប់ស្ងាត់ ឬស្នាក់នៅពេលយប់ក្នុងបន្ទប់សួនច្បារបែបខ្មែរប្រណីត។',
    },
  },
]

export const experienceCategories = [
  {
    slug: 'dining',
    title: { en: 'Dining', km: 'ភោជនីយដ្ឋាន និងកាហ្វេ' },
    shortDesc: {
      en: 'Six distinct Khmer and European culinary outlets across lakeside pavilions and gardens.',
      km: 'ភោជនីយដ្ឋាន និងហាងកាហ្វេទាំង ៦ បម្រើម្ហូបខ្មែរ និងអឺរ៉ុបនៅមាត់ទឹក និងសួនច្បារ។',
    },
    image: realLotusPondAerial,
    enquiryType: 'restaurant',
    ctaLabel: { en: 'Reserve a Table', km: 'កក់តុអាហារ' },
  },
  {
    slug: 'weddings',
    title: { en: 'Weddings', km: 'ពិធីមង្គលការ' },
    shortDesc: {
      en: 'Khmer weddings, micro weddings, pre-wedding shoots and marriage-support value with KouPrenGPret.',
      km: 'ពិធីមង្គលការខ្មែរ ពិធីខ្នាតតូច ថតរូប Pre-wedding និងកម្មវិធីគាំទ្រជីវិតអាពាហ៍ពិពាហ៍។',
    },
    image: realExperienceCovers.preWedding,
    enquiryType: 'wedding',
    ctaLabel: { en: 'Book Wedding Consultation', km: 'សាកសួរអំពីពិធីមង្គលការ' },
  },
  {
    slug: 'mice-events',
    title: { en: 'MICE & Events', km: 'កិច្ចប្រជុំ សន្និសីទ និងកម្មវិធី' },
    shortDesc: {
      en: 'Meetings, conferences, incentives, executive retreats and private celebrations in timber pavilions.',
      km: 'កិច្ចប្រជុំ សន្និសីទ កម្មវិធីលើកទឹកចិត្ត និងការជួបជុំស្ថាប័នក្នុងសាលាឈើប្រណីត។',
    },
    image: realMiceHero,
    heroPosition: 'center 52%',
    enquiryType: 'mice',
    ctaLabel: { en: 'Enquire About an Event', km: 'សាកសួរអំពីការរៀបចំកម្មវិធី' },
  },
  {
    slug: 'stays',
    title: { en: 'Stays', km: 'ការស្នាក់នៅ' },
    shortDesc: {
      en: 'Seven architectural residences — The Khmer House, Khmer Longvek, Khmer Chic, Khmer Japanese, Khmer French Bungalows, Groom’s House and waterside glamping.',
      km: 'កន្លែងស្នាក់នៅ និងវីឡាប្រណីតទាំង ៧ រចនាបថ៖ ផ្ទះខ្មែរ ផ្ទះខ្មែរលង្វែក ផ្ទះខ្មែរឈីក ផ្ទះខ្មែរជប៉ុន ផ្ទះខ្មែរបារាំង ផ្ទះកូនកំលោះ និងតង់មាត់ទឹក។',
    },
    image: accommodationHeroImage,
    heroPosition: 'center 52%',
    enquiryType: 'visit',
    ctaLabel: { en: 'Enquire About Stays', km: 'សាកសួរអំពីការស្នាក់នៅ' },
  },
  {
    slug: 'recreation',
    title: { en: 'Recreation', km: 'ការកម្សាន្ត និងលំហែកាយ' },
    shortDesc: {
      en: 'Open green lawns, waterside cycling, family spaces and retail boutiques including C & C Mart and Romdoul Malis Rout.',
      km: 'ទីធ្លាបៃតង ជិះកង់មាត់ទឹក សកម្មភាពគ្រួសារ និងហាងទំនិញ C & C Mart និង Romdoul Malis Rout។',
    },
    image: realExperienceCovers.recreation,
    enquiryType: 'visit',
    ctaLabel: { en: 'Plan Your Family Visit', km: 'រៀបចំដំណើរទស្សនកិច្ចគ្រួសារ' },
  },
  {
    slug: 'retreats',
    title: { en: 'Retreats', km: 'កម្មវិធីសម្រាកស្ដារសុខភាព' },
    shortDesc: {
      en: 'Natural Wellness Sanctuary and Healthspan programmes alongside Couple & Family Harmony retreats.',
      km: 'កម្មវិធីសុខុមាលភាពធម្មជាតិ និងការរស់នៅមានសុខភាពល្អបានយូរ ព្រមទាំងកម្មវិធីសុខដុមរមនាគ្រួសារ។',
    },
    image: realExperienceCovers.wellnessDayTripper,
    enquiryType: 'wellness',
    ctaLabel: { en: 'Explore Retreats', km: 'ស្វែងយល់ពីកម្មវិធីសម្រាក' },
  },
  {
    slug: 'cultural-experiences',
    title: { en: 'Cultural Experiences', km: 'បទពិសោធន៍វប្បធម៌' },
    shortDesc: {
      en: 'Khmer traditional costume sessions, cooking classes, heritage architecture and live arts & film showcases.',
      km: 'ការថតរូបឈុតប្រពៃណីខ្មែរ វគ្គចម្អិនម្ហូប ស្ថាបត្យកម្មបុរាណ និងការសម្តែងសិល្បៈវប្បធម៌។',
    },
    image: davitraMediaAssets.studioHero,
    enquiryType: 'visit',
    ctaLabel: { en: 'Book Cultural Experience', km: 'កក់បទពិសោធន៍វប្បធម៌' },
  },
]

export function getDiningOutletBySlug(slug) {
  return diningOutlets.find((item) => item.slug === slug) || null
}

export function getVenueBySlug(slug) {
  return venues.find((item) => item.slug === slug) || null
}

export function getExperienceBySlug(slug) {
  return experienceCategories.find((item) => item.slug === slug) || null
}
