import { kppMenus } from '@/data/kouprengpretMedia'

/**
 * Six Dining Brands per Section 5 (Section 6 Culinary) & Section 8 (Restaurant Page Requirements):
 * Concept, cuisine, signature dishes, hours, location, seating, reservation and gallery
 */
export const restaurants = [
  {
    slug: 'lotus-pond',
    name: { en: 'Lotus Pond', km: 'ភោជនីយដ្ឋាន ស្រះឈូក (Lotus Pond)' },
    shortFocus: {
      en: 'Khmer dining, lotus-pond setting and family occasions',
      km: 'ម្ហូបខ្មែរ បរិយាកាសស្រះឈូក និងការជួបជុំគ្រួសារ',
    },
    concept: {
      en: 'Glass-walled destination dining overlooking blooming lotus ponds, crafted for warm family occasions, milestone dinners and visiting guests.',
      km: 'ភោជនីយដ្ឋានប្រណីតជញ្ជាំងកញ្ចក់មើលឃើញស្រះឈូករីកស្គុសស្គាយ រចនាឡើងសម្រាប់ការជួបជុំគ្រួសារ ពិធីពិសេស និងការទទួលភ្ញៀវ។',
    },
    cuisine: { en: 'Authentic Khmer & Refined Asian Cuisine', km: 'ម្ហូបខ្មែរប្រពៃណី និងម្ហូបអាស៊ីសម្រិតសម្រាំង' },
    hours: { en: 'Daily · 10:00 – 21:00', km: 'រៀងរាល់ថ្ងៃ · ១០:០០ – ២១:០០' },
    location: { en: 'Central Lotus Pond, Koh Slaket Lifestyle Resort', km: 'កណ្តាលស្រះឈូក រមណីយដ្ឋាន កោះស្លាកែត' },
    seating: {
      en: 'Air-conditioned glass pavilion (up to 120 guests) + private family rooms & lotus terrace',
      km: 'សាលកញ្ចក់ម៉ាស៊ីនត្រជាក់ (ចំណុះ ១២០ នាក់) + បន្ទប់គ្រួសារឯកជន និងរានហាលស្រះឈូក',
    },
    signatureDishes: [
      { en: 'Royal Khmer Fish Amok steamed in banana leaf', km: 'អាម៉ុកត្រីខ្មែរចំហុយក្នុងស្លឹកចេក' },
      { en: 'Lotus-stem prawn salad with roasted peanuts', km: 'ញាំក្រអៅឈូកបង្គា និងសណ្តែកដីលីង' },
      { en: 'Slow-braised Cambodian pepper beef & seasonal river fish', km: 'សាច់គោម្រេចកំពត និងត្រីទឹកសាបតាមរដូវ' },
      { en: 'Traditional Khmer dessert platter with palm sugar', km: 'បង្អែមខ្មែរប្រពៃណីស្ករត្នោត' },
    ],
    image: '/images/lotuspond-pavilion.jpg',
    gallery: [
      '/images/lotuspond-pavilion.jpg',
      '/images/lotuspond-feast.jpg',
      '/images/lotuspond-lanterns.jpg',
      '/images/lotuspond-menu.jpg',
    ],
    menus: [
      {
        key: 'lotus-pond-menu',
        title: { en: 'Lotus Pond Official Menu', km: 'បញ្ជីមុខម្ហូប ភោជនីយដ្ឋាន ស្រះឈូក' },
        pages: kppMenus['lotuspond-restaurant'] || [],
      },
    ],
  },
  {
    slug: 'lertek',
    name: { en: 'LERTEK', km: 'ភោជនីយដ្ឋាន លើទឹក (LERTEK)' },
    shortFocus: {
      en: 'Distinctive over-water dining and signature atmosphere',
      km: 'ការទទួលទានអាហារលើផ្ទៃទឹកដ៏លេចធ្លោ និងបរិយាកាសពិសេស',
    },
    concept: {
      en: 'Over-water culinary pavilion blending 1980s Cambodian nostalgia with contemporary fusion dishes, ideal for sunset dining, couples and executive dinners.',
      km: 'ភោជនីយដ្ឋានលើផ្ទៃទឹក ដែលផ្សំបរិយាកាសអនុស្សាវរីយ៍ទសវត្សរ៍ឆ្នាំ ១៩៨០ ជាមួយម្ហូបរសជាតិច្នៃប្រឌិត ស័ក្តិសមសម្រាប់អាហារពេលល្ងាច និងការជួបជុំពិសេស។',
    },
    cuisine: { en: 'Over-Water Khmer Fusion & Signature Set Menus', km: 'ម្ហូបខ្មែរ-សហសម័យ និងឈុតអាហារពិសេស' },
    hours: { en: 'Daily · 11:00 – 21:30', km: 'រៀងរាល់ថ្ងៃ · ១១:០០ – ២១:៣០' },
    location: { en: 'Over-Water Pavilion, Koh Slaket Lifestyle Resort', km: 'សាលលើផ្ទៃទឹក រមណីយដ្ឋាន កោះស្លាកែត' },
    seating: {
      en: 'Over-water open-breeze deck & intimate tables (up to 90 guests)',
      km: 'រានហាលលើទឹក និងតុឯកជន (ចំណុះ ៩០ នាក់)',
    },
    signatureDishes: [
      { en: 'LERTEK curated sharing set menus for couples & business tables', km: 'ឈុតអាហារពិសេស LERTEK សម្រាប់គូស្នេហ៍ និងភ្ញៀវធុរកិច្ច' },
      { en: 'Chargrilled river prawns with Kampot pepper glaze', km: 'បង្កងដុតទឹកជ្រលក់ម្រេចកំពត' },
      { en: 'Crispy herb-crusted freshwater fish & tamarind dip', km: 'ត្រីទឹកសាបបំពងជី និងទឹកអំពិលទុំ' },
      { en: 'Botanical sunset mocktails and house infusions', km: 'ភេសជ្ជៈរុក្ខជាតិធម្មជាតិពិសេសប្រចាំហាង' },
    ],
    image: '/images/lertek-sunset.jpg',
    gallery: [
      '/images/lertek-sunset.jpg',
      '/images/lertek-gatherings.jpg',
      '/images/lertek-lanterns.jpg',
      '/images/lertek-drinks.jpg',
    ],
    menus: [
      {
        key: 'lertek-menu',
        title: { en: 'LERTEK Set Menu Preview', km: 'បញ្ជីឈុតអាហារ LERTEK' },
        pages: kppMenus['lertek'] || [],
      },
    ],
  },
  {
    slug: 'the-shore-cafe',
    name: { en: 'The Shore Café', km: 'ហាងកាហ្វេ ឌឺហ្សរ (The Shore Café)' },
    shortFocus: {
      en: 'Coffee, light dining and relaxed waterfront lifestyle',
      km: 'កាហ្វេ អាហារសម្រន់ និងបរិយាកាសមាត់ទឹកដ៏ស្រស់ស្រាយ',
    },
    concept: {
      en: 'A contemporary waterfront coffee lounge with reading nooks, artisanal roasts, fresh pastries and high-speed Wi-Fi for relaxed mornings or informal meetings.',
      km: 'ហាងកាហ្វេមាត់ទឹករចនាទំនើប មានកន្លែងអានសៀវភៅ កាហ្វេឆុងប្រកបដោយគុណភាព នំស្រស់ប្រចាំថ្ងៃ និង Wi-Fi លឿនសម្រាប់សម្រាក ឬប្រជុំក្រៅផ្លូវការ។',
    },
    cuisine: { en: 'Specialty Coffee, Organic Juices, Pastries & Light Dining', km: 'កាហ្វេពិសេស ទឹកផ្លែឈើសរីរាង្គ នំស្រស់ និងអាហារសម្រន់' },
    hours: { en: 'Daily · 07:30 – 19:00', km: 'រៀងរាល់ថ្ងៃ · ០៧:៣០ – ១៩:០០' },
    location: { en: 'Lakeside Promenade, Koh Slaket Lifestyle Resort', km: 'មាត់ទឹកសំខាន់ រមណីយដ្ឋាន កោះស្លាកែត' },
    seating: {
      en: 'Indoor air-conditioned lounge & shaded lakeside terrace (up to 70 guests)',
      km: 'បន្ទប់ម៉ាស៊ីនត្រជាក់ និងរានហាលមាត់ទឹក (ចំណុះ ៧០ នាក់)',
    },
    signatureDishes: [
      { en: 'Cambodian single-origin pour-over & iced palm-sugar latte', km: 'កាហ្វេឆុងដៃ និងឡាតេស្ករត្នោតទឹកកក' },
      { en: 'Cold-pressed tropical fruit & herbal wellness juices', km: 'ទឹកផ្លែឈើស្រស់ និងភេសជ្ជៈសុខភាព' },
      { en: 'Freshly baked croissants, tarts and Khmer-inspired pastries', km: 'នំក្រូសង់ នំដុតស្រស់ និងនំរសជាតិខ្មែរ' },
      { en: 'Corporate Coffee Break packages for seminars & workshops', km: 'កញ្ចប់ Coffee Break សម្រាប់កិច្ចប្រជុំ និងសិក្ខាសាលា' },
    ],
    image: '/images/shore-cafe-terrace.jpg',
    gallery: [
      '/images/shore-cafe-terrace.jpg',
      '/images/shore-cafe-coffee.jpg',
      '/images/shore-cafe-pastries.jpg',
      '/images/shore-cafe-corner.jpg',
    ],
    menus: [
      {
        key: 'the-shore-cafe-menu',
        title: { en: 'The Shore Café Menu', km: 'បញ្ជីមុខម្ហូប និងភេសជ្ជៈ The Shore Café' },
        pages: kppMenus['the-shore-cafe'] || [],
      },
    ],
  },
  {
    slug: 'bok-leak',
    name: { en: 'Bok Leak Food Court', km: 'ទីលានអាហារ បុកល័ក្ខ (Bok Leak Food Court)' },
    shortFocus: {
      en: 'Variety, convenience and group-friendly casual dining',
      km: 'ម្ហូបចម្រុះ ងាយស្រួល និងស័ក្តិសមសម្រាប់ការជួបជុំជាក្រុម',
    },
    concept: {
      en: 'Open-air Khmer courtyard food court beneath shaded trees beside the lotus pond, serving freshly prepared Cambodian street food and group-friendly dishes.',
      km: 'ទីលានអាហារបើកចំហក្រោមម្លប់ឈើក្បែរស្រះឈូក បម្រើអាហារសម្រន់ និងម្ហូបខ្មែរចម្អិនក្តៅៗដែលមានជម្រើសចម្រុះសម្រាប់គ្រួសារ និងក្រុមធំ។',
    },
    cuisine: { en: 'Traditional Khmer Street Food, Grills & Casual Dishes', km: 'អាហារសម្រន់បែបខ្មែរ អាំង និងម្ហូបប្រចាំថ្ងៃ' },
    hours: { en: 'Daily · 08:30 – 19:00', km: 'រៀងរាល់ថ្ងៃ · ០៨:៣០ – ១៩:០០' },
    location: { en: 'Shaded Heritage Courtyard, Koh Slaket Lifestyle Resort', km: 'ទីលានម្លប់ឈើ រមណីយដ្ឋាន កោះស្លាកែត' },
    seating: {
      en: 'Open-air shaded courtyard tables & lawn seating (up to 160 guests)',
      km: 'តុអាហារក្រោមម្លប់ឈើ និងវាលស្មៅ (ចំណុះ ១៦០ នាក់)',
    },
    signatureDishes: [
      { en: 'Charcoal-grilled Cambodian skewers & lemongrass beef', km: 'សាច់អាំងចង្កាក់ និងសាច់គោអាំងគល់ស្លឹកគ្រៃ' },
      { en: 'Fresh green mango & papaya salads pounded to order', km: 'ញាំស្វាយខ្ចី និងបុកល្ហុងស្រស់ៗ' },
      { en: 'Khmer noodle soups (Nom Banh Chok) & crispy pancakes (Banh Chhev)', km: 'នំបញ្ចុកខ្មែរ និងនំបាញ់ឆែវស្រួយ' },
      { en: 'Approachable family combo platters for school & office groups', km: 'ឈុតអាហារសមរម្យសម្រាប់ក្រុមសិស្ស និងក្រុមហ៊ុន' },
    ],
    image: '/images/fb-bokleak.jpg',
    gallery: [
      '/images/fb-bokleak.jpg',
      '/images/bokleak-grilled.jpg',
      '/images/bokleak-salad.jpg',
      '/images/bokleak-herbs.jpg',
    ],
    menus: [],
  },
  {
    slug: 'kamping-pouy-krom',
    name: { en: 'Kamping Pouy Krom', km: 'ភោជនីយដ្ឋាន កំពីងពួយក្រោម (Kamping Pouy Krom)' },
    shortFocus: {
      en: 'Floating-hut and waterside experience',
      km: 'បទពិសោធន៍កញ្ចុះបណ្តែតទឹក និងមាត់អូរធម្មជាតិ',
    },
    concept: {
      en: 'Private wooden floating huts resting along O’Lok Yeay Sat Pong stream, where families share authentic Cambodian dishes and unwind in Khmer hammocks.',
      km: 'កញ្ចុះឈើបណ្តែតទឹកឯកជនលើអូរលោកយាយសត្វពង ព័ទ្ធដោយធម្មជាតិបៃតង សម្រាប់ទទួលទានម្ហូបខ្មែរជុំគ្នា និងសម្រាកលើអង្រឹងខ្មែរ។',
    },
    cuisine: { en: 'Authentic Cambodian Country Feasts & Shared River Dishes', km: 'ម្ហូបខ្មែរស្រុកស្រែ និងម្ហូបមាត់ទឹកជុំគ្រួសារ' },
    hours: { en: 'Daily · 09:00 – 19:00', km: 'រៀងរាល់ថ្ងៃ · ០៩:០០ – ១៩:០០' },
    location: { en: 'Lower Stream Waterfront, Koh Slaket Lifestyle Resort', km: 'អូរលោកយាយសត្វពង រមណីយដ្ឋាន កោះស្លាកែត' },
    seating: {
      en: 'Private floating huts (6–16 guests per hut) with traditional Khmer hammocks',
      km: 'កញ្ចុះបណ្តែតទឹកឯកជន (៦–១៦ នាក់ក្នុងមួយកញ្ចុះ) ភ្ជាប់អង្រឹងខ្មែរ',
    },
    signatureDishes: [
      { en: 'Whole grilled freshwater fish with roasted herbs & green mango dip', km: 'ត្រីទឹកសាបដុតអំបិលជាមួយទឹកត្រីស្វាយ' },
      { en: 'Free-range Khmer roasted chicken with Kampot lime-pepper', km: 'មាន់ស្រែដុតទឹកជ្រលក់អំបិលម្រេចក្រូចឆ្មារ' },
      { en: 'Traditional sour soup (Samlor Machu) with seasonal water greens', km: 'សម្លម្ជូរគ្រឿង និងបន្លែធម្មជាតិតាមរដូវ' },
      { en: 'Fresh young coconuts and chilled lotus-seed drinks', km: 'ដូងខ្ចីស្រស់ និងទឹកគ្រាប់ឈូកត្រជាក់' },
    ],
    image: '/images/fb-kampingpouy-krom.jpg',
    gallery: [
      '/images/fb-kampingpouy-krom.jpg',
      '/images/kampingpouy-krom-deck.jpg',
      '/images/kampingpouy-krom-bamboo.jpg',
      '/images/kampingpouy-krom-bites.jpg',
    ],
    menus: [
      {
        key: 'kamping-pouy-krom-menu',
        title: { en: 'Kamping Pouy Krom Menu', km: 'បញ្ជីមុខម្ហូប កំពីងពួយក្រោម' },
        pages: kppMenus['kampingpouy'] || [],
      },
    ],
  },
  {
    slug: 'kamping-pouy-ler',
    name: { en: 'Kamping Pouy Ler', km: 'ភោជនីយដ្ឋាន កំពីងពួយលើ (Kamping Pouy Ler)' },
    shortFocus: {
      en: 'Elevated group and family experience',
      km: 'បទពិសោធន៍អាហារគ្រួសារ និងក្រុមធំលើកញ្ចុះមាត់ទឹក',
    },
    concept: {
      en: 'Elevated long wooden pavilions overlooking the blooming lotus ponds, purpose-built for larger family reunions, tour groups and corporate lunch outings.',
      km: 'កញ្ចុះឈើវែងលើទីទួលគយគន់ទេសភាពស្រះឈូក រចនាឡើងសម្រាប់ការជួបជុំគ្រួសារធំ ក្រុមទេសចរ និងអាហារថ្ងៃត្រង់ក្រុមហ៊ុន។',
    },
    cuisine: { en: 'Cambodian Regional Specialties & Group Banquet Platters', km: 'ម្ហូបខ្មែរប្រចាំតំបន់ និងឈុតអាហារជាក្រុម' },
    hours: { en: 'Daily · 09:00 – 19:30', km: 'រៀងរាល់ថ្ងៃ · ០៩:០០ – ១៩:៣០' },
    location: { en: 'Upper Lotus Pond Deck, Koh Slaket Lifestyle Resort', km: 'ជួរកញ្ចុះលើស្រះឈូក រមណីយដ្ឋាន កោះស្លាកែត' },
    seating: {
      en: 'Elevated shaded long pavilions (up to 150 guests, flexible group tables)',
      km: 'កញ្ចុះឈើវែងមានខ្យល់ធម្មជាតិ (ចំណុះរហូតដល់ ១៥០ នាក់)',
    },
    signatureDishes: [
      { en: 'Pre-ordered Cambodian family banquet sets (8–12 guests per table)', km: 'ឈុតអាហារគ្រួសារ និងក្រុម (៨–១២ នាក់ក្នុងមួយតុ)' },
      { en: 'Stir-fried lotus shoots & seasonal Mekong prawns', km: 'ឆាក្រអៅឈូកបង្គាទឹកសាប' },
      { en: 'Clay-pot braised fish with palm caramel and young ginger', km: 'ត្រីខឆ្នាំងដីស្ករត្នោត និងខ្ញីខ្ចី' },
      { en: 'Seasonal Cambodian fruit platters', km: 'ផ្លែឈើខ្មែរតាមរដូវកាល' },
    ],
    image: '/images/fb-kampingpouy-ler.jpg',
    gallery: [
      '/images/fb-kampingpouy-ler.jpg',
      '/images/kampingpouy-ler-pavilion.jpg',
      '/images/kampingpouy-ler-platters.jpg',
      '/images/kampingpouy-ler-outlook.jpg',
    ],
    menus: [
      {
        key: 'kamping-pouy-ler-menu',
        title: { en: 'Kamping Pouy Ler Menu', km: 'បញ្ជីមុខម្ហូប កំពីងពួយលើ' },
        pages: kppMenus['kampingpouy'] || [],
      },
    ],
  },
]

export function getRestaurantBySlug(slug) {
  return restaurants.find((r) => r.slug === slug) || null
}

/**
 * Venue Content Data Fields strictly following Section 8 (p. 12):
 * Venue name & short description | Indoor/outdoor classification | Standing, theatre, classroom, banquet capacities |
 * Dimensions & ceiling height | Available furniture & AV equipment | Catering options & food-service restrictions |
 * Accessibility, parking & restroom info | Photo gallery, floor plan & downloadable fact sheet | Enquire button that preselects venue
 */
export const venues = [
  {
    id: 'harmony-hall',
    name: { en: 'Harmony Hall', km: 'សាលសុខដុមរមនា (Harmony Hall)' },
    shortDescription: {
      en: 'Flagship air-conditioned multipurpose hall for conferences, corporate forums, Khmer weddings and formal banquets.',
      km: 'សាលមហោស្រព និងសន្និសីទពហុបំណងម៉ាស៊ីនត្រជាក់ សម្រាប់សិក្ខាសាលា វេទិកាក្រុមហ៊ុន ពិធីមង្គលការ និងពិធីជប់លៀងផ្លូវការ។',
    },
    classification: { en: 'Indoor (Climate-Controlled)', km: 'ក្នុងអគារ (ម៉ាស៊ីនត្រជាក់ពេញលេញ)' },
    capacities: {
      standing: 320,
      theatre: 300,
      classroom: 160,
      banquet: 240,
    },
    dimensions: {
      en: '24 m × 14 m (336 sqm) · Ceiling height: 5.8 m',
      km: '២៤ ម៉ែត្រ × ១៤ ម៉ែត្រ (៣៣៦ ម៉ែត្រការ៉េ) · កម្ពស់ពិដាន ៥.៨ ម៉ែត្រ',
    },
    furnitureAndAv: {
      en: 'High-resolution LED video wall, acoustic sound engineering, wireless lapel & handheld microphones, podium, banquet round tables, conference desks, ergonomic chairs and stage lighting.',
      km: 'អេក្រង់ LED កម្រិតច្បាស់ ប្រព័ន្ធសំឡេងស្ដង់ដារ មីក្រូហ្វូនឥតខ្សែ វេទិកា តុមូលពិធីជប់លៀង តុសិក្ខាសាលា និងប្រព័ន្ធភ្លើងឆាក។',
    },
    catering: {
      en: 'Full in-house Khmer & Asian banquet menus, buffet catering and The Shore Café Coffee Breaks. External catering is not permitted except approved wedding cake or ceremonial offerings.',
      km: 'បម្រើម្ហូបខ្មែរ អាស៊ី ប៊ូហ្វេ និង Coffee Break ផ្ទាល់ពីរមណីយដ្ឋាន។ មិនអនុញ្ញាតឱ្យនាំអាហារពីខាងក្រៅ លើកលែងនំមង្គលការ ឬគ្រឿងសក្ការៈប្រពៃណីដែលបានឯកភាព។',
    },
    accessibilityAndParking: {
      en: 'Step-free ground-floor entrance, wheelchair-accessible restrooms, VIP holding room and complimentary paved parking for 80+ cars and tour coaches.',
      km: 'ច្រកចូលជាន់ផ្ទាល់ដីងាយស្រួលសម្រាប់រទេះជនពិការ បន្ទប់ទឹកស្តង់ដារ បន្ទប់រង់ចាំ VIP និងចំណតរថយន្តឥតគិតថ្លៃជាង ៨០ គ្រឿង និងរថយន្តក្រុង។',
    },
    floorPlanNotes: {
      en: 'Rectangular pillar-free main floor with front raised stage (6 m × 3 m), dual side entry doors and adjacent foyer for registration.',
      km: 'សាលរាងចតុកោណគ្មានសសរកណ្តាល មានឆាកខាងមុខ (៦ម × ៣ម) ច្រកចូលចំហៀងទាំងសងខាង និងទីធ្លាខាងមុខសម្រាប់ចុះឈ្មោះភ្ញៀវ។',
    },
    image: '/images/lotuspond-pavilion.jpg',
    gallery: ['/images/lotuspond-pavilion.jpg', '/images/hero-koh-slaket.jpg', '/images/lertek-gatherings.jpg'],
    suitableFor: ['mice', 'wedding'],
  },
  {
    id: 'lotus-pavilion',
    name: { en: 'Lotus Pond Glass Pavilion', km: 'សាលកញ្ចក់ ស្រះឈូក' },
    shortDescription: {
      en: 'Scenic lakeside glass venue ideal for intimate micro weddings, executive lunches and family celebrations.',
      km: 'សាលកញ្ចក់មាត់ស្រះឈូកដ៏ស្រស់ស្អាត ស័ក្តិសមសម្រាប់អាពាហ៍ពិពាហ៍ខ្នាតតូច អាហារថ្នាក់ដឹកនាំ និងពិធីគ្រួសារ។',
    },
    classification: { en: 'Indoor with Lakeside Terrace', km: 'ក្នុងអគារ និងរានហាលមាត់ស្រះឈូក' },
    capacities: {
      standing: 130,
      theatre: 100,
      classroom: 60,
      banquet: 100,
    },
    dimensions: {
      en: '16 m × 10 m (160 sqm) · Ceiling height: 4.2 m',
      km: '១៦ ម៉ែត្រ × ១០ ម៉ែត្រ (១៦០ ម៉ែត្រការ៉េ) · កម្ពស់ពិដាន ៤.២ ម៉ែត្រ',
    },
    furnitureAndAv: {
      en: 'Portable PA system, wireless microphones, 75-inch presentation display, round dining tables, linens and floral ceremony backdrop options.',
      km: 'ប្រព័ន្ធសំឡេងចល័ត មីក្រូហ្វូនឥតខ្សែ អេក្រង់បង្ហាញ ៧៥ អ៊ីញ តុអាហារ និងជម្រើសតុបតែងផ្កាសម្រាប់ពិធី។',
    },
    catering: {
      en: 'Curated set menus and family-style feasts directly from Lotus Pond Kitchen; custom vegetarian & halal-friendly options on advance request.',
      km: 'ឈុតអាហារសម្រិតសម្រាំងពីផ្ទះបាយស្រះឈូក ដោយមានជម្រើសម្ហូបបួស ឬតាមតម្រូវការពិសេសពេលកក់ជាមុន។',
    },
    accessibilityAndParking: {
      en: 'Paved garden walkway from main car park, dedicated pavilion restrooms and buggy transfer available for elderly guests.',
      km: 'ផ្លូវដើររាបស្មើពីចំណតរថយន្ត បន្ទប់ទឹកក្បែរសាល និងមានរថយន្តតូចជួយដឹកជញ្ជូនភ្ញៀវវ័យចំណាស់។',
    },
    floorPlanNotes: {
      en: 'Panoramic 270-degree glass perimeter overlooking the lotus pond with covered outdoor arrival deck.',
      km: 'ជញ្ជាំងកញ្ចក់ ២៧០ ដឺក្រេមើលឃើញស្រះឈូក អមដោយរានហាលទទួលភ្ញៀវមានដំបូល។',
    },
    image: '/images/lotuspond-lanterns.jpg',
    gallery: ['/images/lotuspond-lanterns.jpg', '/images/lotuspond-feast.jpg', '/images/lotuspond-pavilion.jpg'],
    suitableFor: ['wedding', 'mice'],
  },
  {
    id: 'riverside-heritage-lawn',
    name: { en: 'Bok Leak Heritage Lawn & Waterfront Grounds', km: 'ទីលានវាលស្មៅ និងមាត់ទឹក បុកល័ក្ខ' },
    shortDescription: {
      en: 'Expansive open-air green lawn and waterfront garden for team building, cultural festivals and outdoor evening receptions.',
      km: 'វាលស្មៅធម្មជាតិបើកចំហ និងសួនមាត់ទឹកធំទូលាយ សម្រាប់ Team Building ពិធីវប្បធម៌ និងពិធីជប់លៀងក្រៅអគារ។',
    },
    classification: { en: 'Outdoor (Open-Air with Marquee Option)', km: 'ក្រៅអគារ (អាចដំឡើងរោងតង់បាន)' },
    capacities: {
      standing: 450,
      theatre: 300,
      classroom: 120,
      banquet: 280,
    },
    dimensions: {
      en: '40 m × 25 m (1,000 sqm open lawn) · Unlimited open sky',
      km: '៤០ ម៉ែត្រ × ២៥ ម៉ែត្រ (១,០០០ ម៉ែត្រការ៉េ) · ទីធ្លាបើកចំហ',
    },
    furnitureAndAv: {
      en: 'Outdoor festival sound rig, warm lantern festoon lighting, timber stage platform, outdoor banquet seating and optional weatherproof marquee tents.',
      km: 'ប្រព័ន្ធសំឡេងក្រៅអគារ ភ្លើងគោមតុបតែង ឆាកឈើ តុកៅអីក្រៅអគារ និងជម្រើសដំឡើងរោងតង់ការពារភ្លៀង។',
    },
    catering: {
      en: 'Live BBQ stations, traditional Khmer snack carts and buffet catering by Koh Slaket chefs; sound curfew 22:00 to respect local neighbours.',
      km: 'ស្ថានីយអាំងផ្ទាល់ រទេះអាហារសម្រន់ខ្មែរ និងប៊ូហ្វេដោយចុងភៅកោះស្លាកែត (កំណត់បញ្ចប់សំឡេងម៉ោង ២២:០០ ដើម្បីគោរពសហគមន៍ជុំវិញ)។',
    },
    accessibilityAndParking: {
      en: 'Direct coach drop-off lane, adjacent clean outdoor restroom block and shaded rest pavilions.',
      km: 'ផ្លូវចុះភ្ញៀវសម្រាប់រថយន្តក្រុង បន្ទប់ទឹកស្អាតក្បែរទីលាន និងកញ្ចុះម្លប់សម្រាប់សម្រាក។',
    },
    floorPlanNotes: {
      en: 'Level lawn bordered by mature shade trees and lotus pond edge; backup indoor capacity available in Harmony Hall.',
      km: 'វាលស្មៅរាបស្មើព័ទ្ធដោយដើមឈើម្លប់ និងស្រះឈូក ដោយមានសាលសុខដុមរមនាជាជម្រើសបម្រុងពេលមានភ្លៀង។',
    },
    image: '/images/hero-koh-slaket.jpg',
    gallery: ['/images/hero-koh-slaket.jpg', '/images/fb-bokleak.jpg', '/images/lertek-sunset.jpg'],
    suitableFor: ['mice', 'wedding'],
  },
  {
    id: 'executive-retreat-room',
    name: { en: 'Kien Svay Executive Retreat Room', km: 'បន្ទប់ប្រជុំថ្នាក់ដឹកនាំ កៀនស្វាយ' },
    shortDescription: {
      en: 'Quiet, private workshop room for leadership off-sites, board meetings, coaching cohorts and couple seminars.',
      km: 'បន្ទប់សិក្ខាសាលាឯកជនស្ងប់ស្ងាត់ សម្រាប់កិច្ចប្រជុំក្រុមប្រឹក្សា ថ្នាក់ដឹកនាំ ការបង្វឹក និងវគ្គជីវិតគូ។',
    },
    classification: { en: 'Indoor (Private Air-Conditioned)', km: 'ក្នុងអគារ (បន្ទប់ឯកជនម៉ាស៊ីនត្រជាក់)' },
    capacities: {
      standing: 60,
      theatre: 50,
      classroom: 36,
      banquet: 40,
    },
    dimensions: {
      en: '10 m × 8 m (80 sqm) · Ceiling height: 3.4 m',
      km: '១០ ម៉ែត្រ × ៨ ម៉ែត្រ (៨០ ម៉ែត្រការ៉េ) · កម្ពស់ពិដាន ៣.៤ ម៉ែត្រ',
    },
    furnitureAndAv: {
      en: 'Modular U-shape or boardroom tables, 4K smart screen, flipcharts, high-speed Wi-Fi and dedicated tea/coffee station.',
      km: 'តុប្រជុំបត់បែនរាងអក្សរ U ឬ Boardroom អេក្រង់ 4K ក្ដារសរសេរ Wi-Fi លឿន និងកន្លែងតែ-កាហ្វេផ្ទាល់ខ្លួន។',
    },
    catering: {
      en: 'Morning and afternoon Coffee Breaks from The Shore Café plus working lunch at Lotus Pond or LERTEK.',
      km: 'Coffee Break ពេលព្រឹក-រសៀលពី The Shore Café និងអាហារថ្ងៃត្រង់នៅ Lotus Pond ឬ LERTEK។',
    },
    accessibilityAndParking: {
      en: 'Ground-level access, nearby restrooms and private VIP parking spaces.',
      km: 'ច្រកចូលជាន់ផ្ទាល់ដី បន្ទប់ទឹកជិតបន្ទប់ និងចំណត VIP ក្បែរនោះ។',
    },
    floorPlanNotes: {
      en: 'Natural daylight windows facing garden greenery with blackout blinds for presentations.',
      km: 'បង្អួចទទួលពន្លឺធម្មជាតិមើលឃើញសួនបៃតង និងមានវាំងននបិទពន្លឺសម្រាប់បង្ហាញស្លាយ។',
    },
    image: '/images/pillar-harmony.jpg',
    gallery: ['/images/pillar-harmony.jpg', '/images/shore-cafe-corner.jpg'],
    suitableFor: ['mice'],
  },
]

/**
 * Eight Signature Experiences (Section 5 - Section 4) + Recreation (Section 8)
 * Every page answers the 6 required questions (Section 8):
 * 1. What is it? 2. Who is it for? 3. What is included? 4. Where does it happen? 5. How much time is needed? 6. How does the visitor enquire or book?
 */
export const experiences = [
  {
    slug: 'dining',
    aliasPath: null,
    category: { en: 'Culinary', km: 'ម្ហូបអាហារ' },
    title: { en: 'Destination Dining', km: 'ភោជនីយដ្ឋាន និងម្ហូបអាហារ' },
    shortDesc: {
      en: 'Six distinct dining concepts from lotus-pond Khmer cuisine and over-water fusion to waterfront coffee and floating huts.',
      km: 'ភោជនីយដ្ឋាន ៦ បែប ចាប់ពីម្ហូបខ្មែរស្រះឈូក ភោជនីយដ្ឋានលើទឹក កាហ្វេមាត់ទឹក រហូតដល់កញ្ចុះបណ្តែតទឹក។',
    },
    image: '/images/lotuspond-feast.jpg',
    enquiryType: 'restaurant',
    answers: {
      whatIsIt: {
        en: 'A curated collection of six distinct restaurants and cafés across Koh Slaket Lifestyle Resort celebrating Cambodian flavours, waterfront ambiance and family hospitality.',
        km: 'បណ្តុំភោជនីយដ្ឋាន និងហាងកាហ្វេ ៦ កន្លែងក្នុងរមណីយដ្ឋាន កោះស្លាកែត ដែលបម្រើម្ហូបខ្មែរ បរិយាកាសមាត់ទឹក និងបដិសណ្ឋារកិច្ចកក់ក្តៅ។',
      },
      whoIsItFor: {
        en: 'Families, couples, friend groups, business lunches, tour groups and travellers exploring Kien Svay.',
        km: 'គ្រួសារ គូស្នេហ៍ ក្រុមមិត្តភក្តិ អាហារធុរកិច្ច ក្រុមទេសចរ និងភ្ញៀវមកទស្សនាកៀនស្វាយ។',
      },
      whatsIncluded: {
        en: 'Complimentary resort entry & parking for diners, lakeside/floating-hut seating, bilingual menus and pre-ordered group set menus.',
        km: 'ការចូលទស្សនា និងចំណតរថយន្តឥតគិតថ្លៃសម្រាប់ភ្ញៀវពិសាអាហារ កន្លែងអង្គុយមាត់ទឹក/កញ្ចុះ ម៉ឺនុយ ២ ភាសា និងឈុតអាហារជាក្រុម។',
      },
      where: {
        en: 'Koh Slaket Lifestyle Resort, National Road 1, Kien Svay District, Kandal Province (20 mins from Phnom Penh).',
        km: 'រមណីយដ្ឋាន កោះស្លាកែត ផ្លូវជាតិលេខ ១ ស្រុកកៀនស្វាយ ខេត្តកណ្តាល (២០ នាទីពីភ្នំពេញ)។',
      },
      duration: {
        en: '1.5 to 4 hours (ideal to pair lunch with an afternoon walk, café visit or hammock rest).',
        km: '១.៥ ដល់ ៤ ម៉ោង (អាចភ្ជាប់អាហារថ្ងៃត្រង់ជាមួយការដើរលំហែ ហាងកាហ្វេ ឬសម្រាកលើអង្រឹង)។',
      },
      howToBook: {
        en: 'Walk-ins are welcome daily; advance reservations are recommended for weekends, floating huts and groups of 8+.',
        km: 'អាចមកផ្ទាល់រៀងរាល់ថ្ងៃ ប៉ុន្តែណែនាំឱ្យកក់ទុកជាមុនសម្រាប់ថ្ងៃចុងសប្តាហ៍ កញ្ចុះបណ្តែតទឹក និងក្រុមចាប់ពី ៨ នាក់ឡើង។',
      },
    },
    highlights: [
      { en: 'Lotus Pond — Khmer fine dining & family occasions', km: 'Lotus Pond — ម្ហូបខ្មែរប្រណីត និងការជួបជុំគ្រួសារ' },
      { en: 'LERTEK — Over-water signature dining', km: 'LERTEK — ភោជនីយដ្ឋានលើទឹកបរិយាកាសពិសេស' },
      { en: 'The Shore Café — Specialty coffee & waterfront pastries', km: 'The Shore Café — កាហ្វេ និងនំស្រស់មាត់ទឹក' },
      { en: 'Bok Leak, Kamping Pouy Ler & Krom — Casual & floating-hut dining', km: 'បុកល័ក្ខ កំពីងពួយលើ និងក្រោម — អាហារក្រុម និងកញ្ចុះបណ្តែតទឹក' },
    ],
  },
  {
    slug: 'cultural',
    category: { en: 'Heritage', km: 'វប្បធម៌' },
    title: { en: 'Khmer Cultural Experiences', km: 'បទពិសោធន៍វប្បធម៌ខ្មែរ' },
    shortDesc: {
      en: 'Traditional Khmer attire fittings, live culinary demonstrations, ancestral craftsmanship and cultural storytelling.',
      km: 'សម្លៀកបំពាក់ប្រពៃណីខ្មែរ ការបង្ហាញចម្អិនម្ហូបខ្មែរ ស្នាដៃសិប្បកម្មដូនតា និងការនិទានរឿងវប្បធម៌។',
    },
    image: '/images/bokleak-ceramics.jpg',
    enquiryType: 'visit',
    answers: {
      whatIsIt: {
        en: 'Hands-on cultural immersion introducing Khmer traditional attire, culinary heritage, 100% handcrafted Cambodian artisan works at Romduol Mlis Ruot and five architectural backdrops.',
        km: 'បទពិសោធន៍ផ្ទាល់ជាមួយសម្លៀកបំពាក់ប្រពៃណីខ្មែរ ការចម្អិនម្ហូបប្រពៃណី ស្នាដៃសិប្បកម្មកូនខ្មែរ ១០០% នៅរំដួលម្លិះរួត និងស្ថាបត្យកម្ម ៥ រចនាបថ។',
      },
      whoIsItFor: {
        en: 'Cambodian families passing on heritage to children, cultural travellers, international visitors, school excursions and pre-wedding couples.',
        km: 'គ្រួសារខ្មែរ ភ្ញៀវទេសចរវប្បធម៌ ភ្ញៀវអន្តរជាតិ ទស្សនកិច្ចសិក្សាសាលារៀន និងគូស្នេហ៍ថតរូប Pre-wedding។',
      },
      whatsIncluded: {
        en: 'Guided heritage walk, optional traditional costume dressing & portrait locations, live Khmer cooking sessions (by booking) and craft gallery access.',
        km: 'ការណែនាំស្វែងយល់វប្បធម៌ ការស្លៀកសម្លៀកបំពាក់ប្រពៃណី ការបង្ហាញចម្អិនម្ហូប (កក់ជាមុន) និងការទស្សនាហាងសិប្បកម្ម។',
      },
      where: {
        en: 'Heritage Courtyard, Romduol Mlis Ruot Boutique & Themed Architectural Houses at Koh Slaket Lifestyle Resort.',
        km: 'ទីលានវប្បធម៌ ហាង រំដួលម្លិះរួត និងផ្ទះស្ថាបត្យកម្មប្រណីតនៅរមណីយដ្ឋាន កោះស្លាកែត។',
      },
      duration: {
        en: '1 to 3 hours (live cooking workshops run 90 minutes; attire & photography sessions 2–3 hours).',
        km: '១ ដល់ ៣ ម៉ោង (វគ្គចម្អិនម្ហូប ៩០ នាទី; ស្លៀកសម្លៀកបំពាក់ និងថតរូប ២–៣ ម៉ោង)។',
      },
      howToBook: {
        en: 'Gallery browsing is open daily 08:30–18:30; book cooking demos and group cultural programmes at least 48 hours ahead.',
        km: 'ហាងសិប្បកម្មបើករៀងរាល់ថ្ងៃ ០៨:៣០–១៨:៣០; សូមកក់វគ្គចម្អិនម្ហូប ឬកម្មវិធីក្រុមយ៉ាងតិច ៤៨ ម៉ោងជាមុន។',
      },
    },
    extraDetails: [
      { label: { en: 'Schedule', km: 'កាលវិភាគ' }, value: { en: 'Daily 08:30–18:30 (Cooking demos by appointment at 10:00 or 14:30)', km: 'រៀងរាល់ថ្ងៃ ០៨:៣០–១៨:៣០ (វគ្គចម្អិនម្ហូបតាមការកក់ ម៉ោង ១០:០០ ឬ ១៤:៣០)' } },
      { label: { en: 'Cultural Etiquette', km: 'ក្រមសីលធម៌វប្បធម៌' }, value: { en: 'Respectful attire encouraged when visiting traditional pavilions; ask before photographing artisans.', km: 'ណែនាំឱ្យស្លៀកពាក់សមរម្យពេលទស្សនាសាលប្រពៃណី និងសុំការអនុញ្ញាតមុនថតរូបសិប្បករ។' } },
      { label: { en: 'Accessibility', km: 'ភាពងាយស្រួលចូលទស្សនា' }, value: { en: 'Step-free garden pathways connecting Romduol Mlis Ruot, Bok Leak Courtyard and Lotus Pond.', km: 'ផ្លូវសួនរាបស្មើភ្ជាប់ហាងរំដួលម្លិះរួត ទីលានបុកល័ក្ខ និងស្រះឈូក។' } },
    ],
  },
  {
    slug: 'weddings',
    aliasPath: '/events/weddings',
    category: { en: 'Celebrations', km: 'ពិធីមង្គលការ' },
    title: { en: 'Weddings and Celebrations', km: 'ពិធីមង្គលការ និងការអបអរសាទរ' },
    shortDesc: {
      en: 'Traditional Khmer ceremonies, intimate micro weddings, lakeside receptions and pre-marriage harmony support.',
      km: 'ពិធីមង្គលការប្រពៃណីខ្មែរ អាពាហ៍ពិពាហ៍ខ្នាតតូច ពិធីជប់លៀងមាត់ទឹក និងការគាំទ្រត្រៀមជីវិតគូ។',
    },
    image: '/images/lotuspond-lanterns.jpg',
    enquiryType: 'wedding',
    answers: {
      whatIsIt: {
        en: 'Purposeful, culturally grounded wedding venues and celebration packages uniting authentic Khmer ceremony traditions, lakeside reception venues and optional KouPrenGPret premarital preparation.',
        km: 'ទីតាំង និងកញ្ចប់ពិធីមង្គលការប្រកបដោយអត្ថន័យ ដែលរួមបញ្ចូលពិធីប្រពៃណីខ្មែរ ទីតាំងជប់លៀងមាត់ទឹក និងការណែនាំត្រៀមជីវិតគូពីគូព្រេងព្រឹទ្ធ។',
      },
      whoIsItFor: {
        en: 'Engaged Cambodian and international couples seeking authentic Khmer weddings, micro weddings (30–100 guests), grand receptions (up to 300 guests) and family milestones.',
        km: 'គូដណ្តឹងកម្ពុជា និងអន្តរជាតិ ដែលស្វែងរកពិធីមង្គលការប្រពៃណីខ្មែរ អាពាហ៍ពិពាហ៍ខ្នាតតូច (៣០–១០០ នាក់) ឬពិធីធំ (រហូតដល់ ៣០០ នាក់)។',
      },
      whatsIncluded: {
        en: 'Dedicated ceremony & banquet venue, Khmer culinary menus, floral & traditional décor coordination, audio-visual stage, bridal suite and pre-wedding photography grounds.',
        km: 'ទីតាំងពិធី និងសាលជប់លៀង ម៉ឺនុយអាហារខ្មែរ ការតុបតែងផ្កា ប្រព័ន្ធសំឡេង បន្ទប់សម្រាកគូស្វាមីភរិយា និងទីតាំងថតរូប Pre-wedding។',
      },
      where: {
        en: 'Harmony Hall (up to 240 banquet), Lotus Pond Glass Pavilion (up to 100 banquet) and Heritage Waterfront Lawn (up to 280 banquet).',
        km: 'សាលសុខដុមរមនា (២៤០ នាក់), សាលកញ្ចក់ស្រះឈូក (១០០ នាក់) និងទីលានមាត់ទឹក (២៨០ នាក់)។',
      },
      duration: {
        en: 'Half-day micro weddings (4–6 hours) or full traditional morning-to-evening Khmer ceremonies (1–2 days).',
        km: 'អាពាហ៍ពិពាហ៍ខ្នាតតូចកន្លះថ្ងៃ (៤–៦ ម៉ោង) ឬពិធីប្រពៃណីខ្មែរពេញលេញ (១–២ ថ្ងៃ)។',
      },
      howToBook: {
        en: 'Request a private wedding consultation and site tour online; our team responds within one business day.',
        km: 'ស្នើសុំការប្រឹក្សាពិធីមង្គលការ និងការចុះមើលទីតាំងតាមទម្រង់ខាងក្រោម ក្រុមការងារនឹងឆ្លើយតបក្នុង ១ ថ្ងៃធ្វើការ។',
      },
    },
    packages: [
      {
        name: { en: 'Intimate Micro Wedding (30–80 Guests)', km: 'កញ្ចប់អាពាហ៍ពិពាហ៍ខ្នាតតូច (៣០–៨០ នាក់)' },
        venue: { en: 'Lotus Pond Glass Pavilion', km: 'សាលកញ្ចក់ ស្រះឈូក' },
        inclusions: {
          en: 'Ceremony setup, 8-course Khmer banquet, floral arch, sound system, pre-wedding photo access & couple consultation.',
          km: 'ការរៀបចំពិធី ម្ហូបខ្មែរ ៨ មុខ ខ្លោងទ្វារផ្កា ប្រព័ន្ធសំឡេង ទីតាំងថត Pre-wedding និងការប្រឹក្សាជីវិតគូ។',
        },
      },
      {
        name: { en: 'Traditional Khmer Ceremony & Banquet (100–240 Guests)', km: 'កញ្ចប់មង្គលការប្រពៃណីខ្មែរពេញលេញ (១០០–២៤០ នាក់)' },
        venue: { en: 'Harmony Hall + Waterfront Lawn', km: 'សាលសុខដុមរមនា + ទីលានមាត់ទឹក' },
        inclusions: {
          en: 'Morning cultural ceremony space (Achar & Pinpeat coordination), LED stage, full banquet catering, bridal lounge & valet parking.',
          km: 'ទីតាំងពិធីពេលព្រឹក (សម្របសម្រួលអាចារ្យ និងភ្លេងពិណពាទ្យ) ឆាក LED ម្ហូបជប់លៀងពេញលេញ បន្ទប់គូស្វាមីភរិយា និងចំណតរថយន្ត។',
        },
      },
      {
        name: { en: 'Pre-Wedding Photography & Cultural Shoot', km: 'កញ្ចប់ថតរូប Pre-wedding និងវប្បធម៌' },
        venue: { en: 'Five Themed Houses, Lotus Ponds & Floating Huts', km: 'ផ្ទះ ៥ រចនាបថ ស្រះឈូក និងកញ្ចុះមាត់ទឹក' },
        inclusions: {
          en: 'Full-day grounds permit, dressing room access, refreshment credits at The Shore Café and optional Khmer traditional attire.',
          km: 'សិទ្ធិថតរូបពេញមួយថ្ងៃ បន្ទប់ផ្លាស់សម្លៀកបំពាក់ ភេសជ្ជៈនៅ The Shore Café និងជម្រើសសម្លៀកបំពាក់ប្រពៃណី។',
        },
      },
    ],
    faqs: [
      {
        q: { en: 'Can we host both the traditional Khmer morning ceremony and evening dinner at Koh Slaket?', km: 'តើអាចរៀបចំទាំងពិធីប្រពៃណីពេលព្រឹក និងពិធីពិសាភោជនាហារពេលល្ងាចនៅកោះស្លាកែតបានទេ?' },
        a: { en: 'Yes. Many couples hold the morning procession and blessing ceremony at Lotus Pavilion or the Heritage Courtyard, followed by an air-conditioned reception in Harmony Hall.', km: 'បាន! គូស្វាមីភរិយាជាច្រើនរៀបចំពិធីហែជំនូន និងសូត្រមន្តពេលព្រឹកនៅសាលស្រះឈូក ឬទីលានវប្បធម៌ រួចបន្តពិធីជប់លៀងពេលល្ងាចនៅសាលសុខដុមរមនា។' },
      },
      {
        q: { en: 'Do you support premarital preparation alongside the wedding?', km: 'តើមានកម្មវិធីត្រៀមលក្ខណៈមុនអាពាហ៍ពិពាហ៍ភ្ជាប់ជាមួយដែរឬទេ?' },
        a: { en: 'Yes. Couples can optionally add a private premarital relationship-guidance session through KouPrenGPret Harmony Development Center.', km: 'មាន! គូស្វាមីភរិយាអាចជ្រើសរើសបន្ថែមវគ្គណែនាំត្រៀមជីវិតគូជាមួយមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា គូព្រេងព្រឹទ្ធ។' },
      },
      {
        q: { en: 'How far in advance should we reserve our wedding date?', km: 'តើគួរកក់កាលបរិច្ឆេទពិធីមង្គលការមុនប៉ុន្មានខែ?' },
        a: { en: 'We recommend enquiring 3 to 9 months ahead for peak dry-season weekends (November–April), though micro weddings can often be arranged within 4–6 weeks.', km: 'យើងណែនាំឱ្យកក់មុន ៣ ដល់ ៩ ខែសម្រាប់រដូវប្រាំង (វិច្ឆិកា–មេសា) ចំណែកអាពាហ៍ពិពាហ៍ខ្នាតតូចអាចរៀបចំបានក្នុង ៤–៦ សប្តាហ៍។' },
      },
    ],
  },
  {
    slug: 'mice',
    aliasPath: '/events/mice',
    category: { en: 'Corporate & Events', km: 'កិច្ចប្រជុំ និង MICE' },
    title: { en: 'Corporate Events and MICE', km: 'កិច្ចប្រជុំ សន្និសីទ និង MICE' },
    shortDesc: {
      en: 'Purpose-built conference halls, acoustic AV, team-building lawns and executive catering 20 minutes from Phnom Penh.',
      km: 'សាលសន្និសីទស្តង់ដារ ប្រព័ន្ធ AV ទីលាន Team Building និងម្ហូបអាហារក្រុមហ៊ុន ២០ នាទីពីភ្នំពេញ។',
    },
    image: '/images/pillar-hospitality.jpg',
    enquiryType: 'mice',
    answers: {
      whatIsIt: {
        en: 'End-to-end Meetings, Incentives, Conferences and Exhibitions (MICE) facilities combining modern indoor halls with refreshing lakeside nature and hospitality.',
        km: 'សេវាកម្មរៀបចំកិច្ចប្រជុំ សិក្ខាសាលា សន្និសីទ និងកម្មវិធីក្រុមហ៊ុនពេញលេញ ដែលរួមបញ្ចូលសាលទំនើបជាមួយធម្មជាតិមាត់ទឹក។',
      },
      whoIsItFor: {
        en: 'Corporations, banks, NGOs, ministries, universities, associations and international delegations.',
        km: 'ក្រុមហ៊ុនឯកជន ធនាគារ អង្គការ ស្ថាប័នរដ្ឋ សាកលវិទ្យាល័យ សមាគម និងគណៈប្រតិភូអន្តរជាតិ។',
      },
      whatsIncluded: {
        en: 'Venue setup in theatre/classroom/U-shape/banquet layout, LED wall & sound engineering, Wi-Fi, The Shore Café coffee breaks, Khmer/Asian lunch and dedicated event coordinator.',
        km: 'ការរៀបចំសាលតាមទម្រង់ដែលត្រូវការ អេក្រង់ LED និងសំឡេង Wi-Fi កាហ្វេសម្រន់ អាហារថ្ងៃត្រង់ និងអ្នកសម្របសម្រួលផ្ទាល់។',
      },
      where: {
        en: 'Harmony Hall, Kien Svay Executive Retreat Room, Lotus Pavilion & Heritage Lawn at Koh Slaket Lifestyle Resort.',
        km: 'សាលសុខដុមរមនា បន្ទប់ប្រជុំថ្នាក់ដឹកនាំ សាលស្រះឈូក និងទីលានវាលស្មៅ នៅរមណីយដ្ឋាន កោះស្លាកែត។',
      },
      duration: {
        en: 'Half-day meetings (4 hours), full-day conferences (8 hours) or multi-day corporate retreats (2–3 days).',
        km: 'កិច្ចប្រជុំកន្លះថ្ងៃ (៤ ម៉ោង) សន្និសីទពេញមួយថ្ងៃ (៨ ម៉ោង) ឬកម្មវិធីក្រុមហ៊ុន ២–៣ ថ្ងៃ។',
      },
      howToBook: {
        en: 'Select a venue below to prefill your event enquiry, or download our venue fact sheet for internal approvals.',
        km: 'ជ្រើសរើសទីតាំងខាងក្រោមដើម្បីបំពេញទម្រង់សាកសួរភ្លាមៗ ឬទាញយកឯកសារព័ត៌មានទីតាំង (Fact Sheet)។',
      },
    },
    categoriesList: [
      { en: 'Khmer weddings', km: 'ពិធីមង្គលការខ្មែរ' },
      { en: 'Micro weddings', km: 'អាពាហ៍ពិពាហ៍ខ្នាតតូច' },
      { en: 'Corporate meetings', km: 'កិច្ចប្រជុំក្រុមហ៊ុន' },
      { en: 'Conferences and seminars', km: 'សន្និសីទ និងសិក្ខាសាលា' },
      { en: 'Incentive programmes', km: 'កម្មវិធីលើកទឹកចិត្តបុគ្គលិក' },
      { en: 'Leadership and family retreats', km: 'កម្មវិធីថ្នាក់ដឹកនាំ និងគ្រួសារ' },
      { en: 'Private celebrations', km: 'ពិធីជប់លៀងឯកជន' },
      { en: 'Film and production events', km: 'កម្មវិធីភាពយន្ត និងផលិតកម្ម' },
    ],
  },
  {
    slug: 'retreats',
    category: { en: 'Harmony & Retreats', km: 'កម្មវិធីសម្រាកលំហែ' },
    title: { en: 'Couples and Family Retreats', km: 'កម្មវិធីសម្រាកលំហែគូស្នេហ៍ និងគ្រួសារ' },
    shortDesc: {
      en: 'Guided communication workshops, nature relaxation, wellness care and shared meals designed to strengthen relationships.',
      km: 'សិក្ខាសាលាទំនាក់ទំនង ការសម្រាកលំហែក្នុងធម្មជាតិ សុខុមាលភាព និងអាហារជុំគ្នា ដើម្បីពង្រឹងចំណងគ្រួសារ។',
    },
    image: '/images/pillar-harmony.jpg',
    enquiryType: 'visit',
    answers: {
      whatIsIt: {
        en: 'Curated day and weekend retreats co-designed by Koh Slaket Lifestyle Resort and KouPrenGPret Harmony Development Center to nurture couple communication, parenting and family connection.',
        km: 'កម្មវិធីសម្រាកលំហែ ១ ថ្ងៃ ឬចុងសប្តាហ៍ សហការរៀបចំដោយរមណីយដ្ឋាន កោះស្លាកែត និងមជ្ឈមណ្ឌល គូព្រេងព្រឹទ្ធ ដើម្បីពង្រឹងទំនាក់ទំនងគូស្នេហ៍ និងគ្រួសារ។',
      },
      whoIsItFor: {
        en: 'Engaged couples, married partners, multi-generational families and leadership teams seeking meaningful reconnection.',
        km: 'គូដណ្តឹង គូស្វាមីភរិយា គ្រួសារចម្រុះជំនាន់ និងក្រុមថ្នាក់ដឹកនាំ។',
      },
      whatsIncluded: {
        en: 'Facilitated relationship-guidance or family workshops, waterfront meals, wellness pool/spa access and supervised children’s play options.',
        km: 'វគ្គណែនាំទំនាក់ទំនង និងគ្រួសារដោយអ្នកសម្របសម្រួលជំនាញ អាហារមាត់ទឹក សេវាសុខុមាលភាព និងទីធ្លាកម្សាន្តកុមារ។',
      },
      where: {
        en: 'Koh Slaket Lifestyle Resort & Harmony Development Retreat Spaces, Kien Svay.',
        km: 'រមណីយដ្ឋាន កោះស្លាកែត និងបន្ទប់សិក្ខាសាលា មជ្ឈមណ្ឌលសុខដុមរមនា ស្រុកកៀនស្វាយ។',
      },
      duration: {
        en: 'Half-day (4 hours), Full-day (08:30–16:30) or 2-Day Weekend Retreat.',
        km: 'កន្លះថ្ងៃ (៤ ម៉ោង) ពេញមួយថ្ងៃ (០៨:៣០–១៦:៣០) ឬចុងសប្តាហ៍ ២ ថ្ងៃ។',
      },
      howToBook: {
        en: 'Enquire for private group dates via Koh Slaket Group, or view public cohort calendars on KouPrenGPret.com.',
        km: 'សាកសួរសម្រាប់ក្រុមឯកជនតាមរយៈទម្រង់ខាងក្រោម ឬពិនិត្យកាលវិភាគសាធារណៈលើ KouPrenGPret.com។',
      },
    },
    extraDetails: [
      { label: { en: 'Facilitators', km: 'អ្នកសម្របសម្រួល' }, value: { en: 'Experienced relationship-education facilitators and family-development coaches from KouPrenGPret HDC (non-clinical professional education).', km: 'អ្នកសម្របសម្រួល និងគ្រូបង្វឹកជំនាញផ្នែកអប់រំទំនាក់ទំនង និងអភិវឌ្ឍគ្រួសារពី KouPrenGPret HDC។' } },
      { label: { en: 'Sample Schedule', km: 'កាលវិភាគគំរូ' }, value: { en: '08:30 Arrival coffee · 09:00 Guided dialogue session · 12:00 Lotus Pond lunch · 14:00 Nature & reflection activity · 16:00 Closing commitments.', km: '០៨:៣០ កាហ្វេស្វាគមន៍ · ០៩:០០ សិក្ខាសាលាសន្ទនា · ១២:០០ អាហារថ្ងៃត្រង់ស្រះឈូក · ១៤:០០ សកម្មភាពធម្មជាតិ · ១៦:០០ បូកសរុប។' } },
    ],
  },
  {
    slug: 'wellness',
    category: { en: 'Wellbeing', km: 'សុខុមាលភាព' },
    title: { en: 'Wellness Experiences', km: 'បទពិសោធន៍សុខុមាលភាព' },
    shortDesc: {
      en: 'Outdoor freshwater swimming pool, poolside fitness gym, traditional Khmer massage and restorative herbal care.',
      km: 'អាងហែលទឹកបែបធម្មជាតិ ក្លឹបហាត់ប្រាណមាត់អាង ម៉ាស្សាប្រពៃណីខ្មែរ និងការថែទាំដោយឱសថធម្មជាតិ។',
    },
    image: '/images/pillar-wellness.jpg',
    enquiryType: 'visit',
    answers: {
      whatIsIt: {
        en: 'Three nature-surrounded wellness facilities — freshwater pool, fitness club and traditional Khmer spa — designed for daily vitality and calm stress relief.',
        km: 'ហេដ្ឋារចនាសម្ព័ន្ធសុខុមាលភាព ៣ កន្លែង៖ អាងហែលទឹកធម្មជាតិ ក្លឹបហាត់ប្រាណ និងស្ប៉ាម៉ាស្សាប្រពៃណីខ្មែរ សម្រាប់សុខភាពប្រចាំថ្ងៃ។',
      },
      whoIsItFor: {
        en: 'Day visitors, local fitness members, retreat guests, couples and seniors looking for gentle movement and herbal restoration.',
        km: 'ភ្ញៀវប្រចាំថ្ងៃ សមាជិកហាត់ប្រាណ ភ្ញៀវកម្មវិធីសម្រាកលំហែ គូស្នេហ៍ និងមនុស្សពេញវ័យគ្រប់រូប។',
      },
      whatsIncluded: {
        en: 'Locker & shower access, towels, filtered drinking water, lifeguard supervision at the pool and certified therapists for spa treatments.',
        km: 'បន្ទប់ផ្លាស់សម្លៀកបំពាក់ និងងូតទឹក កន្សែង ទឹកពិសា អ្នកការពារសុវត្ថិភាពអាងហែលទឹក និងអ្នកជំនាញម៉ាស្សាមានវិញ្ញាបនបត្រ។',
      },
      where: {
        en: 'Koh Slaket Wellness Sanctuary, within Koh Slaket Lifestyle Resort, Kien Svay.',
        km: 'មជ្ឈមណ្ឌលសុខុមាលភាព កោះស្លាកែត ក្នុងបរិវេណរមណីយដ្ឋាន កោះស្លាកែត ស្រុកកៀនស្វាយ។',
      },
      duration: {
        en: '1 to 3 hours per session (60 or 90-minute Khmer massage treatments; flexible pool & gym day passes).',
        km: '១ ដល់ ៣ ម៉ោង (ម៉ាស្សាខ្មែរ ៦០ ឬ ៩០ នាទី; អាងហែលទឹក និងក្លឹបហាត់ប្រាណតាមពេលវេលាបត់បែន)។',
      },
      howToBook: {
        en: 'Pool and gym welcome walk-ins daily; pre-book massage & herbal spa appointments to guarantee preferred time slots.',
        km: 'អាងហែលទឹក និង Gym អាចមកផ្ទាល់បាន; សូមកក់សេវាម៉ាស្សា និងស្ប៉ាជាមុនដើម្បីធានាម៉ោងដែលអ្នកចង់បាន។',
      },
    },
    extraDetails: [
      { label: { en: 'Operating Hours', km: 'ម៉ោងបើកបម្រើ' }, value: { en: 'Swimming Pool: 06:00–20:00 · Fitness Gym: 06:00–21:00 · Massage & Spa: 09:00–21:00', km: 'អាងហែលទឹក៖ ០៦:០០–២០:០០ · Gym៖ ០៦:០០–២១:០០ · ម៉ាស្សា និងស្ប៉ា៖ ០៩:០០–២១:០០' } },
      { label: { en: 'Suitability & Safety', km: 'សុវត្ថិភាព និងភាពសមស្រប' }, value: { en: 'Children under 12 must be accompanied by an adult at the pool; please inform spa therapists of any health conditions or pregnancy.', km: 'កុមារក្រោម ១២ ឆ្នាំត្រូវមានមនុស្សពេញវ័យតាមដានពេលហែលទឹក; សូមជូនដំណឹងអ្នកម៉ាស្សាបើមានបញ្ហាសុខភាព ឬមានផ្ទៃពោះ។' } },
    ],
  },
  {
    slug: 'entertainment',
    category: { en: 'Film & Music', km: 'ភាពយន្ត និងតន្ត្រី' },
    title: { en: 'Film, Music and Entertainment', km: 'ភាពយន្ត តន្ត្រី និងកម្សាន្ត' },
    shortDesc: {
      en: 'Original Khmer cinema, live cultural music showcases, short educational films and scenic production studios.',
      km: 'ភាពយន្តខ្មែរដើម តន្ត្រីវប្បធម៌ ភាពយន្តអប់រំខ្លីៗ និងស្ទូឌីយោផលិតកម្មក្នុងបរិយាកាសធម្មជាតិ។',
    },
    image: '/images/pillar-film-media.jpg',
    enquiryType: 'media',
    answers: {
      whatIsIt: {
        en: 'Creative storytelling and entertainment powered by Koh Slaket Studios and Davitra Media — spanning Khmer feature films, original music releases, screening nights and location filming.',
        km: 'ការនិទានរឿង និងកម្សាន្តដោយ ស្ទូឌីយោ កោះស្លាកែត និង ដាវីត្រា មេឌា — រួមមានភាពយន្តខ្មែរ ចម្រៀងដើម ការចាក់បញ្ចាំង និងទីតាំងថត។',
      },
      whoIsItFor: {
        en: 'Film and music enthusiasts, families attending seasonal cultural screenings, Cambodian artists, agencies and film production crews.',
        km: 'អ្នកស្រឡាញ់ភាពយន្ត និងតន្ត្រី គ្រួសារចូលរួមកម្មវិធីចាក់បញ្ចាំង សិល្បករខ្មែរ ទីភ្នាក់ងារ និងក្រុមផលិតកម្ម។',
      },
      whatsIncluded: {
        en: 'Access to curated screening events, studio recording bookings, five themed architectural film locations and on-site production coordination.',
        km: 'កម្មវិធីចាក់បញ្ចាំងពិសេស ការកក់បន្ទប់ថតសំឡេង ទីតាំងថតផ្ទះស្ថាបត្យកម្ម ៥ រចនាបថ និងក្រុមសម្របសម្រួលទីតាំង។',
      },
      where: {
        en: 'Koh Slaket Studios, Davitra Media Recording Rooms & Scenic Grounds in Kien Svay.',
        km: 'ស្ទូឌីយោ កោះស្លាកែត បន្ទប់ថត ដាវីត្រា មេឌា និងទីធ្លាធម្មជាតិ កៀនស្វាយ។',
      },
      duration: {
        en: 'Evening screenings (2 hours); studio recording and location shoots booked in half-day, full-day or multi-day blocks.',
        km: 'ការចាក់បញ្ចាំងពេលល្ងាច (២ ម៉ោង); ការថតសំឡេង និងថតភាពយន្តអាចកក់កន្លះថ្ងៃ ពេញមួយថ្ងៃ ឬច្រើនថ្ងៃ។',
      },
      howToBook: {
        en: 'Submit a Media & Production enquiry with your project type, dates and location needs.',
        km: 'ផ្ញើទម្រង់សាកសួរផ្នែកផលិតកម្ម ដោយបញ្ជាក់ប្រភេទគម្រោង កាលបរិច្ឆេទ និងតម្រូវការទីតាំង។',
      },
    },
  },
  {
    slug: 'accommodation',
    category: { en: 'Stays & Nature', km: 'ការស្នាក់នៅ និងធម្មជាតិ' },
    title: { en: 'Accommodation and Nature Escapes', km: 'ការស្នាក់នៅ និងធម្មជាតិ' },
    shortDesc: {
      en: 'Tranquil waterfront pavilions and garden retreat stays paired with breakfast, wellness access and nature walks.',
      km: 'កន្លែងស្នាក់នៅស្ងប់ស្ងាត់មាត់ទឹក និងសួនធម្មជាតិ ភ្ជាប់អាហារពេលព្រឹក សុខុមាលភាព និងផ្លូវដើរលំហែ។',
    },
    image: '/images/kampingpouy-ler-outlook.jpg',
    enquiryType: 'accommodation',
    answers: {
      whatIsIt: {
        en: 'Calm nature-inspired resort stays designed for couples, families and retreat participants wishing to extend their visit beyond a day trip.',
        km: 'កន្លែងស្នាក់នៅបែបធម្មជាតិស្ងប់ស្ងាត់ សម្រាប់គូស្នេហ៍ គ្រួសារ និងក្រុមកម្មវិធីដែលចង់សម្រាកលំហែលើសពីមួយថ្ងៃ។',
      },
      whoIsItFor: {
        en: 'Weekend getaway couples, visiting families, bridal parties and corporate or harmony retreat delegations.',
        km: 'គូស្នេហ៍សម្រាកចុងសប្តាហ៍ គ្រួសារ ភ្ញៀវពិធីមង្គលការ និងក្រុមកម្មវិធីសិក្ខាសាលា។',
      },
      whatsIncluded: {
        en: 'Private air-conditioned pavilion/suite, morning breakfast at The Shore Café or Lotus Pond, freshwater swimming pool access, Wi-Fi and parking.',
        km: 'បន្ទប់ស្នាក់នៅឯកជនម៉ាស៊ីនត្រជាក់ អាហារពេលព្រឹក ការប្រើប្រាស់អាងហែលទឹក Wi-Fi និងចំណតរថយន្ត។',
      },
      where: {
        en: 'Garden & Waterfront Accommodation Zone, Koh Slaket Lifestyle Resort, Kien Svay.',
        km: 'តំបន់ស្នាក់នៅសួនធម្មជាតិ និងមាត់ទឹក រមណីយដ្ឋាន កោះស្លាកែត ស្រុកកៀនស្វាយ។',
      },
      duration: {
        en: '1 to 3 nights (Check-in from 14:00 · Check-out by 12:00 noon).',
        km: '១ ដល់ ៣ យប់ (Check-in ចាប់ពីម៉ោង ១៤:០០ · Check-out មុនម៉ោង ១២:០០ ថ្ងៃត្រង់)។',
      },
      howToBook: {
        en: 'Submit your preferred dates, guest count and room type via our Accommodation enquiry form for direct availability confirmation.',
        km: 'ផ្ញើកាលបរិច្ឆេទ ចំនួនភ្ញៀវ និងប្រភេទបន្ទប់តាមទម្រង់ខាងក្រោម ដើម្បីទទួលការបញ្ជាក់បន្ទប់ទំនេរផ្ទាល់។',
      },
    },
    rooms: [
      {
        type: { en: 'Waterfront Couple Pavilion', km: 'បន្ទប់មាត់ទឹកសម្រាប់គូស្នេហ៍' },
        occupancy: { en: '2 Adults', km: 'មនុស្សពេញវ័យ ២ នាក់' },
        amenities: { en: 'King bed, private pond-view terrace, rain shower, Wi-Fi, tea/coffee & breakfast for two.', km: 'គ្រែធំ រានហាលមើលស្រះឈូក បន្ទប់ទឹកទំនើប Wi-Fi តែ-កាហ្វេ និងអាហារពេលព្រឹក ២ នាក់។' },
      },
      {
        type: { en: 'Garden Family Villa', km: 'វីឡាសួនធម្មជាតិសម្រាប់គ្រួសារ' },
        occupancy: { en: 'Up to 4 Adults + 2 Children', km: 'មនុស្សពេញវ័យ ៤ នាក់ + កុមារ ២ នាក់' },
        amenities: { en: 'Two bedrooms, living lounge, shaded garden verandah, pool & playground access, breakfast included.', km: 'បន្ទប់គេង ២ បន្ទប់ទទួលភ្ញៀវ រានហាលសួនបៃតង សិទ្ធិប្រើអាងហែលទឹក-សួនកុមារ និងអាហារពេលព្រឹក។' },
      },
      {
        type: { en: 'Retreat & Bridal Suite Block', km: 'ឈុតបន្ទប់សម្រាប់ក្រុមកម្មវិធី និងពិធីមង្គលការ' },
        occupancy: { en: 'Group allocation (customisable)', km: 'បែងចែកសម្រាប់ក្រុមតាមតម្រូវការ' },
        amenities: { en: 'Coordinated rooms near Harmony Hall with early check-in options for event hosts and speakers.', km: 'បន្ទប់នៅជិតសាលសុខដុមរមនា មានជម្រើស Check-in មុនម៉ោងសម្រាប់ម្ចាស់កម្មវិធី និងវាគ្មិន។' },
      },
    ],
    extraDetails: [
      { label: { en: 'Stay Policies', km: 'គោលការណ៍ការស្នាក់នៅ' }, value: { en: 'Check-in 14:00 · Check-out 12:00 · Non-smoking indoor rooms · Quiet hours after 22:00 · Free cancellation up to 72 hours prior.', km: 'Check-in ១៤:០០ · Check-out ១២:០០ · ហាមជក់បារីក្នុងបន្ទប់ · រក្សាភាពស្ងប់ស្ងាត់ក្រោយម៉ោង ២២:០០ · អាចលុបចោលឥតគិតថ្លៃមុន ៧២ ម៉ោង។' } },
    ],
  },
  {
    slug: 'recreation',
    category: { en: 'Family & Outdoors', km: 'គ្រួសារ និងការកម្សាន្ត' },
    title: { en: 'Family Recreation and Nature Activities', km: 'ការកម្សាន្តគ្រួសារ និងសកម្មភាពធម្មជាតិ' },
    shortDesc: {
      en: 'Max’s Playground for children, The Playhouse for teenagers, Khmer hammocks, shaded gardens and ponds.',
      km: 'សួនកម្សាន្តកុមារ Max’s Playground, The Playhouse សម្រាប់យុវវ័យ អង្រឹងខ្មែរ និងសួនធម្មជាតិ។',
    },
    image: '/images/kampingpouy-krom-deck.jpg',
    enquiryType: 'visit',
    answers: {
      whatIsIt: {
        en: 'Safe, family-friendly outdoor and indoor recreational zones across Koh Slaket Lifestyle Resort so every generation enjoys a full day in nature.',
        km: 'តំបន់កម្សាន្តក្រៅ និងក្នុងអគារប្រកបដោយសុវត្ថិភាពសម្រាប់គ្រប់វ័យ ដើម្បីឱ្យគ្រួសារទាំងមូលរីករាយពេញមួយថ្ងៃក្នុងធម្មជាតិ។',
      },
      whoIsItFor: {
        en: 'Young children (ages 3–11 at Max’s Playground), teenagers (ages 12–18 at The Playhouse), parents and grandparents.',
        km: 'កុមារតូច (អាយុ ៣–១១ ឆ្នាំ នៅ Max’s Playground), យុវវ័យ (១២–១៨ ឆ្នាំ នៅ The Playhouse) មាតាបិតា និងជីដូនជីតា។',
      },
      whatsIncluded: {
        en: 'Access to shaded lakeside gardens, Khmer hammocks, freshwater fish-feeding viewpoints, children’s play zone and teen hangout.',
        km: 'សួនមាត់ទឹក អង្រឹងខ្មែរ កន្លែងគយគន់ត្រីទឹកសាប និងសត្វស្លាប សួនកុមារ និងកន្លែងកម្សាន្តយុវវ័យ។',
      },
      where: {
        en: 'Family Recreation Zone & Waterfront Gardens, Koh Slaket Lifestyle Resort.',
        km: 'តំបន់កម្សាន្តគ្រួសារ និងសួនមាត់ទឹក រមណីយដ្ឋាន កោះស្លាកែត។',
      },
      duration: {
        en: '2 to 5 hours (ideal for Saturday or Sunday family outings).',
        km: '២ ដល់ ៥ ម៉ោង (ស័ក្តិសមបំផុតសម្រាប់ដំណើរកម្សាន្តគ្រួសារថ្ងៃសៅរ៍ ឬអាទិត្យ)។',
      },
      howToBook: {
        en: 'No reservation needed for casual family visits; enquire in advance for school trips or birthday gatherings.',
        km: 'មិនចាំបាច់កក់សម្រាប់ការមកលេងគ្រួសារធម្មតាទេ; សូមទាក់ទងជាមុនសម្រាប់ក្រុមសាលារៀន ឬពិធីខួបកំណើត។',
      },
    },
    extraDetails: [
      { label: { en: 'Age Suitability & Supervision', km: 'អាយុសមស្រប និងការមើលថែ' }, value: { en: 'Max’s Playground (ages 3–11) requires parent/guardian supervision at all times. The Playhouse is tailored for ages 12+.', km: 'Max’s Playground (៣–១១ ឆ្នាំ) តម្រូវឱ្យមានមាតាបិតា ឬអាណាព្យាបាលមើលថែជានិច្ច។ The Playhouse សម្រាប់អាយុ ១២ ឆ្នាំឡើង។' } },
      { label: { en: 'Operating Hours & Fees', km: 'ម៉ោងបើក និងថ្លៃសេវា' }, value: { en: 'Open daily 08:00–18:30. Garden walks and hammocks are complimentary for resort diners; nominal activity fees apply for select indoor games and pool passes.', km: 'បើករៀងរាល់ថ្ងៃ ០៨:០០–១៨:៣០។ ផ្លូវដើរ និងអង្រឹងឥតគិតថ្លៃសម្រាប់ភ្ញៀវពិសាអាហារ; មានថ្លៃសេវាតិចតួចសម្រាប់ល្បែងខ្លះ និងអាងហែលទឹក។' } },
      { label: { en: 'Safety Guidance', km: 'ការណែនាំសុវត្ថិភាព' }, value: { en: 'Please watch children closely near ponds and floating-hut walkways; first-aid assistance is stationed at main reception.', km: 'សូមប្រុងប្រយ័ត្នកុមារនៅក្បែរស្រះទឹក និងស្ពានកញ្ចុះ; មានកន្លែងសង្គ្រោះបឋមនៅការិយាល័យទទួលភ្ញៀវ។' } },
    ],
  },
]

export const signatureEightSlugs = [
  'dining',
  'cultural',
  'weddings',
  'mice',
  'retreats',
  'wellness',
  'entertainment',
  'accommodation',
]

export function getExperienceBySlug(slug) {
  return experiences.find((e) => e.slug === slug) || null
}

/**
 * Flagship Destination Modules per Section 5 (Section 5 Flagship Destination)
 */
export const resortModules = [
  {
    title: { en: 'Restaurants & Cafés', km: 'ភោជនីយដ្ឋាន និងហាងកាហ្វេ' },
    desc: { en: 'Six distinct concepts including Lotus Pond, LERTEK and The Shore Café.', km: 'ជម្រើស ៦ បែប រួមមាន Lotus Pond, LERTEK និង The Shore Café។' },
    path: '/experiences/dining',
  },
  {
    title: { en: 'Floating Huts & Waterfront', km: 'កញ្ចុះបណ្តែតទឹក និងមាត់ទឹក' },
    desc: { en: 'Private stream-side huts and traditional Khmer hammocks at Kamping Pouy Krom.', km: 'កញ្ចុះបណ្តែតទឹកឯកជន និងអង្រឹងខ្មែរនៅ កំពីងពួយក្រោម។' },
    path: '/restaurants/kamping-pouy-krom',
  },
  {
    title: { en: 'Wedding & Event Venues', km: 'ទីតាំងពិធីមង្គលការ និងកម្មវិធី' },
    desc: { en: 'Traditional Khmer ceremony pavilions, glass banquet halls and lakeside lawns.', km: 'សាលពិធីប្រពៃណី សាលកញ្ចក់ និងទីលានមាត់ទឹក។' },
    path: '/events/weddings',
  },
  {
    title: { en: 'Meeting & Retreat Facilities', km: 'សាលប្រជុំ និងកម្មវិធីសម្រាកលំហែ' },
    desc: { en: 'Harmony Hall (50–300 guests), LED walls, acoustic AV and executive rooms.', km: 'សាលសុខដុមរមនា (៥០–៣០០ នាក់) អេក្រង់ LED និងបន្ទប់ប្រជុំថ្នាក់ដឹកនាំ។' },
    path: '/experiences/mice',
  },
  {
    title: { en: 'Family Recreation', km: 'ការកម្សាន្តសម្រាប់គ្រួសារ' },
    desc: { en: 'Max’s Playground, The Playhouse, shaded walkways and freshwater ponds.', km: 'សួនកុមារ Max’s Playground, The Playhouse និងសួនធម្មជាតិ។' },
    path: '/experiences/recreation',
  },
  {
    title: { en: 'Khmer Architecture & Cultural Spaces', km: 'ស្ថាបត្យកម្មខ្មែរ និងវប្បធម៌' },
    desc: { en: 'Romduol Mlis Ruot handcrafted artisan boutique, traditional attire and five themed houses.', km: 'ហាងសិប្បកម្ម រំដួលម្លិះរួត សម្លៀកបំពាក់ប្រពៃណី និងផ្ទះ ៥ រចនាបថ។' },
    path: '/experiences/cultural',
  },
  {
    title: { en: 'Accommodation', km: 'ការស្នាក់នៅ' },
    desc: { en: 'Quiet waterfront couple pavilions, family villas and retreat accommodation.', km: 'បន្ទប់មាត់ទឹកគូស្នេហ៍ វីឡាគ្រួសារ និងបន្ទប់ក្រុមកម្មវិធី។' },
    path: '/experiences/accommodation',
  },
  {
    title: { en: 'Wellness Facilities', km: 'សេវាសុខុមាលភាព' },
    desc: { en: 'Freshwater swimming pool, poolside fitness gym and traditional Khmer massage & spa.', km: 'អាងហែលទឹកធម្មជាតិ ក្លឹបហាត់ប្រាណ និងម៉ាស្សាប្រពៃណីខ្មែរ។' },
    path: '/experiences/wellness',
  },
]
