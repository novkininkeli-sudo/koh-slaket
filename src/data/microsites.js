import logoDavitraMedia from '@/assets/images/image1.png'
import logoKouprengpret from '@/assets/images/logo-kouprengpret.jpg'
import logoDavitraInstitute from '@/assets/images/image8.png'
import logoKohSlaketStudios from '@/assets/images/image9.png'
import logoWellness from '@/assets/images/logo-wellness.png'
import { kppGalleries, kppMenus } from '@/data/kouprengpretMedia'

export const microsites = {
  'koh-slaket': {
    id: 'koh-slaket',
    basePath: '/koh-slaket',
    domain: 'kohslaket.com',
    name: { en: 'Koh Slakèt', km: 'កោះស្លាកែត' },
    subBrand: { en: 'Lifestyle Resort & Wellness', km: 'រមណីយដ្ឋាន និងសុខុមាលភាព' },
    tagline: { en: 'Harmony in Life', km: 'សុខដុមរមនាក្នុងជីវិត' },
    logo: null,
    logoSurface: 'dark',
    theme: {
      isDark: false,
      primary: '#481D29',
      primaryDeep: '#481D29',
      accent: '#7A202E',
      accentSoft: '#A67C35',
      accentOnDark: '#E2BE76',
      ctaBg: '#7A202E',
      ctaInk: '#FFFFFF',
      ctaOnDarkBg: '#F7F2E8',
      ctaOnDarkInk: '#481D29',
      headerBg: 'rgba(255, 255, 255, 0.95)',
      headerText: '#272024',
      headerMuted: '#5A5256',
      headerBorder: 'rgba(72, 29, 41, 0.1)',
      pageBg: '#FFFFFF',
      cardBg: '#FFFFFF',
      altBg: '#F7F2E8',
      ink: '#272024',
      inkMuted: '#5A5256',
      border: '#EAE2D5',
      eyebrow: '#7A202E',
    },
    nav: [
      {
        key: 'hospitality-tourism',
        path: '/hospitality-tourism',
        label: {
          en: 'Hospitality, Tourism & Lifestyle Innovation',
          km: 'បដិសណ្ឋារកិច្ច ទេសចរណ៍ និងនវានុវត្តន៍ជីវិត',
        },
        dropdownAlign: 'left',
        dropdownLayout: 'two-col',
        children: [
          {
            key: 'fb',
            path: '/fb',
            label: {
              en: 'Koh Slaket Lifestyle Resort',
              km: 'រមណីយដ្ឋាន កោះស្លាកែត',
            },
            desc: {
              en: 'Food & Beverage · 6 signature restaurants',
              km: 'អាហារ និងភេសជ្ជៈ · ភោជនីយដ្ឋានទាំង ៦',
            },
            panelEyebrow: {
              en: 'Food & Beverage',
              km: 'អាហារ និងភេសជ្ជៈ',
            },
            panelTitle: {
              en: 'Restaurant',
              km: 'ភោជនីយដ្ឋាន',
            },
            items: [
              {
                key: 'the-shore-cafe',
                path: '/fb/the-shore-cafe',
                label: { en: 'The Shore Café', km: 'The Shore Café' },
                subGroupLabel: { en: 'Food & Drink Menu', km: 'ម៉ឺនុយអាហារ និងភេសជ្ជៈ' },
                subItems: [
                  {
                    key: 'food-menu',
                    path: '/fb/the-shore-cafe-food',
                    label: { en: 'Food', km: 'អាហារ (Food)' },
                  },
                  {
                    key: 'drinks-menu',
                    path: '/fb/the-shore-cafe-drinks',
                    label: { en: 'Drinks', km: 'ភេសជ្ជៈ (Drinks)' },
                  },
                ],
              },
              { key: 'lotuspond-restaurant', path: '/fb/lotuspond-restaurant', label: { en: 'LotusPond', km: 'LotusPond' } },
              { key: 'lertek', path: '/fb/lertek', label: { en: 'LERTEK', km: 'LERTEK' } },
              { key: 'bokleak', path: '/fb/bokleak', label: { en: 'Bokleak', km: 'បុកលាក់ (Bokleak)' } },
              { key: 'kampingpouy-ler', path: '/fb/kampingpouy-ler', label: { en: 'Kampingpouy Ler', km: 'កំពីងពួយលើ (Kampingpouy Ler)' } },
              { key: 'kampingpouy-krom', path: '/fb/kampingpouy-krom', label: { en: 'Kampingpouy Krom', km: 'កំពីងពួយក្រោម (Kampingpouy Krom)' } },
            ],
          },
          {
            key: 'retails',
            path: '/retails',
            label: { en: 'Retails', km: 'ហាងលក់ទំនិញ និងសិប្បកម្ម' },
            desc: { en: 'Curated resort mart & Cambodian craft boutiques', km: 'ហាងទំនិញ និងសិប្បកម្មខ្មែរជ្រើសរើស' },
            panelEyebrow: { en: 'Retails', km: 'ហាងលក់ទំនិញ និងសិប្បកម្ម' },
            panelTitle: { en: 'Boutiques & Mart', km: 'ហាងទំនិញប្រចាំរមណីយដ្ឋាន' },
            items: [
              {
                key: 'cc-mart',
                path: '/retails#cc-mart',
                label: { en: 'C & C Mart', km: 'C & C Mart' },
              },
              {
                key: 'romdoul-malis-rout',
                path: '/retails#romdoul-malis-rout',
                label: { en: 'Romdoul Malis Rout', km: 'Romdoul Malis Rout' },
              },
            ],
          },
          {
            key: 'recreation',
            path: '/recreation',
            label: { en: 'Recreation', km: 'ការកម្សាន្ត និងលំហែកាយ' },
            desc: { en: 'Max’s Playground, The Playhouse & Khmer hammocks', km: 'សួនកម្សាន្តកុមារ The Playhouse និងអង្រឹងខ្មែរ' },
          },
          {
            key: 'mice',
            path: '/mice',
            label: { en: 'MICE', km: 'កិច្ចប្រជុំ សន្និសីទ និងពិព័រណ៍ (MICE)' },
            desc: { en: 'Harmony Hall (50–300 guests), meetings & weddings', km: 'សាលសុខដុមរមនា (៥០–៣០០ នាក់) កិច្ចប្រជុំ និងពិធីមង្គលការ' },
          },
          {
            key: 'commercial-photography',
            path: '/commercial-photography',
            label: {
              en: 'Pre-wedding & Commercial Photography',
              km: 'ថតរូប Pre-wedding និងពាណិជ្ជកម្ម',
            },
            desc: {
              en: 'Pre-wedding, themed houses, music videos & commercial shoots',
              km: 'ទីតាំងថតរូប Pre-wedding ផ្ទះស្ថាបត្យកម្មចម្រុះ និងវីដេអូ',
            },
          },
          {
            key: 'arts-culture',
            path: '/arts-culture',
            label: { en: 'Arts & Culture', km: 'សិល្បៈ និងវប្បធម៌' },
            desc: { en: 'Khmer costumes, live cooking demos & storytelling', km: 'សម្លៀកបំពាក់ប្រពៃណី ការចម្អិនម្ហូបខ្មែរ និងការនិទានរឿង' },
          },
        ],
      },
      {
        key: 'wellness',
        path: '/wellness',
        label: { en: 'Wellness', km: 'សុខុមាលភាព' },
        children: [
          {
            key: 'koh-slaket-wellness',
            path: '/wellness',
            label: { en: 'Koh Slakét Wellness', km: 'កោះស្លាកែត សុខុមាលភាព' },
            desc: { en: 'Swimming Pool, Fitness Gym & Khmer Massage Therapy', km: 'អាងហែលទឹក ក្លឹបហាត់ប្រាណ និងម៉ាស្សាប្រពៃណីខ្មែរ' },
          },
        ],
      },
      {
        key: 'education',
        path: '/education',
        label: { en: 'Education', km: 'ការអប់រំ' },
        children: [
          {
            key: 'davitra-institute',
            path: '/education',
            label: { en: 'Davitra Institute', km: 'វិទ្យាស្ថាន ដាវីត្រា' },
            desc: { en: 'Nursery through Associate Degree & vocational tracks', km: 'ពីថ្នាក់មត្តេយ្យ ដល់បរិញ្ញាបត្ររង និងវិជ្ជាជីវៈ' },
            items: [
              { key: 'nursery', path: '/education#nursery', label: { en: 'Nursery', km: 'ថ្នាក់ទារកដ្ឋាន និងមត្តេយ្យ (Nursery)' } },
              { key: 'k1-k12', path: '/education#k1-k12', label: { en: 'K1–K12', km: 'ចំណេះដឹងទូទៅ K1–K12' } },
              { key: 'associate-degree', path: '/education#associate-degree', label: { en: 'Associate Degree', km: 'ថ្នាក់បរិញ្ញាបត្ររង (Associate Degree)' } },
              { key: 'vocational-training', path: '/education#vocational-training', label: { en: 'Vocational Training', km: 'ការបណ្តុះបណ្តាលវិជ្ជាជីវៈ' } },
            ],
          },
        ],
      },
      {
        key: 'film-media-entertainments',
        path: '/film-media-entertainments',
        label: { en: 'Film, Media & Entertainments', km: 'ភាពយន្ត និងកម្សាន្ត' },
        dropdownAlign: 'right',
        children: [
          {
            key: 'koh-slaket-studios',
            path: '/film-media-entertainments#koh-slaket-studios',
            label: { en: 'Koh Slakét Studios', km: 'ស្ទូឌីយោ កោះស្លាកែត' },
            desc: { en: 'Feature film production & theatrical storytelling', km: 'ផលិតកម្មភាពយន្តខ្នាតធំ និងសិល្បៈភាពយន្ត' },
            items: [
              { key: 'movies', path: '/film-media-entertainments#movies', label: { en: 'Movies', km: 'ភាពយន្តខ្នាតធំ (Movies)' } },
            ],
          },
          {
            key: 'davitra-media',
            path: '/film-media-entertainments#davitra-media',
            label: { en: 'Davitra Media', km: 'ដាវីត្រា មេឌា' },
            desc: { en: 'Short educational films & cultural media', km: 'ភាពយន្តអប់រំខ្លីៗ និងមាតិកាផ្សព្វផ្សាយ' },
            items: [
              { key: 'short-educational-movies', path: '/film-media-entertainments#short-educational-movies', label: { en: 'Short Educational Movies', km: 'ភាពយន្តអប់រំខ្លីៗ' } },
            ],
          },
        ],
      },
      {
        key: 'harmony-center',
        path: '/harmony-center',
        label: { en: 'Harmony Center', km: 'មជ្ឈមណ្ឌលសុខដុមរមនា' },
        dropdownAlign: 'right',
        children: [
          {
            key: 'kouprengpret',
            path: '/harmony-center',
            label: { en: 'KouPrenGPret – Harmony Development Center', km: 'គូព្រេងព្រឹទ្ធ – មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' },
            desc: { en: 'Couple • Career • Family & 5 Core Service Areas', km: 'គូជីវិត • អាជីព • គ្រួសារ និងសេវាកម្មស្នូលទាំង ៥' },
          },
        ],
      },
    ],
    contact: {
      address: {
        en: 'National Road 1, Phum Dey Eth Koh Phos, Khum Dey Eth, Kien Svay District, Kandal Province (20 mins from Phnom Penh)',
        km: 'ផ្លូវជាតិលេខ ១ ភូមិដីឥដ្ឋកោះផុស ឃុំដីឥដ្ឋ ស្រុកកៀនស្វាយ ខេត្តកណ្ដាល (២០ នាទីពីរាជធានីភ្នំពេញ)',
      },
      phone: '+855 16 818 424 / +855 96 8888 811',
      hours: {
        en: 'Open Daily · 08:00 AM – 07:00 PM',
        km: 'បើកបម្រើរៀងរាល់ថ្ងៃ · 08:00 AM – 07:00 PM',
      },
    },
    ctaButton: {
      to: '/koh-slaket/visit',
      label: { en: 'Book / Enquire', km: 'កក់ ឬសាកសួរ' },
    },
    hero: {
      eyebrow: { en: 'Main Flagship Destination', km: 'គោលដៅធំ កោះស្លាកែត' },
      title: {
        en: 'Experience Culture, Nature and Authentic Flavour in Harmony.',
        km: 'កន្លែងជួបជុំនៃវប្បធម៌ខ្មែរ ធម្មជាតិបៃតង និងរសជាតិម្ហូបអាហារពិតៗ',
      },
      subtitle: {
        en: 'Discover Khmer hospitality just 20 minutes from Phnom Penh along National Road 1 — uniting diverse lakeside dining, natural wellness, cultural discovery, recreation, and MICE events.',
        km: 'គោលដៅទេសចរណ៍វប្បធម៌ ធម្មជាតិ និងម្ហូបអាហារសម្បូរបែប ត្រឹមតែ ២០ នាទីពីរាជធានីភ្នំពេញ តាមបណ្ដោយផ្លូវជាតិលេខ ១ ក្នុងស្រុកកៀនស្វាយ ខេត្តកណ្ដាល។',
      },
      image: '/images/hero-koh-slaket.jpg',
      primaryAction: { to: '/koh-slaket/hospitality-tourism', label: { en: 'Explore Resort Offerings', km: 'ស្វែងយល់ពីសេវារមណីយដ្ឋាន' } },
      secondaryAction: { to: '/koh-slaket/wellness', label: { en: 'Discover Wellness', km: 'មជ្ឈមណ្ឌលសុខុមាលភាព' } },
    },
    showcaseSlides: [
      {
        id: 'resort',
        image: '/images/hero-koh-slaket.jpg',
        title: {
          en: 'Koh Slakèt Lifestyle Resort',
          km: 'រមណីយដ្ឋាន កោះស្លាកែត',
        },
        description: {
          en: 'Located in Kien Svay District, Kandal Province just 20 minutes from Phnom Penh, Koh Slakèt brings together Khmer culture, lush natural surroundings, diverse dining venues, recreation, and Harmony Hall for local and international guests, couples, families, and corporate delegations.',
          km: 'មានទីតាំងតាមបណ្ដោយផ្លូវជាតិលេខ ១ ក្នុងស្រុកកៀនស្វាយ ខេត្តកណ្ដាល ត្រឹមតែ ២០ នាទីពីភ្នំពេញ កោះស្លាកែតប្រមូលផ្ដុំម្ហូបអាហារសម្បូរបែប វប្បធម៌ខ្មែរ ទេសភាពបៃតង និងសកម្មភាពច្នៃប្រឌិតសម្រាប់គូស្វាមីភរិយា គ្រួសារ និងក្រុមការងារ។',
        },
        to: '/koh-slaket/hospitality-tourism',
      },
      {
        id: 'dining',
        image: '/images/pillar-hospitality.jpg',
        title: {
          en: 'Restaurant & Café Dining Sanctuary',
          km: 'ភោជនីយដ្ឋាន និងហាងកាហ្វេ',
        },
        description: {
          en: 'A rich culinary sanctuary offering diverse waterfront cafés, lotus-pond fine dining, floating river huts, 1980s fusion dining, and traditional Khmer snack courtyards across six signature venues.',
          km: 'ទីតាំងពិសាអាហារ ភេសជ្ជៈ និងសម្រាកលំហែកាយចម្រុះជម្រើស៖ ហាងកាហ្វេឌឺហ្សរ ភោជនីយដ្ឋានស្រះឈូក ភោជនីយដ្ឋានលើទឹក ទីលានបុកល័ក្ខ កំពីងពួយលើ និងកំពីងពួយក្រោម។',
        },
        to: '/koh-slaket/fb',
      },
      {
        id: 'wellness',
        image: '/images/pillar-wellness.jpg',
        title: {
          en: 'Koh Slakèt Wellness Sanctuary',
          km: 'ទីជម្រកសុខុមាលភាព កោះស្លាកែត',
        },
        description: {
          en: 'Promoting a balanced, healthy, happy, and meaningful life through our outdoor freshwater swimming pool, modern poolside fitness gym, traditional Khmer massage & aromatherapy, and holistic wellness retreats.',
          km: 'លើកកម្ពស់ការរស់នៅប្រកបដោយតុល្យភាព សុខភាពល្អ និងសុភមង្គល តាមរយៈអាងហែលទឹកបែបធម្មជាតិ ក្លឹបហាត់ប្រាណទំនើប និងសេវាកម្មម៉ាស្សាប្រពៃណីខ្មែរជាមួយប្រេងរុក្ខជាតិធម្មជាតិ។',
        },
        to: '/koh-slaket/wellness',
      },
      {
        id: 'courtyard',
        image: '/images/pillar-harmony.jpg',
        title: {
          en: 'Culture, Crafts & Celebrations',
          km: 'វប្បធម៌ ស្នាដៃខ្មែរ និងកម្មវិធីពិសេស',
        },
        description: {
          en: 'Experience Khmer traditional costumes, live cooking demonstrations, handcrafted treasures at Romduol Mlis Ruot, pre-wedding photography, and memorable gatherings at Harmony Hall.',
          km: 'ស្វែងយល់ពីសម្លៀកបំពាក់ប្រពៃណីខ្មែរ ការបង្ហាញរបៀបចម្អិនម្ហូបខ្មែរ ស្នាដៃសិប្បកម្មរំដួលម្លិះរួត ការថតរូប Pre-wedding និងពិធីជួបជុំនៅសាលសុខដុមរមនា។',
        },
        to: '/koh-slaket/arts-culture',
      },
    ],
    stats: [
      { value: '6', label: { en: 'Resort Pillars', km: 'សេវារមណីយដ្ឋានសំខាន់ៗ' } },
      { value: '100%', label: { en: 'Khmer Heritage Grounded', km: 'ឈរលើមូលដ្ឋានវប្បធម៌ខ្មែរ' } },
      { value: 'MICE', label: { en: 'Pavilions & Events', km: 'សាលប្រជុំ និងកម្មវិធី' } },
      { value: '365', label: { en: 'Days of Calm Nature', km: 'បរិយាកាសធម្មជាតិស្ងប់ស្ងាត់' } },
    ],
    sections: {
      'hospitality-tourism': {
        homePreview: true,
        eyebrow: {
          en: '1. Hospitality, Tourism & Lifestyle Innovation',
          km: '១. បដិសណ្ឋារកិច្ច ទេសចរណ៍ និងនវានុវត្តន៍ជីវិត',
        },
        storyTitle: {
          en: 'Hospitality, Tourism & Lifestyle Innovation',
          km: 'បដិសណ្ឋារកិច្ច ទេសចរណ៍ និងនវានុវត្តន៍ជីវិត',
        },
        title: {
          en: 'A Destination Blending Culture, Nature & Diverse Culinary Experiences',
          km: 'គោលដៅទេសចរណ៍វប្បធម៌ ធម្មជាតិ និងម្ហូបអាហារសម្បូរបែប ត្រឹមតែ ២០ នាទីពីភ្នំពេញ',
        },
        lead: {
          en: 'Discover Khmer hospitality in a natural setting approximately 20 minutes from Phnom Penh along National Road 1 — bringing together diverse dining, cultural discovery, recreation, and celebrations in one welcoming destination.',
          km: 'សូមអញ្ជើញមកទទួលបទពិសោធន៍បដិសណ្ឋារកិច្ចដ៏កក់ក្ដៅ ដែលផ្សារភ្ជាប់នឹងវប្បធម៌ និងប្រពៃណីខ្មែរ ក្នុងបរិយាកាសធម្មជាតិ តាមបណ្ដោយផ្លូវជាតិលេខ ១ ក្នុងស្រុកកៀនស្វាយ ខេត្តកណ្ដាល។',
        },
        story: [
          {
            en: 'Located in Kien Svay District, Kandal Province approximately 20 minutes from Phnom Penh, Koh Slakèt offers a refreshing escape from the city where Khmer culture, natural surroundings, and diverse culinary experiences come together in harmony.',
            km: 'ដោយចំណាយពេលធ្វើដំណើរប្រមាណ ២០ នាទីពីរាជធានីភ្នំពេញ តាមបណ្ដោយផ្លូវជាតិលេខ ១ ក្នុងស្រុកកៀនស្វាយ ខេត្តកណ្ដាល លោកអ្នកនឹងមកដល់គោលដៅមួយដែលប្រមូលផ្ដុំម្ហូបអាហារសម្បូរបែប ការរៀបចំលម្អតាមបែបវប្បធម៌ខ្មែរ ទេសភាពបៃតងគ្រប់រដូវកាល និងសកម្មភាពច្នៃប្រឌិតនៅក្នុងទីតាំងតែមួយ។',
          },
          {
            en: 'Around the grounds, vibrant freshwater ponds and birds bring life to the scenery, inviting visitors to slow down, stroll through lush gardens, relax in authentic Khmer hammocks, and reconnect with nature.',
            km: 'នៅជុំវិញបរិវេណ ត្រីទឹកសាប និងសត្វស្លាបជាច្រើនប្រភេទបន្ថែមភាពរស់រវើកដល់ទេសភាព និងបង្កើតភាពរីករាយក្នុងពេលដើរទស្សនា។ សម្រស់ធម្មជាតិទាំងនេះអញ្ជើញលោកអ្នកឱ្យបន្ថយល្បឿននៃជីវិតប្រចាំថ្ងៃ ស្រូបយកភាពស្រស់ស្រាយ និងចំណាយពេលនៅជិតធម្មជាតិ។',
          },
          {
            en: 'For Cambodian visitors, it is a heartwarming gathering place celebrating tastes from across the Kingdom. For international guests, dining, cultural encounters, and welcoming hospitality provide authentic insights into Khmer customs, heritage, and genuine warmth.',
            km: 'សម្រាប់ភ្ញៀវខ្មែរ ទីនេះជាកន្លែងជួបជុំដ៏កក់ក្ដៅ និងរីករាយជាមួយមុខម្ហូបដែលប្រមូលផ្ដុំរសជាតិពីតំបន់នានាទូទាំងព្រះរាជាណាចក្រកម្ពុជា។ សម្រាប់ភ្ញៀវអន្តរជាតិ ការទទួលទានអាហារ ការចូលរួមសកម្មភាពវប្បធម៌ និងការប្រាស្រ័យទាក់ទងជាមួយក្រុមការងារទទួលភ្ញៀវ បើកឱកាសឱ្យស្វែងយល់កាន់តែច្បាស់ពីប្រពៃណី និងទឹកចិត្តរាក់ទាក់របស់ប្រជាជនខ្មែរ។',
          },
          {
            en: 'Koh Slakèt warmly welcomes local and international guests, couples, families, friend groups, and corporate delegations for weekend leisure, Harmony Hall conferences, pre-wedding shoots, intimate weddings, and unforgettable memories.',
            km: 'កោះស្លាកែតមានមោទនភាពក្នុងការស្វាគមន៍ភ្ញៀវជាតិ និងអន្តរជាតិ ទាំងគូស្វាមីភរិយា គ្រួសារ ក្រុមមិត្តភក្ដិ និងក្រុមភ្ញៀវមកពីក្រុមហ៊ុន ឬស្ថាប័ននានា សម្រាប់ការកម្សាន្តចុងសប្ដាហ៍ កិច្ចប្រជុំ សិក្ខាសាលា ពិធីមង្គលការ និងការថតរូបអនុស្សាវរីយ៍។',
          },
        ],
        image: kppGalleries['koh-slaket'][0],
        gallery: kppGalleries['koh-slaket'],
        items: [
          {
            code: '1.1',
            id: 'fb',
            to: '/koh-slaket/fb',
            image: kppGalleries['the-shore-cafe'][2],
            title: {
              en: 'Koh Slaket Lifestyle Resort — Food & Beverage',
              km: 'រមណីយដ្ឋាន កោះស្លាកែត — ភោជនីយដ្ឋាន និងហាងកាហ្វេ',
            },
            description: {
              en: 'A rich culinary sanctuary offering six signature venues: The Shore Café, The Lotus Pond, LERTEK, Tilean Bokleak, Komping Pouy Ler, and Komping Pouy Krom.',
              km: 'ទីតាំងពិសាអាហារ ភេសជ្ជៈ និងសម្រាកលំហែកាយចម្រុះជម្រើសទាំង ៦៖ ហាងកាហ្វេឌឺហ្សរ ភោជនីយដ្ឋានស្រះឈូក ភោជនីយដ្ឋានលើទឹក ទីលានបុកល័ក្ខ កំពីងពួយលើ និងកំពីងពួយក្រោម។',
            },
          },
          {
            code: '1.2',
            id: 'retails',
            to: '/koh-slaket/retails',
            image: kppGalleries['romdoul-malis-rout'][0],
            title: { en: 'Retails', km: 'ការលក់រាយ និងវត្ថុអនុស្សាវរីយ៍' },
            description: {
              en: 'Featuring C&C Mart for snacks, beverages and essentials, and Romduol Mlis Ruot for 100% handcrafted authentic Khmer artisan treasures.',
              km: 'រួមមាន ម៉ាត C&C សម្រាប់អាហារសម្រន់ ភេសជ្ជៈ និងសម្ភារៈប្រចាំថ្ងៃ និង រំដួលម្លិះរួត សម្រាប់វត្ថុអនុស្សាវរីយ៍ធ្វើដោយដៃកូនខ្មែរពិតប្រាកដ ១០០%។',
            },
          },
          {
            code: '1.3',
            id: 'recreation',
            to: '/koh-slaket/recreation',
            image: kppGalleries['koh-slaket'][1],
            title: { en: 'Recreation', km: 'ធម្មជាតិ និងការកម្សាន្ត' },
            description: {
              en: 'Scenic grounds, Khmer hammocks, Max’s Playground for children, and The Playhouse for teenagers — enriching activities for all generations.',
              km: 'ទេសភាពធម្មជាតិ អង្រឹងខ្មែរ សួនកម្សាន្ត Max’s Playground សម្រាប់កុមារ និង The Playhouse សម្រាប់យុវវ័យ និងគ្រួសារគ្រប់វ័យ។',
            },
          },
          {
            code: '1.4',
            id: 'mice',
            to: '/koh-slaket/mice',
            image: kppGalleries['mice'][0],
            title: { en: 'MICE', km: 'សាលប្រជុំ សន្និសីទ និងពិធីជួបជុំ (MICE)' },
            description: {
              en: 'Harmony Hall & Meeting Halls (50 to 300 guests) for executive forums, off-site meetings, team building, weddings, and private banquets.',
              km: 'សាលសុខដុមរមនា (Harmony Hall) និងសាលប្រជុំចំណុះ ៥០ ដល់ ៣០០ នាក់ សម្រាប់កិច្ចប្រជុំ សិក្ខាសាលា ពិធីមង្គលការ និងកម្មវិធីក្រុមហ៊ុន។',
            },
          },
          {
            code: '1.5',
            id: 'commercial-photography',
            to: '/koh-slaket/commercial-photography',
            image: kppGalleries['commercial-photography'][0],
            title: {
              en: 'Pre-wedding & Commercial Photography',
              km: 'ការថតរូប Pre-wedding និងពាណិជ្ជកម្ម',
            },
            description: {
              en: 'Prime scenic waterside grounds, Khmer cultural settings, and themed architectural houses for pre-wedding, portraits, commercial shoots, and music videos.',
              km: 'ទីតាំង និងទេសភាពធម្មជាតិ រួមជាមួយការរៀបចំបែបវប្បធម៌ខ្មែរ សម្រាប់ការថតរូបមុនអាពាហ៍ពិពាហ៍ រូបបុគ្គល ការថតពាណិជ្ជកម្ម និងវីដេអូចម្រៀង។',
            },
          },
          {
            code: '1.6',
            id: 'arts-culture',
            to: '/koh-slaket/arts-culture',
            image: kppGalleries['romdoul-malis-rout'][1],
            title: { en: 'Arts & Culture', km: 'សិល្បៈ និងវប្បធម៌ខ្មែរ' },
            description: {
              en: 'Khmer traditional costume experiences, live Khmer cooking demonstrations, cultural storytelling, and authentic ancestral craftsmanship.',
              km: 'បទពិសោធន៍សម្លៀកបំពាក់ប្រពៃណីខ្មែរ ការបង្ហាញរបៀបចម្អិនម្ហូបខ្មែរ ការនិទានរឿងវប្បធម៌ និងស្នាដៃសិល្បៈដូនតាខ្មែរ។',
            },
          },
        ],
      },
      fb: {
        homePreview: false,
        eyebrow: {
          en: '1.1 Koh Slaket Lifestyle Resort · 1.1.1 Food & Beverage',
          km: '១.១ រមណីយដ្ឋាន កោះស្លាកែត · ១.១.១ ភោជនីយដ្ឋាន និងហាងកាហ្វេ',
        },
        storyTitle: { en: 'Restaurant & Café Dining Sanctuary', km: 'ភោជនីយដ្ឋាន និងហាងកាហ្វេ' },
        title: { en: 'Restaurant & Café Dining Sanctuary', km: 'ភោជនីយដ្ឋាន និងហាងកាហ្វេ (Restaurant & Café)' },
        lead: {
          en: 'A rich culinary sanctuary offering diverse waterfront cafés, lotus-pond fine dining, floating river huts, 1980s fusion dining, and traditional Khmer snack courtyards.',
          km: 'ទីតាំងពិសាអាហារ ភេសជ្ជៈ និងសម្រាកលំហែកាយចម្រុះជម្រើស៖ ហាងកាហ្វេឌឺហ្សរ ភោជនីយដ្ឋានស្រះឈូក ភោជនីយដ្ឋានលើទឹក ទីលានបុកល័ក្ខ កំពីងពួយលើ និងកំពីងពួយក្រោម។',
        },
        story: [
          {
            en: 'Whether you prefer a casual bite, a shared family feast, or a refined meal for a special occasion, Koh Slakèt offers six distinctive dining venues suited to different tastes and gatherings — from specialty waterfront coffee to glass-walled lotus-pond fine dining and floating river huts.',
            km: 'ចាប់ពីអាហារសម្រន់ និងមុខម្ហូបសម្រាប់ជួបជុំគ្រួសារ រហូតដល់ការទទួលទានអាហារបែបប្រណីត កោះស្លាកែតផ្ដល់ជូនជម្រើសរសជាតិ និងបរិយាកាសសមស្របសម្រាប់ឱកាសផ្សេងៗ។ ភោជនីយដ្ឋាន និងកន្លែងទទួលទាននីមួយៗមានលក្ខណៈពិសេសរៀងៗខ្លួន ដែលអញ្ជើញលោកអ្នកឱ្យស្វែងរកបទពិសោធន៍ថ្មីៗរាល់ពេលមកទស្សនា។',
          },
          {
            en: 'Explore The Shore Café (23-page menu), The Lotus Pond Restaurant (47-page menu), LERTEK Fusion Restaurant, Tilean Bokleak, Komping Pouy Ler (42-page menu), and Komping Pouy Krom floating huts (42-page menu).',
            km: 'ស្វែងយល់ពី ហាងកាហ្វេឌឺហ្សរ The Shore Café (បញ្ជីមុខម្ហូប ២៣ ទំព័រ), ភោជនីយដ្ឋានស្រះឈូក The Lotus Pond (៤៧ ទំព័រ), ភោជនីយដ្ឋានលើទឹក LERTEK, ទីលានបុកល័ក្ខ (Tilean Bokleak), កំពីងពួយលើ (៤២ ទំព័រ) និងកំពីងពួយក្រោម (៤២ ទំព័រ)។',
          },
        ],
        image: kppGalleries['koh-slaket'][0],
        items: [
          {
            code: '01',
            id: 'the-shore-cafe',
            to: '/koh-slaket/fb/the-shore-cafe',
            image: kppGalleries['the-shore-cafe'][2],
            title: { en: 'The Shore Café', km: 'ហាងកាហ្វេឌឺហ្សរ (The Shore Café)' },
            description: {
              en: 'Specialty coffee lounge, peaceful reading nooks & waterfront seating with handcrafted brews, organic juices, and fresh daily pastries (23-page menu).',
              km: 'ហាងកាហ្វេមាត់ទឹក កន្លែងអានសៀវភៅ កាហ្វេឆុងដោយការយកចិត្តទុកដាក់ ភេសជ្ជៈសុខភាព និងនំស្រស់ជារៀងរាល់ថ្ងៃ (បញ្ជីមុខម្ហូប ២៣ ទំព័រ)។',
            },
          },
          {
            code: '02',
            id: 'lotuspond-restaurant',
            to: '/koh-slaket/fb/lotuspond-restaurant',
            image: kppGalleries['lotuspond-restaurant'][0],
            title: { en: 'The Lotus Pond Restaurant', km: 'ភោជនីយដ្ឋានស្រះឈូក (The Lotus Pond)' },
            description: {
              en: 'Exclusive glass-walled fine dining overlooking blooming natural lotus ponds, serving gourmet Asian and authentic Khmer cuisines (47-page menu).',
              km: 'ភោជនីយដ្ឋានប្រណីតកណ្តាលស្រះឈូក គយគន់ទេសភាពធម្មជាតិជុំវិញស្រះឈូក និងបម្រើម្ហូបខ្មែរ និងម្ហូបអាស៊ីដ៏មានឱជារស (បញ្ជីមុខម្ហូប ៤៧ ទំព័រ)។',
            },
          },
          {
            code: '03',
            id: 'lertek',
            to: '/koh-slaket/fb/lertek',
            image: kppGalleries['lertek'][0],
            title: { en: 'LERTEK Restaurant', km: 'ភោជនីយដ្ឋានលើទឹក (LERTEK)' },
            description: {
              en: '1980s nostalgia & fusion cuisine over water, featuring set-menu options tailored for couples, families, business gatherings, and private celebrations.',
              km: 'រំលឹកអនុស្សាវរីយ៍ទសវត្សរ៍ឆ្នាំ ១៩៨០ ជាមួយមុខម្ហូបរសជាតិដើម និងម៉ឺនុយជាឈុត សម្រាប់គូស្វាមីភរិយា គ្រួសារ ជំនួបធុរកិច្ច និងពិធីឯកជន។',
            },
          },
          {
            code: '04',
            id: 'bokleak',
            to: '/koh-slaket/fb/bokleak',
            image: kppGalleries['bokleak'][0],
            title: { en: 'Tilean Bokleak', km: 'ទីលានបុកល័ក្ខ (Tilean Bokleak)' },
            description: {
              en: 'Traditional Cambodian street snacks freshly prepared by Koh Slakèt chefs beneath shaded groves overlooking the serene lotus pond, plus heritage courtyard grounds.',
              km: 'អាហារសម្រន់បែបខ្មែរចម្អិនផ្ទាល់ក្តៅៗដោយចុងភៅចំណានរបស់កោះស្លាកែត ក្រោមដើមរំដេញ និងទេសភាពស្រះឈូក ព្រមទាំងទីលានវាលស្មៅសម្រាប់ល្បែងប្រជាប្រិយ។',
            },
          },
          {
            code: '05',
            id: 'kampingpouy-ler',
            to: '/koh-slaket/fb/kampingpouy-ler',
            image: kppGalleries['kampingpouy-ler'][0],
            title: { en: 'Komping Pouy Ler Restaurant', km: 'ភោជនីយដ្ឋានកំពីងពួយលើ (Komping Pouy Ler)' },
            description: {
              en: 'Charming waterside long wooden hut beside the lotus pond serving authentic Khmer country feasts with cool breezes and panoramic views (42-page menu).',
              km: 'ភោជនីយដ្ឋានបែបកញ្ចុះវែងតាមបណ្តោយស្រះឈូក បម្រើម្ហូបខ្មែររសជាតិដើម គយគន់ទេសភាពស្រះឈូក និងស្រូបខ្យល់បរិសុទ្ធ (បញ្ជីមុខម្ហូប ៤២ ទំព័រ)។',
            },
          },
          {
            code: '06',
            id: 'kampingpouy-krom',
            to: '/koh-slaket/fb/kampingpouy-krom',
            image: kppGalleries['kampingpouy-krom'][0],
            title: { en: 'Komping Pouy Krom Restaurant', km: 'ភោជនីយដ្ឋានកំពីងពួយក្រោម (Komping Pouy Krom)' },
            description: {
              en: 'Private floating huts on O’Lok Yeay Sat Pong stream surrounded by lush greenery — enjoy authentic Khmer dishes then unwind in traditional Khmer hammocks (42-page menu).',
              km: 'ភោជនីយដ្ឋានកញ្ចុះបណ្តែតទឹកឯកជនលើអូរលោកយាយសត្វពង ព័ទ្ធដោយធម្មជាតិបៃតង បម្រើម្ហូបខ្មែរឈ្ងុយឆ្ងាញ់ និងសម្រាកលើអង្រឹងខ្មែរ (បញ្ជីមុខម្ហូប ៤២ ទំព័រ)។',
            },
          },
        ],
      },
      'the-shore-cafe': {
        homePreview: false,
        parentKey: 'fb',
        eyebrow: { en: '1.1.1 Restaurant & Artisanal Café · 01 · The Shore Café', km: '១.១.១ ភោជនីយដ្ឋាន និងហាងកាហ្វេ · ០១ · ហាងកាហ្វេឌឺហ្សរ' },
        storyTitle: { en: 'The Shore Café (Waterfront Coffee Lounge)', km: 'The Shore Café ហាងកាហ្វេឌឺហ្សរ' },
        title: { en: 'The Shore Café — Waterfront Coffee Lounge', km: 'ហាងកាហ្វេឌឺហ្សរ — ហាងកាហ្វេមាត់ទឹក និងភេសជ្ជៈសុខភាព' },
        lead: {
          en: 'Experience the essence of coffee culture at The Shore Café, where every cup captures the heart of our passion for premium brews in a chic, inviting waterfront atmosphere.',
          km: 'រាល់ប្រភេទនៃភេសជ្ជៈទាំងអស់របស់ហាងកាហ្វេឌឺហ្សរ សុទ្ធតែបានឆុងជូនអតិថិជនដោយការយកចិត្តទុកដាក់បំផុត អមដោយទេសភាពហាងដែលរចនាឡើងក្នុងបែបបទទំនើប និងទាន់សម័យ។',
        },
        story: [
          {
            en: 'Experience the essence of coffee culture at The Shore Café, where every cup captures the heart of our passion for premium brews. Nestled within a chic and inviting waterfront atmosphere, the café is dedicated to delivering both classic and innovative beverage choices alongside a curated 23-page Food & Beverage Menu.',
            km: 'រាល់ប្រភេទនៃភេសជ្ជៈទាំងអស់របស់ហាងកាហ្វេឌឺហ្សរ គឺសុទ្ធតែបានឆុងជូនអតិថិជនដោយការយកចិត្តទុកដាក់បំផុត។ នៅហាងកាហ្វេឌឺហ្សរ លោកអ្នកអាចភ្លក់នូវកាហ្វេ និងភេសជ្ជៈដែលមានរសជាតិដិតជាប់ក្នុងអារម្មណ៍ អមដោយទេសភាពហាងដែលរចនាឡើងក្នុងបែបបទទំនើប និងទាន់សម័យ ព្រមទាំងបញ្ជីមុខម្ហូប និងភេសជ្ជៈ ២៣ ទំព័រ។',
          },
          {
            en: 'Pause for artisanal coffee, organic juices, fresh daily pastries, and inspiring conversation — ideal for catching up with friends, co-working with high-speed Wi-Fi, or hosting curated Coffee Break packages for meetings and workshops while children play nearby.',
            km: 'ទីនេះសមស្របសម្រាប់ការសន្ទនាជាមួយមិត្តភក្ដិ ការជួបមិត្តរួមការងារ ឬការឈប់សម្រាកក្នុងអំឡុងពេលដើរទស្សនា ខណៈកូនៗអាចរីករាយនឹងការលេងកម្សាន្តនៅក្បែរនោះ។ យើងខ្ញុំក៏មានបម្រើកញ្ចប់ Coffee Break និងអាហារសម្រន់សម្រាប់កិច្ចប្រជុំ សិក្ខាសាលា និងការជួបជុំផងដែរ។',
          },
        ],
        image: kppGalleries['the-shore-cafe'][2],
        gallery: kppGalleries['the-shore-cafe'],
        menus: [
          {
            key: 'shore-cafe-menu',
            title: { en: 'The Shore Café Food & Beverage Menu', km: 'បញ្ជីមុខម្ហូប និងភេសជ្ជៈ The Shore Café' },
            pages: kppMenus['the-shore-cafe'],
          },
        ],
        items: [
          {
            code: '01',
            id: 'food-menu',
            to: '/koh-slaket/fb/the-shore-cafe-food',
            image: kppGalleries['the-shore-cafe'][3],
            title: { en: 'Food — Organic Juices & Fresh Daily Pastries', km: 'អាហារ (Food) — នំស្រស់ជារៀងរាល់ថ្ងៃ និងអាហារសម្រន់' },
            description: {
              en: 'Fresh daily pastries, light café bites, and curated Coffee Break catering packages prepared for casual visits, meetings, and workshops.',
              km: 'នំស្រស់ជារៀងរាល់ថ្ងៃ អាហារសម្រន់ និងកញ្ចប់ Coffee Break សម្រាប់ការសម្រាកលំហែ កិច្ចប្រជុំ និងសិក្ខាសាលា។',
            },
          },
          {
            code: '02',
            id: 'drinks-menu',
            to: '/koh-slaket/fb/the-shore-cafe-drinks',
            image: kppGalleries['the-shore-cafe'][4],
            title: { en: 'Drinks — Specialty Handcrafted Coffee & Teas', km: 'ភេសជ្ជៈ (Drinks) — កាហ្វេឆុងពិសេស និងភេសជ្ជៈសុខភាព' },
            description: {
              en: 'Specialty handcrafted coffee brewed on international-standard machines with select beans, alongside classic teas, organic juices, and innovative seasonal drinks.',
              km: 'កាហ្វេឆុងដោយម៉ាស៊ីនស្តង់ដារអន្តរជាតិ និងគ្រាប់កាហ្វេជ្រើសរើសពិសេស រួមជាមួយតែ ភេសជ្ជៈសុខភាព និងទឹកផ្លែឈើស្រស់។',
            },
          },
          {
            code: '03',
            image: kppGalleries['the-shore-cafe'][5],
            title: { en: 'Indoor Air-Conditioned & Outdoor Shore Seating', km: 'កន្លែងអង្គុយមាត់ទឹក និងបន្ទប់ម៉ាស៊ីនត្រជាក់' },
            description: {
              en: 'Choose between refreshing natural waterfront shore seating and cool, modern air-conditioned indoor lounges.',
              km: 'កន្លែងអង្គុយមាត់ទឹកស្រូបខ្យល់អាកាសធម្មជាតិ និងបន្ទប់ត្រជាក់ម៉ាស៊ីនត្រជាក់ដែលរចនាឡើងទាន់សម័យ។',
            },
          },
          {
            code: '04',
            image: kppGalleries['the-shore-cafe'][6],
            title: { en: 'High-Speed Wi-Fi & Co-working Friendly Nooks', km: 'Wi-Fi ល្បឿនលឿន និងជ្រុងអានសៀវភៅស្ងប់ស្ងាត់' },
            description: {
              en: 'Peaceful reading nooks, power outlets, and high-speed Wi-Fi tailored for relaxed work, study, and meaningful conversation.',
              km: 'Wi-Fi ល្បឿនលឿន កន្លែងសាកថ្ម និងជ្រុងអានសៀវភៅស្ងប់ស្ងាត់ ស័ក្តិសមសម្រាប់ការងារ និងការសន្ទនា។',
            },
          },
        ],
      },
      'the-shore-cafe-food': {
        homePreview: false,
        parentKey: 'the-shore-cafe',
        imageOnly: true,
        autoExpandMenu: true,
        eyebrow: { en: 'The Shore Café · Food Menu', km: 'ហាងកាហ្វេឌឺហ្សរ · ម៉ឺនុយអាហារ' },
        storyTitle: { en: 'The Shore Café — Food', km: 'ម៉ឺនុយអាហារ (Food) — ហាងកាហ្វេឌឺហ្សរ' },
        title: { en: 'The Shore Café — Food', km: 'អាហារ (Food) — ហាងកាហ្វេឌឺហ្សរ' },
        lead: { en: '', km: '' },
        story: [],
        image: kppGalleries['the-shore-cafe'][3],
        menus: [
          {
            key: 'shore-cafe-food',
            title: { en: 'The Shore Café Food Menu', km: 'បញ្ជីមុខម្ហូប (Food) — ហាងកាហ្វេឌឺហ្សរ' },
            pages: kppMenus['the-shore-cafe'],
          },
        ],
        gallery: [],
        items: [],
      },
      'the-shore-cafe-drinks': {
        homePreview: false,
        parentKey: 'the-shore-cafe',
        imageOnly: true,
        eyebrow: { en: 'The Shore Café · Drinks', km: 'ហាងកាហ្វេឌឺហ្សរ · ភេសជ្ជៈ' },
        storyTitle: { en: 'The Shore Café — Drinks', km: 'ភេសជ្ជៈ (Drinks) — ហាងកាហ្វេឌឺហ្សរ' },
        title: { en: 'The Shore Café — Drinks', km: 'ភេសជ្ជៈ (Drinks) — ហាងកាហ្វេឌឺហ្សរ' },
        lead: { en: '', km: '' },
        story: [],
        image: kppGalleries['the-shore-cafe'][4],
        menus: [],
        gallery: [
          kppGalleries['the-shore-cafe'][4],
          kppGalleries['the-shore-cafe'][2],
          kppGalleries['the-shore-cafe'][5],
          kppGalleries['the-shore-cafe'][6],
        ],
        items: [],
      },
      'lotuspond-restaurant': {
        homePreview: false,
        parentKey: 'fb',
        eyebrow: { en: '1.1.1 Restaurant & Fine Dining · 02 · The Lotus Pond', km: '១.១.១ ភោជនីយដ្ឋានប្រណីត · ០២ · ភោជនីយដ្ឋានស្រះឈូក' },
        storyTitle: { en: 'The Lotus Pond Restaurant', km: 'ភោជនីយដ្ឋានស្រះឈូក (The Lotus Pond)' },
        title: { en: 'The Lotus Pond Restaurant — Refined Khmer Flavors', km: 'ភោជនីយដ្ឋានស្រះឈូក — ម្ហូបខ្មែរប្រពៃណី និងអាស៊ីប្រណីត' },
        lead: {
          en: 'An exclusive dining enclave surrounded by stunning glass walls showcasing a serene lotus pond, serving gourmet Asian and authentic Khmer cuisines across a 47-page menu.',
          km: 'ភោជនីយដ្ឋានប្រណីតកណ្តាលស្រះឈូក គយគន់ទេសភាពធម្មជាតិជុំវិញស្រះឈូក និងរីករាយជាមួយម្ហូបខ្មែរ និងម្ហូបអាស៊ីដ៏មានឱជារស (បញ្ជីមុខម្ហូប ៤៧ ទំព័រ)។',
        },
        story: [
          {
            en: 'The Lotus Pond Restaurant is an exclusive dining enclave surrounded by stunning glass walls showcasing a serene blooming lotus pond. Offering a tranquil setting and a rich 47-page selection of gourmet Asian and authentic Khmer cuisines, it makes every gathering uniquely memorable.',
            km: 'ភោជនីយដ្ឋានស្រះឈូក ជាភោជនីយដ្ឋានប្រណីត ដែលត្រូវបានរចនា និងរៀបចំឡើងដោយយកចិត្តទុកដាក់ខ្ពស់លើការផ្តល់ជូនអតិថិជននូវបទពិសោធន៍ដែលមិនអាចបំភ្លេចបានក្នុងពេលទទួលទានអាហារ។ ស្របពេលលោកអ្នកកំពុងទទួលទានអាហារ លោកអ្នកក៏អាចគយគន់មើលនូវទេសភាពធម្មជាតិជុំវិញស្រះឈូក និងរីករាយជាមួយម្ហូបខ្មែរ និងម្ហូបអាស៊ីដ៏មានឱជារស (បញ្ជីមុខម្ហូប ៤៧ ទំព័រ)។',
          },
          {
            en: 'Mark a special occasion with thoughtfully presented dishes, five-star hygiene, farm-to-table fresh ingredients, organic and vegetarian options, and attentive service for family tables, romantic dinners, and private banquets.',
            km: 'ទទួលបទពិសោធន៍អាហារបែបប្រណីត ជាមួយមុខម្ហូបដែលសម្រិតសម្រាំង និងរៀបចំយ៉ាងផ្ចិតផ្ចង់។ បរិយាកាសស្ងប់ស្ងាត់ រួមជាមួយសេវាកម្មប្រកបដោយការយកចិត្តទុកដាក់ ស័ក្តិសមសម្រាប់អាហារថ្ងៃត្រង់ អាហារពេលល្ងាចរ៉ូមែនទិក តុគ្រួសារ និងពិធីជប់លៀងឯកជន។',
          },
        ],
        image: kppGalleries['lotuspond-restaurant'][0],
        gallery: kppGalleries['lotuspond-restaurant'],
        menus: [
          {
            key: 'lotuspond-menu',
            title: { en: 'The Lotus Pond Restaurant Food & Beverage Menu', km: 'បញ្ជីមុខម្ហូប និងភេសជ្ជៈ ភោជនីយដ្ឋានស្រះឈូក' },
            pages: kppMenus['lotuspond-restaurant'],
          },
        ],
        items: [
          {
            code: '01',
            image: kppGalleries['lotuspond-restaurant'][1],
            title: { en: 'Traditional Khmer Specialties & Organic Menus', km: 'ម្ហូបខ្មែរបុរាណ ម្ហូបសុខភាពសរីរាង្គ និងអាហារបួស' },
            description: {
              en: 'Gourmet Asian and traditional Khmer specialties alongside organic and vegetarian selections across our 47-page menu.',
              km: 'ម្ហូបខ្មែរបុរាណ ម្ហូបអាស៊ីប្រណីត ម្ហូបសុខភាពសរីរាង្គ និងអាហារបួសចម្រុះជម្រើសក្នុងបញ្ជីមុខម្ហូប ៤៧ ទំព័រ។',
            },
          },
          {
            code: '02',
            image: kppGalleries['lotuspond-restaurant'][2],
            title: { en: '360° Panoramic Lotus Pond Views', km: 'ទេសភាពស្រះឈូកធម្មជាតិ ៣៦០ ដឺក្រេ' },
            description: {
              en: 'Stunning glass-walled and open-pavilion dining overlooking blooming natural lotus ponds and fresh waterside breezes.',
              km: 'ទេសភាពស្រះឈូកធម្មជាតិ ៣៦០ ដឺក្រេ និងខ្យល់អាកាសបរិសុទ្ធជុំវិញបរិវេណភោជនីយដ្ឋាន។',
            },
          },
          {
            code: '03',
            image: kppGalleries['lotuspond-restaurant'][3],
            title: { en: 'Family Tables, Romantic Dinners & Private Banquets', km: 'តុអាហារគ្រួសារ រ៉ូមែនទិក និងពិធីជប់លៀងឯកជន' },
            description: {
              en: 'Thoughtfully arranged dining settings for intimate romantic evenings, family celebrations, and formal private banquets.',
              km: 'តុអាហារគ្រួសារ អាហារពេលល្ងាចរ៉ូមែនទិក និងពិធីជប់លៀងឯកជនប្រកបដោយភាពកក់ក្តៅ។',
            },
          },
          {
            code: '04',
            image: kppGalleries['lotuspond-restaurant'][4],
            title: { en: 'Five-Star Hygiene & Farm-to-Table Fresh Ingredients', km: 'ស្តង់ដារអនាម័យខ្ពស់ និងគ្រឿងផ្សំស្រស់ៗ' },
            description: {
              en: 'Warm hospitality paired with five-star kitchen hygiene standards and farm-to-table fresh local produce.',
              km: 'សេវាកម្មរាក់ទាក់ ស្តង់ដារអនាម័យខ្ពស់ និងគ្រឿងផ្សំស្រស់ៗជ្រើសរើសយ៉ាងផ្ចិតផ្ចង់។',
            },
          },
        ],
      },
      lertek: {
        homePreview: false,
        parentKey: 'fb',
        eyebrow: { en: '1.1.1 Fusion Cuisine · 03 · LERTEK Restaurant', km: '១.១.១ ភោជនីយដ្ឋានលើទឹក · ០៣ · លឺទឹក (LERTEK)' },
        storyTitle: { en: 'LERTEK Restaurant', km: 'ភោជនីយដ្ឋាន លឺទឹក (LERTEK)' },
        title: { en: 'LERTEK Fusion & Set Menus Over Water', km: 'ភោជនីយដ្ឋានលើទឹក (ទសវត្សរ៍ ១៩៨០) — រសជាតិ និងភាពកក់ក្តៅ' },
        lead: {
          en: 'Where refined flavor, warmth, and fellowship meet in harmony — a welcoming waterside dining sanctuary featuring 1980s nostalgia fusion cuisine and curated set menus.',
          km: 'ទីកន្លែងដែលរសជាតិអាហារ ភាពកក់ក្តៅ និងមិត្តភាពជួបគ្នាក្នុងភាពសុខដុមរមនា — រំលឹកអនុស្សាវរីយ៍ទសវត្សរ៍ឆ្នាំ ១៩៨០ សម្រាប់គ្រួសារ ភ្ញៀវកិត្តិយស និងជំនួបធុរកិច្ច។',
        },
        story: [
          {
            en: 'Where refined flavor, warmth, and fellowship meet in harmony — LERTEK is a welcoming waterside dining sanctuary at Koh Slakèt that brings together nostalgic 1980s culinary influences and refined presentation.',
            km: 'ភោជនីយដ្ឋានលើទឹក (LERTEK) ជាទីកន្លែងដែលរសជាតិអាហារ ភាពកក់ក្តៅ និងមិត្តភាពជួបគ្នាក្នុងភាពសុខដុមរមនា ដោយរំលឹកអនុស្សាវរីយ៍នៃទសវត្សរ៍ឆ្នាំ ១៩៨០ តាមរយៈមុខម្ហូបដែលផ្សារភ្ជាប់រសជាតិដើមជាមួយបែបបទចម្អិន និងការរៀបចំអាហារនាសម័យនោះ។',
          },
          {
            en: 'Curated set-menu options make LERTEK ideal for couples, family dining, business luncheons, networking gatherings, and private celebratory banquets over calm water.',
            km: 'ជម្រើសម៉ឺនុយជាឈុតផ្ដល់ភាពងាយស្រួលសម្រាប់ការទទួលទានជាគូ អាហារជុំគ្រួសារ ជំនួបធុរកិច្ច និងពិធីជប់លៀងឯកជននានា ក្នុងបរិយាកាសដែលនាំឱ្យនឹករលឹកដល់ថ្ងៃវេលាកន្លងមក។',
          },
        ],
        image: kppGalleries['lertek'][0],
        gallery: kppGalleries['lertek'],
        menus: [
          {
            key: 'lertek-menu',
            title: { en: 'LERTEK Overwater Restaurant Menu', km: 'មុខម្ហូបពិសេសភោជនីយដ្ឋានលើទឹក LERTEK' },
            pages: kppMenus['lertek'],
          },
        ],
        items: [
          {
            code: '01',
            image: kppGalleries['lertek'][4],
            title: { en: 'Waterside Dining Sanctuary', km: 'ភោជនីយដ្ឋានលើផ្ទៃទឹកដ៏ស្រស់ស្អាត' },
            description: {
              en: 'Elevated over-water dining combining serene lake breezes with warm, nostalgic 1980s ambience.',
              km: 'បរិយាកាសអាហារលើផ្ទៃទឹកដ៏ស្ងប់ស្ងាត់ និងកក់ក្តៅ ដែលនាំឱ្យនឹករលឹកដល់អនុស្សាវរីយ៍ទសវត្សរ៍ ១៩៨០។',
            },
          },
          {
            code: '02',
            image: kppGalleries['lertek'][5],
            title: { en: '1980s Fusion Cuisine & Set Menus', km: 'មុខម្ហូបពិសេសលើទឹក និងម៉ឺនុយជាឈុត' },
            description: {
              en: 'Thoughtfully composed dishes blending nostalgic culinary influences with convenient set-menu options.',
              km: 'មុខម្ហូបពិសេសលើទឹក និងជម្រើសម៉ឺនុយជាឈុតដែលរៀបចំយ៉ាងផ្ចិតផ្ចង់ និងងាយស្រួល។',
            },
          },
          {
            code: '03',
            image: kppGalleries['lertek'][6],
            title: { en: 'Family Dining & Business Luncheons', km: 'អាហារជុំគ្រួសារ និងជំនួបធុរកិច្ច' },
            description: {
              en: 'Welcoming dining setting tailored for families, visiting guests, and professional business networking.',
              km: 'ស័ក្តិសមសម្រាប់ការទទួលទានជាគូ អាហារជុំគ្រួសារ និងការជួបជុំបណ្តាញទំនាក់ទំនងធុរកិច្ច។',
            },
          },
          {
            code: '04',
            image: kppGalleries['lertek'][7],
            title: { en: 'Private Celebratory Banquets', km: 'ពិធីជប់លៀង និងកម្មវិធីឯកជន' },
            description: {
              en: 'Dedicated hospitality support for milestone celebrations, private dinners, and curated group gatherings.',
              km: 'សេវាកម្មរៀបចំតុ និងពិធីជប់លៀងពិសេសប្រកបដោយភាពកក់ក្តៅ និងសុខដុមរមនា។',
            },
          },
        ],
      },
      'kampingpouy-ler': {
        homePreview: false,
        parentKey: 'fb',
        eyebrow: { en: '1.1.1 Upper Lakeside Restaurant · 05 · Komping Pouy Ler', km: '១.១.១ ភោជនីយដ្ឋានលើមាត់ទឹក · ០៥ · ភោជនីយដ្ឋានកំពីងពួយលើ' },
        storyTitle: { en: 'Komping Pouy Ler Restaurant', km: 'ភោជនីយដ្ឋានកំពីងពួយលើ (Komping Pouy Ler)' },
        title: { en: 'Komping Pouy Ler — Upper Lakeside Long Hut Dining', km: 'ភោជនីយដ្ឋានកំពីងពួយលើ — កញ្ចុះវែងតាមបណ្តោយស្រះឈូក' },
        lead: {
          en: 'Immerse yourself in authentic Khmer cuisine at our charming long wooden hut beside a tranquil lotus pond — crisp fresh air, panoramic water views, and a 42-page menu.',
          km: 'ភោជនីយដ្ឋានបែបកញ្ចុះវែងតាមបណ្តោយស្រះឈូក សម្រាប់ការទទួលទានអាហារបែបខ្មែរ គយគន់ទេសភាពស្រះឈូក និងស្រូបខ្យល់បរិសុទ្ធ (បញ្ជីមុខម្ហូប ៤២ ទំព័រ)។',
        },
        story: [
          {
            en: 'Immerse yourself in authentic Khmer cuisine at our charming long wooden hut beside a tranquil lotus pond. Escape the city, breathe in crisp fresh air, and savor fresh country feasts in an elevated terrace setting cherished by locals.',
            km: 'ភោជនីយដ្ឋានកំពីងពួយលើ ជាភោជនីយដ្ឋានបែបកញ្ចុះវែង ដែលមានទីតាំងតាមបណ្តោយស្រះឈូក ជាទីតាំងសម្រាប់ការទទួលទានអាហារបែបខ្មែរ គយគន់មើលទេសភាពស្រះឈូក និងស្រូបយកនូវខ្យល់បរិសុទ្ធបែបធម្មជាតិ។',
          },
          {
            en: 'Featuring a rich 42-page Komping Pouy menu alongside LERTEK overwater specialties, this upper pavilion is ideal for family gatherings, corporate retreats, and groups seeking panoramic water views and authentic flavors.',
            km: 'រានហាលលើទឹកខ្ពស់គយគន់ទេសភាពធំទូលាយ បម្រើម្ហូបស្រុកស្រែរសជាតិដើមជាមួយបញ្ជីមុខម្ហូប ៤២ ទំព័រ ស័ក្តិសមបំផុតសម្រាប់ការជួបជុំគ្រួសារ មិត្តភក្តិ និងក្រុមការងារ។',
          },
        ],
        image: kppGalleries['kampingpouy-ler'][0],
        gallery: kppGalleries['kampingpouy-ler'],
        menus: [
          {
            key: 'kampingpouy-ler-menu',
            title: { en: 'Komping Pouy Ler Food & Beverage Menu', km: 'បញ្ជីមុខម្ហូប និងភេសជ្ជៈ កំពីងពួយលើ' },
            pages: kppMenus['kampingpouy'],
          },
          {
            key: 'lertek-overwater-menu',
            title: { en: 'LERTEK Overwater Menu', km: 'មុខម្ហូបពិសេសលើទឹក LERTEK' },
            pages: kppMenus['lertek'],
          },
        ],
        items: [
          {
            code: '01',
            image: kppGalleries['kampingpouy-ler'][1],
            title: { en: 'Authentic Khmer Cuisine on Waterside Long Hut', km: 'ការទទួលទានអាហារបែបខ្មែរលើកញ្ចុះក្បែរមាត់ទឹក' },
            description: {
              en: 'Fresh country feasts and authentic Cambodian dishes across our 42-page Komping Pouy menu.',
              km: 'ម្ហូបស្រុកស្រែរសជាតិដើម និងម្ហូបខ្មែរចម្រុះក្នុងបញ្ជីមុខម្ហូប ៤២ ទំព័រ។',
            },
          },
          {
            code: '02',
            image: kppGalleries['kampingpouy-ler'][2],
            title: { en: 'Breathtaking Natural Scenery with Ponds & Greenery', km: 'ទេសភាពស្រស់ស្អាតបែបធម្មជាតិ អមដោយស្រះទឹក' },
            description: {
              en: 'Elevated long wooden hut overlooking blooming lotus ponds and lush tropical greenery.',
              km: 'ទេសភាពស្រស់ស្អាតបែបធម្មជាតិ អមដោយស្រះទឹក និងរុក្ខជាតិបៃតងធំទូលាយ។',
            },
          },
          {
            code: '03',
            image: kppGalleries['kampingpouy-ler'][3],
            title: { en: 'Ideal for Family Gatherings, Retreats & Groups', km: 'ស័ក្តិសមសម្រាប់គ្រួសារ មិត្តភក្តិ និងក្រុមការងារ' },
            description: {
              en: 'Spacious group dining tables and pre-ordered specialty menus for warm family meals and team retreats.',
              km: 'តុអាហារទេសភាពល្អ និងមុខម្ហូបពិសេសសម្រាប់ការជួបជុំគ្រួសារ មិត្តភក្តិ និងក្រុមការងារ។',
            },
          },
          {
            code: '04',
            image: kppGalleries['kampingpouy-ler'][4],
            title: { en: 'Fresh Air & Cool Breezes by the Pond', km: 'ខ្យល់អាកាសបរិសុទ្ធ និងជំនោរត្រជាក់ពីស្រះឈូក' },
            description: {
              en: 'Escape city noise and unwind in refreshing natural cross-breezes drifting across the lotus waters.',
              km: 'គេចចេញពីភាពអ៊ូអរក្នុងទីក្រុង មកស្រូបយកខ្យល់អាកាសបរិសុទ្ធ និងជំនោរត្រជាក់ពីស្រះឈូក។',
            },
          },
        ],
      },
      'kampingpouy-krom': {
        homePreview: false,
        parentKey: 'fb',
        eyebrow: { en: '1.1.1 Lower Riverside Restaurant · 06 · Komping Pouy Krom', km: '១.១.១ ភោជនីយដ្ឋានមាត់ទឹកក្រោម · ០៦ · ភោជនីយដ្ឋានកំពីងពួយក្រោម' },
        storyTitle: { en: 'Komping Pouy Krom Restaurant', km: 'ភោជនីយដ្ឋានកំពីងពួយក្រោម (Komping Pouy Krom)' },
        title: { en: 'Komping Pouy Krom — Floating Huts on the Stream', km: 'ភោជនីយដ្ឋានកំពីងពួយក្រោម — កញ្ចុះបណ្តែតទឹកលើអូរលោកយាយសត្វពង' },
        lead: {
          en: 'Escape to a serene oasis where nature meets Khmer culinary traditions at our private floating huts — settle in for an unhurried meal, then unwind in a traditional Khmer hammock.',
          km: 'ភោជនីយដ្ឋានបណ្តែតទឹកលើអូរលោកយាយសត្វពង ព័ទ្ធជុំវិញដោយទេសភាពបៃតង ជាមួយកញ្ចុះឯកជន ម្ហូបខ្មែរឈ្ងុយឆ្ងាញ់ និងអង្រឹងខ្មែរសម្រាប់សម្រាកលំហែ។',
        },
        story: [
          {
            en: 'Escape to a serene oasis where nature meets Khmer culinary traditions at our floating huts. Nestled on a picturesque stream surrounded by lush greenery, these private wooden river huts offer an unforgettable dine-on-the-water experience with a 42-page menu.',
            km: 'ភោជនីយដ្ឋានកំពីងពួយក្រោម ជាភោជនីយដ្ឋានបណ្តែតទឹក ដែលប្រកបដោយបរិយាកាសបែបធម្មជាតិស្រស់ស្រាយ។ លោកអ្នកអាចកក់ទុកនូវកញ្ចុះជាលក្ខណៈឯកជនសម្រាប់ការជួបជុំជាមួយក្រុមគ្រួសារ ឬមិត្តភក្តិ ឋិតនៅលើអូរលោកយាយសត្វពង ដោយព័ទ្ធជុំវិញដោយទេសភាពបៃតង។',
          },
          {
            en: 'After enjoying authentic Khmer dishes crafted by Koh Slakèt’s master chefs, unwind in a traditional Khmer hammock, take in the crisp river breeze, and share unhurried conversation with couples, families, and friends.',
            km: 'បន្ទាប់ពីទទួលទានអាហារខ្មែរឈ្ងុយឆ្ងាញ់ចម្អិនដោយចុងភៅចំណានរបស់កោះស្លាកែត លោកអ្នកអាចសម្រាកលើអង្រឹងខ្មែរ គយគន់ទេសភាពជុំវិញ និងបន្តពេលវេលាដ៏កក់ក្ដៅជាមួយគូស្វាមីភរិយា ក្រុមគ្រួសារ ឬមិត្តភក្ដិ។',
          },
        ],
        image: kppGalleries['kampingpouy-krom'][0],
        gallery: kppGalleries['kampingpouy-krom'],
        menus: [
          {
            key: 'kampingpouy-krom-menu',
            title: { en: 'Komping Pouy Krom Food & Beverage Menu', km: 'បញ្ជីមុខម្ហូប និងភេសជ្ជៈ កំពីងពួយក្រោម' },
            pages: kppMenus['kampingpouy'],
          },
        ],
        items: [
          {
            code: '01',
            image: kppGalleries['kampingpouy-krom'][1],
            title: { en: 'Unique Dine-on-the-Water Floating Huts Experience', km: 'បទពិសោធន៍ទទួលទានអាហារលើកញ្ចុះបណ្តែតទឹក' },
            description: {
              en: 'Private wooden floating huts right over the natural stream with traditional Khmer hammocks for relaxing after your meal.',
              km: 'កញ្ចុះឈើបណ្តែតទឹកឯកជនលើផ្ទៃទឹកធម្មជាតិ និងមានអង្រឹងខ្មែរសម្រាប់សម្រាកលំហែក្រោយអាហារ។',
            },
          },
          {
            code: '02',
            image: kppGalleries['kampingpouy-krom'][2],
            title: { en: 'Authentic Khmer Dishes by Master Chefs', km: 'ម្ហូបខ្មែរឈ្ងុយឆ្ងាញ់ចម្អិនដោយចុងភៅចំណាន' },
            description: {
              en: 'Generous shared Cambodian meals prepared fresh by Koh Slakèt chefs across our 42-page Food & Beverage Menu.',
              km: 'ម្ហូបខ្មែររសជាតិដើមសម្រាប់ទទួលទានរួមគ្នា ចម្អិនដោយចុងភៅចំណានរបស់កោះស្លាកែត (ម៉ឺនុយ ៤២ ទំព័រ)។',
            },
          },
          {
            code: '03',
            image: kppGalleries['kampingpouy-krom'][3],
            title: { en: 'Crisp Pure Air & Serene River Breeze', km: 'ស្រូបយកខ្យល់អាកាសបរិសុទ្ធអូរលោកយាយសត្វពង' },
            description: {
              en: 'Cool waterside breezes drifting across O’Lok Yeay Sat Pong stream surrounded by vibrant greenery.',
              km: 'ខ្យល់អាកាសបរិសុទ្ធ និងបរិយាកាសត្រជាក់ស្រួលតាមបណ្តោយអូរលោកយាយសត្វពង។',
            },
          },
          {
            code: '04',
            image: kppGalleries['kampingpouy-krom'][4],
            title: { en: 'Private Huts for Family & Friends Gatherings', km: 'កញ្ចុះឯកជនសម្រាប់ការជួបជុំគ្រួសារ និងមិត្តភក្តិ' },
            description: {
              en: 'Intimate private waterfront pavilions ideal for unhurried weekend lunches and meaningful conversation.',
              km: 'កញ្ចុះឯកជនស្ងប់ស្ងាត់ និងស្និទ្ធស្នាល ស័ក្តិសមសម្រាប់ការជួបជុំគ្រួសារ គូស្នេហ៍ ឬមិត្តភក្តិ។',
            },
          },
        ],
      },
      bokleak: {
        homePreview: false,
        parentKey: 'fb',
        eyebrow: { en: '1.1.1 Heritage Courtyard & Food Court · 04 · Tilean Bokleak', km: '១.១.១ ទីលានកម្សាន្ត និងអាហារដ្ឋានខ្មែរ · ០៤ · ទីលានបុកល័ក្ខ' },
        storyTitle: { en: 'Tilean Bokleak', km: 'ទីលានបុកល័ក្ខ (Tilean Bokleak)' },
        title: { en: 'Tilean Bokleak — Traditional Khmer Snacks & Heritage Grounds', km: 'ទីលានបុកល័ក្ខ — អាហារសម្រន់បែបខ្មែរ និងទីលានវប្បធម៌' },
        lead: {
          en: 'Your destination for traditional Cambodian snacks freshly prepared right before your eyes beneath scenic shaded groves overlooking the serene lotus pond, plus open-air heritage grounds.',
          km: 'ទីលានបុកល័ក្ខ បម្រើអាហារសម្រន់បែបខ្មែរចម្អិនដោយផ្ទាល់ដោយចុងភៅចំណានរបស់កោះស្លាកែត ក្រោមដើមរំដេញ និងទេសភាពស្រះឈូកដ៏ស្រស់ស្អាត។',
        },
        story: [
          {
            en: 'Tilean Bokleak is your destination for traditional Cambodian street snacks and casual Khmer bites, freshly prepared right before your eyes by Koh Slakèt’s skilled chefs. Experience the rich flavors of our heritage beneath scenic shaded romdenh groves overlooking the serene lotus pond.',
            km: 'ទីលានបុកល័ក្ខ មានបម្រើជូននូវអាហារសម្រន់បែបខ្មែរ ដែលចម្អិនដោយផ្ទាល់ដោយចុងភៅចំណានរបស់កោះស្លាកែតស្ទូឌីយោ។ ស្របពេលទទួលទានអាហារសម្រន់ លោកអ្នកក៏អាចគយគន់នូវទេសភាពក្រោមដើមរំដេញ និងទេសភាពនៃស្រះឈូកដ៏ស្រស់ស្អាត។',
          },
          {
            en: 'In a sociable, welcoming open-air setting, families and groups can each choose their favorite dishes while enjoying expansive green lawns and heritage courtyard grounds suited for traditional Khmer folk games, team building, and outdoor gatherings.',
            km: 'ជម្រើសដ៏សម្បូរបែបអនុញ្ញាតឱ្យភ្ញៀវម្នាក់ៗជ្រើសរើសតាមចំណង់ចំណូលចិត្តក្នុងបរិយាកាសសាមញ្ញ និងរួសរាយរាក់ទាក់ រួមជាមួយទីលានវាលស្មៅធំទូលាយសម្រាប់ល្បែងប្រជាប្រិយខ្មែរ Team Building និងពិធីជប់លៀងក្រៅផ្ទះ។',
          },
        ],
        image: kppGalleries['bokleak'][0],
        gallery: kppGalleries['bokleak'],
        items: [
          {
            code: '01',
            image: kppGalleries['bokleak'][1],
            title: { en: 'Freshly Prepared Traditional Khmer Street Snacks', km: 'អាហារសម្រន់បែបខ្មែរចម្អិនផ្ទាល់ក្តៅៗ' },
            description: {
              en: 'Traditional Cambodian snacks and casual Khmer dishes freshly cooked to order by Koh Slakèt chefs.',
              km: 'អាហារសម្រន់ និងអាហាររហ័សបែបខ្មែរចម្អិនផ្ទាល់ក្តៅៗដោយចុងភៅជំនាញរបស់កោះស្លាកែត។',
            },
          },
          {
            code: '02',
            image: kppGalleries['bokleak'][2],
            title: { en: 'Scenic Shaded Grove & Lotus Pond Views', km: 'គយគន់ទេសភាពក្រោមដើមរំដេញ និងស្រះឈូក' },
            description: {
              en: 'Relax beneath shaded romdenh trees while taking in tranquil views across the blooming lotus pond.',
              km: 'គយគន់ទេសភាពក្រោមដើមរំដេញ និងស្រះឈូកស្រស់បំព្រងក្នុងបរិយាកាសធម្មជាតិ។',
            },
          },
          {
            code: '03',
            image: kppGalleries['bokleak'][3],
            title: { en: 'Tranquil Open-Air Atmosphere & Heritage Grounds', km: 'បរិយាកាសធម្មជាតិ និងទីលានល្បែងប្រជាប្រិយ' },
            description: {
              en: 'Expansive lawn and courtyard ideal for family relaxation, traditional Khmer folk games, team building, and outdoor BBQs.',
              km: 'ទីលានវាលស្មៅធំទូលាយសម្រាប់ការលំហែជាមួយគ្រួសារ ល្បែងប្រជាប្រិយខ្មែរ Team Building និងពិធីជប់លៀងក្រៅផ្ទះ។',
            },
          },
          {
            code: '04',
            image: kppGalleries['bokleak'][4],
            title: { en: 'Exceptional Value & Warm Khmer Hospitality', km: 'តម្លៃសមរម្យ និងសេវាកម្មរាក់ទាក់រហ័សរហួន' },
            description: {
              en: 'Casual, friendly service at approachable prices — a pleasant stop between recreational and cultural activities.',
              km: 'តម្លៃសមរម្យ និងសេវាកម្មរាក់ទាក់រហ័សរហួន ស័ក្តិសមសម្រាប់ការជួបជុំ ឬឈប់សម្រាកចន្លោះសកម្មភាពកម្សាន្ត។',
            },
          },
        ],
      },
      retails: {
        homePreview: false,
        eyebrow: { en: '1.2 · Retails', km: '១.២ · ការលក់រាយ និងវត្ថុអនុស្សាវរីយ៍' },
        storyTitle: { en: 'C&C Mart & Romduol Mlis Ruot', km: 'ម៉ាត C&C និង រំដួលម្លិះរួត' },
        title: { en: 'Authentic Culture Connected With Exquisite Craft & Campus Convenience', km: 'ស្នាដៃប្រណិត រក្សាព្រលឹងវប្បធម៌ខ្មែរ និងម៉ាត C&C' },
        lead: {
          en: 'From tempting snacks, cold beverages and travel essentials at C&C Mart to 100% handcrafted authentic Khmer artisan creations at Romduol Mlis Ruot.',
          km: 'ចាប់ពីអាហារសម្រន់ ភេសជ្ជៈស្រស់ស្រាយ និងសម្ភារៈចាំបាច់ប្រចាំថ្ងៃនៅម៉ាត C&C រហូតដល់វត្ថុអនុស្សាវរីយ៍ធ្វើដោយដៃកូនខ្មែរពិតប្រាកដ ១០០% នៅរំដួលម្លិះរួត។',
        },
        story: [
          {
            en: 'Indulge in a delightful break at C&C Mart, where you will find tempting snacks, refreshing cold beverages, exclusive KouPrenGPret souvenirs, and everyday essentials — perfectly situated for a leisurely stop to rejuvenate after a sunny day’s exploration.',
            km: 'រីករាយជាមួយការសម្រាកដ៏រីករាយនៅ ម៉ាត C&C ដែលផ្តល់ជូននូវអាហារសម្រន់ឆ្ងាញ់ៗ ភេសជ្ជៈត្រជាក់ស្រស់ស្រាយ ទំនិញអនុស្សាវរីយ៍គូព្រេងព្រឹទ្ធ និងសម្ភារៈចាំបាច់ប្រចាំថ្ងៃ ជាមួយសេវាកម្មរហ័សបើកបម្រើជារៀងរាល់ថ្ងៃ។',
          },
          {
            en: 'Romduol Mlis Ruot is where the soul of Khmer heritage meets the art of exquisite craftsmanship. Each handcrafted piece created by Cambodian artisans embodies cultural identity, timeless elegance, and ancestral artistry — transforming heritage into treasures to cherish for generations.',
            km: 'រំដួលម្លិះរួត ជាហាងលក់វត្ថុអនុស្សាវរីយ៍ធ្វើដោយដៃកូនខ្មែរពិតប្រាកដ ១០០% ដែលស្នាដៃនីមួយៗបង្កប់នូវអត្តសញ្ញាណជាតិ សោភ័ណភាព និងភាពថ្លៃថ្នូរនៃវប្បធម៌ខ្មែរ ដើម្បីចូលរួមថែរក្សា ផ្សព្វផ្សាយ និងលើកតម្កើងកេរមរតកសិល្បៈខ្មែរដូនតា។',
          },
        ],
        image: kppGalleries['romdoul-malis-rout'][0],
        gallery: kppGalleries['retails'],
        items: [
          {
            code: '1.2.1',
            id: 'cc-mart',
            image: kppGalleries['cc-mart'][2],
            title: { en: 'C & C Mart (Convenience & Souvenir Store)', km: 'ម៉ាត C&C (ម៉ាត និងទំនិញអនុស្សាវរីយ៍)' },
            description: {
              en: 'Tempting snacks, refreshing cold beverages, exclusive KouPrenGPret souvenirs, and friendly daily campus convenience.',
              km: 'អាហារសម្រន់ឆ្ងាញ់ៗ ភេសជ្ជៈត្រជាក់ស្រស់ស្រាយ ទំនិញអនុស្សាវរីយ៍គូព្រេងព្រឹទ្ធ និងរបស់របរប្រើប្រាស់ប្រចាំថ្ងៃ។',
            },
          },
          {
            code: '1.2.2',
            id: 'romdoul-malis-rout',
            image: kppGalleries['romdoul-malis-rout'][0],
            title: { en: 'Romduol Mlis Ruot • Authentic Khmer Craft', km: 'រំដួលម្លិះរួត (Romduol Mlis Ruot)' },
            description: {
              en: '100% handcrafted by Cambodian artisans — Khmer silk, jewelry, and exquisite modern treasures preserving ancestral Khmer heritage.',
              km: 'ស្នាដៃធ្វើដោយដៃកូនខ្មែរពិតប្រាកដ ១០០% រួមមានសំពត់សូត្រខ្មែរ គ្រឿងអលង្ការ និងវត្ថុអនុស្សាវរីយ៍ប្រណិតទាន់សម័យ។',
            },
          },
        ],
      },
      recreation: {
        homePreview: false,
        eyebrow: { en: '1.3 · Recreation', km: '១.៣ · ធម្មជាតិ និងការកម្សាន្ត' },
        storyTitle: { en: 'Nature & Recreation for All Generations', km: 'ធម្មជាតិ ការលំហែកាយ និងការកម្សាន្ត' },
        title: { en: 'Scenic grounds, playgrounds & waterside relaxation', km: 'ទេសភាពបៃតង សួនកម្សាន្ត និងលំហែកាយគ្រប់វ័យ' },
        lead: {
          en: 'Beyond dining, explore lush gardens, serene water views, authentic Khmer hammocks, and enriching recreational spaces designed for children, teenagers, couples, and families.',
          km: 'បន្ទាប់ពីរីករាយនឹងរសជាតិអាហារ សូមអញ្ជើញដើរលំហែ គយគន់ទេសភាពបៃតង សម្រាកលើអង្រឹងខ្មែរ និងចូលរួមសកម្មភាពកម្សាន្តសម្រាប់ភ្ញៀវគ្រប់វ័យ។',
        },
        story: [
          {
            en: 'Stroll through lush gardens, enjoy fresh waterside breezes, watch vibrant freshwater ponds and birds, and unwind in authentic Khmer hammocks surrounded by year-round greenery.',
            km: 'ដើរលំហែកាយក្រោមម្លប់ឈើបៃតង ស្រូបខ្យល់អាកាសបរិសុទ្ធ ទស្សនាត្រីទឹកសាប និងសត្វស្លាបចម្រុះ សម្រាកលើអង្រឹងខ្មែរ និងផ្ដិតយករូបភាពអនុស្សាវរីយ៍ដ៏ស្រស់ស្អាត។',
          },
          {
            en: 'With dedicated spaces like Max’s Playground for young children and The Playhouse for teenagers, alongside tailored couple and family retreats, every generation can enjoy meaningful time together.',
            km: 'ជាមួយទីកន្លែងកម្សាន្តពិសេសដូចជា Max’s Playground សម្រាប់កុមារតូចៗ The Playhouse សម្រាប់យុវវ័យ និងកម្មវិធីសម្រាកលំហែសម្រាប់គូស្វាមីភរិយា និងគ្រួសារ ដំណើរទស្សនារបស់លោកអ្នកនឹងពោរពេញដោយភាពសប្បាយរីករាយ។',
          },
        ],
        image: kppGalleries['koh-slaket'][1],
        gallery: kppGalleries['koh-slaket'],
        items: [
          {
            code: '1.3.1',
            id: 'maxs-playground',
            image: kppGalleries['koh-slaket'][2],
            title: { en: 'Max’s Playground for Children', km: 'Max’s Playground សួនកម្សាន្តសម្រាប់កុមារ' },
            description: {
              en: 'A dedicated children’s playground giving younger visitors a safe, joyful space to play and create childhood memories during family outings.',
              km: 'សួនកម្សាន្តសម្រាប់កុមារតូចៗ ផ្ដល់កន្លែងឱ្យពួកគេរីករាយនឹងការលេងកម្សាន្តដោយសុវត្ថិភាព និងបង្កើតអនុស្សាវរីយ៍នៃវ័យកុមារ។',
            },
          },
          {
            code: '1.3.2',
            id: 'the-playhouse',
            image: kppGalleries['koh-slaket'][3],
            title: { en: 'The Playhouse for Teenagers', km: 'The Playhouse កន្លែងកម្សាន្តសម្រាប់យុវវ័យ' },
            description: {
              en: 'A welcoming hangout where teenagers gather with friends, enjoy fun recreational games, and build lasting memories.',
              km: 'ទីកន្លែងសម្រាប់យុវវ័យជួបជុំមិត្តភក្ដិ ចូលរួមសកម្មភាពកម្សាន្ត និងចំណាយពេលជាមួយគ្នាក្នុងបរិយាកាសរីករាយ។',
            },
          },
          {
            code: '1.3.3',
            id: 'nature-hammocks',
            image: kppGalleries['kampingpouy-krom'][0],
            title: { en: 'Nature Walks & Khmer Hammocks', km: 'ធម្មជាតិ ផ្លូវដើរលំហែ និងអង្រឹងខ្មែរ' },
            description: {
              en: 'Freshwater ponds, birds, shaded gardens, picturesque photo spots, and traditional Khmer hammocks for pure relaxation.',
              km: 'ដើរលំហែក្រោមម្លប់ឈើបៃតង គយគន់ស្រះទឹក និងសត្វស្លាប សម្រាកលើអង្រឹងខ្មែរ និងជ្រុងថតរូបដ៏ស្រស់ស្អាត។',
            },
          },
          {
            code: '1.3.4',
            id: 'family-retreats',
            image: kppGalleries['koh-slaket'][4],
            title: { en: 'Couple & Family Leisure Retreats', km: 'ការសម្រាកលំហែសម្រាប់គូស្វាមីភរិយា និងគ្រួសារ' },
            description: {
              en: 'Tailored day and weekend retreats combining dining, nature activities, and cultural discovery to reconnect with loved ones.',
              km: 'កម្មវិធីសម្រាកលំហែដែលរួមបញ្ចូលអាហារ សកម្មភាពក្នុងធម្មជាតិ និងបទពិសោធន៍វប្បធម៌ ដើម្បីឱ្យពេលវេលារួមគ្នាកាន់តែមានន័យ។',
            },
          },
        ],
      },
      mice: {
        homePreview: false,
        eyebrow: { en: '1.4 · MICE & Events', km: '១.៤ · សាលប្រជុំ សន្និសីទ និងពិធីជួបជុំ (MICE)' },
        storyTitle: { en: 'Harmony Hall, Meetings & Celebrations', km: 'សាលសុខដុមរមនា កិច្ចប្រជុំ និងពិធីជួបជុំ' },
        title: { en: 'Celebrate, Meet and Create at Harmony Hall (50–300 Guests)', km: 'ពិធី កិច្ចប្រជុំ និងសាលសុខដុមរមនា (ចំណុះ ៥០–៣០០ នាក់)' },
        lead: {
          en: 'State-of-the-art conference and multipurpose halls accommodating 50 to 300 guests — equipped with acoustic engineering, LED video walls, and full hospitality packages.',
          km: 'សាលសុខដុមរមនា (Harmony Hall) និងសាលប្រជុំចំណុះពី ៥០ ដល់ ៣០០ នាក់ បំពាក់ប្រព័ន្ធបច្ចេកវិទ្យាទំនើប សម្រាប់សិក្ខាសាលា កិច្ចប្រជុំក្រុមហ៊ុន និងពិធីមង្គលការ។',
        },
        story: [
          {
            en: 'Harmony Hall accommodates 50 to 300 guests and is equipped with modern audiovisual systems, acoustic engineering, and LED video walls — tailored for executive forums, off-site strategic meetings, family harmony seminars, cultural showcases, and formal banquets.',
            km: 'សាលសុខដុមរមនា (Harmony Hall) ចំណុះពី ៥០ ដល់ ៣០០ នាក់ បំពាក់ប្រព័ន្ធបច្ចេកវិទ្យាទំនើប ជាសាលមហោស្រព និងសន្និសីទពហុបំណងប្រកបដោយផាសុកភាពខ្ពស់ សម្រាប់សិក្ខាសាលា វេទិកាអភិវឌ្ឍន៍គ្រួសារ កិច្ចប្រជុំថ្នាក់ដឹកនាំ និងពិធីជប់លៀងផ្លូវការ។',
          },
          {
            en: 'With versatile indoor halls and scenic waterside grounds, our hospitality team guides you on venue selection, catering menus, coffee breaks, team-building activities, and KouPrenGPret wedding packages for seamless execution.',
            km: 'ជាមួយជម្រើសទីតាំង និងបរិយាកាសចម្រុះ ក្រុមការងាររបស់យើងជួយណែនាំការជ្រើសរើសទីតាំង ម៉ឺនុយអាហារ កញ្ចប់ Coffee Break និងសកម្មភាពឱ្យស្របតាមចំនួនភ្ញៀវ និងប្រភេទកម្មវិធីរបស់លោកអ្នក។',
          },
        ],
        image: kppGalleries['mice'][0],
        gallery: kppGalleries['mice'],
        items: [
          {
            code: '1.4.1',
            id: 'harmony-hall',
            image: kppGalleries['mice'][0],
            title: { en: 'Harmony Hall & Meeting Halls (50–300 Guests)', km: 'សាលសុខដុមរមនា (Harmony Hall) ចំណុះ ៥០–៣០០ នាក់' },
            description: {
              en: 'Multipurpose convention hall with acoustic engineering, LED video walls, and flexible seating for executive forums, seminars, and banquets.',
              km: 'សាលសន្និសីទពហុបំណងចំណុះ ៥០ ដល់ ៣០០ នាក់ បំពាក់ប្រព័ន្ធសំឡេង អេក្រង់ LED និងផាសុកភាពខ្ពស់។',
            },
          },
          {
            code: '1.4.2',
            id: 'corporate-gatherings',
            image: kppGalleries['mice'][9],
            title: { en: 'Off-site Meetings & Corporate Gatherings', km: 'កិច្ចប្រជុំក្រៅការិយាល័យ និងការជួបជុំក្រុមហ៊ុន' },
            description: {
              en: 'Executive meetings, strategic planning sessions, workshops, team-building activities, and staff retreats paired with curated dining and Coffee Breaks.',
              km: 'ផ្លាស់ប្ដូរបរិយាកាសពីការិយាល័យ មករៀបចំកិច្ចប្រជុំផែនការ សិក្ខាសាលា ពង្រឹងសាមគ្គីភាពក្រុម និងដំណើរកម្សាន្តក្រុមហ៊ុន។',
            },
          },
          {
            code: '1.4.3',
            id: 'weddings-celebrations',
            image: kppGalleries['mice'][2],
            title: { en: 'Weddings & Celebrations', km: 'កញ្ចប់អាពាហ៍ពិពាហ៍ «គូព្រេងព្រឹទ្ធ» និងពិធីជប់លៀង' },
            description: {
              en: 'Intimate and micro weddings, authentic Khmer ceremonies, evening receptions, anniversaries, and exclusive private celebrations.',
              km: 'ការរៀបចំអាពាហ៍ពិពាហ៍ខ្នាតតូច ពិធីមង្គលការប្រពៃណីខ្មែរ ពិធីទទួលភ្ញៀវ ខួបអាពាហ៍ពិពាហ៍ និងពិធីជប់លៀងឯកជន។',
            },
          },
          {
            code: '1.4.4',
            id: 'group-visits',
            image: kppGalleries['mice'][4],
            title: { en: 'Group Visits & Tailored Retreats', km: 'ដំណើរទស្សនាជាក្រុម និងកម្មវិធីតាមតម្រូវការ' },
            description: {
              en: 'Customized itineraries combining multi-venue dining, live cooking demonstrations, cultural experiences, and wellness activities.',
              km: 'រៀបចំដំណើរទស្សនាដែលរួមបញ្ចូលអាហារ ការបង្ហាញរបៀបចម្អិនម្ហូប បទពិសោធន៍វប្បធម៌ និងសកម្មភាពកម្សាន្ត។',
            },
          },
        ],
      },
      'commercial-photography': {
        homePreview: false,
        eyebrow: {
          en: '1.5 · Pre-wedding & Commercial Photography',
          km: '១.៥ · ការថតរូប Pre-wedding ពាណិជ្ជកម្ម និងវីដេអូ',
        },
        storyTitle: {
          en: 'Photography & Filming Productions',
          km: 'ការថតរូប និងវីដេអូ (Pre-wedding & Commercial)',
        },
        title: {
          en: 'Prime scenic backdrops for pre-wedding, commercial shoots & music videos',
          km: 'ទីតាំងធម្មជាតិ និងស្ថាបត្យកម្មចម្រុះសម្រាប់ថតរូប Pre-wedding និងវីដេអូ',
        },
        lead: {
          en: 'Prime scenic waterside grounds, Khmer cultural settings, and five themed architectural residences curated for pre-wedding sessions, portraits, commercial shoots, music videos, and cinematic content.',
          km: 'ជ្រើសរើសទីតាំង និងទេសភាពធម្មជាតិ រួមជាមួយវីឡាស្ថាបត្យកម្មចម្រុះ និងការរៀបចំបែបវប្បធម៌ខ្មែរ សម្រាប់ការថតរូបមុនអាពាហ៍ពិពាហ៍ រូបបុគ្គល ការថតពាណិជ្ជកម្ម និងវីដេអូចម្រៀង។',
        },
        story: [
          {
            en: 'Choose settings and landscapes that match your creative vision for pre-wedding photography, portraits, commercial campaigns, music videos, and editorial storytelling. Natural lakeside scenery and Khmer cultural design create distinctive atmosphere for every frame.',
            km: 'ជ្រើសរើសទីតាំង និងទេសភាពដែលសមស្របនឹងគំនិតច្នៃប្រឌិតរបស់លោកអ្នក សម្រាប់ការថតរូបមុនអាពាហ៍ពិពាហ៍ រូបបុគ្គល ការថតពាណិជ្ជកម្ម វីដេអូចម្រៀង និងមាតិកាផ្សេងៗ។ បរិយាកាសធម្មជាតិ និងការរៀបចំបែបវប្បធម៌ខ្មែរផ្ដល់ជាជម្រើសសម្រាប់បង្កើតស្នាដៃដែលមានអត្តសញ្ញាណ និងអារម្មណ៍ផ្ទាល់ខ្លួន។',
          },
          {
            en: 'Productions can also feature our distinctive themed architectural houses — The Khmer House, Longvek House, Chic House, Japanese House, and French Colonial House — with advance coordination by our on-site team.',
            km: 'ក្រុមការងារថតក៏អាចប្រើប្រាស់ស្ថាបត្យកម្មផ្ទះចម្រុះរចនាបថផងដែរ រួមមាន ផ្ទះខ្មែរបុរាណ ផ្ទះលង្វែក ផ្ទះឈីក ផ្ទះជប៉ុន និងផ្ទះបារាំង ដោយមានក្រុមការងារជួយសម្របសម្រួលការកក់ទុកជាមុន។',
          },
        ],
        image: kppGalleries['commercial-photography'][0],
        gallery: kppGalleries['commercial-photography'],
        items: [
          {
            code: '1.5.1',
            id: 'pre-wedding-shoots',
            image: kppGalleries['commercial-photography'][1],
            title: { en: 'Pre-Wedding & Portrait Sessions', km: 'ការថតរូប Pre-wedding និងរូបបុគ្គល' },
            description: {
              en: 'Lotus ponds, floating river huts, Khmer traditional costume settings, and golden-hour lakeside backdrops.',
              km: 'ស្រះឈូក កញ្ចុះមាត់ទឹក សម្លៀកបំពាក់ប្រពៃណីខ្មែរ និងទេសភាពធម្មជាតិសម្រាប់ការថតរូបមុនអាពាហ៍ពិពាហ៍។',
            },
          },
          {
            code: '1.5.2',
            id: 'themed-architecture',
            image: kppGalleries['commercial-photography'][2],
            title: { en: 'Five Themed Architectural Backdrops', km: 'ស្ថាបត្យកម្មផ្ទះប្រណីតទាំង ៥ រចនាបថ' },
            description: {
              en: 'The Khmer House, Longvek House, Chic House, Japanese Zen House, and French Colonial House for diverse editorial aesthetics.',
              km: 'ផ្ទះខ្មែរបុរាណ ផ្ទះលង្វែក ផ្ទះឈីក ផ្ទះជប៉ុន Zen និងផ្ទះអាណានិគមបារាំង សម្រាប់ស្ទីលថតចម្រុះ។',
            },
          },
          {
            code: '1.5.3',
            id: 'commercial-music-video',
            image: kppGalleries['commercial-photography'][4],
            title: { en: 'Commercial Shoots, Music Videos & Filming', km: 'ការថតពាណិជ្ជកម្ម វីដេអូចម្រៀង និងភាពយន្ត' },
            description: {
              en: 'Versatile indoor and outdoor locations paired with 4K studio infrastructure and advance production coordination.',
              km: 'ទីតាំងថតក្នុង និងក្រៅអគារចម្រុះ ភ្ជាប់ជាមួយស្ទូឌីយោផលិត និងការសម្របសម្រួលទីតាំងប្រកបដោយវិជ្ជាជីវៈ។',
            },
          },
        ],
      },
      'arts-culture': {
        homePreview: false,
        eyebrow: { en: '1.6 · Arts & Culture', km: '១.៦ · សិល្បៈ និងវប្បធម៌ខ្មែរ' },
        storyTitle: { en: 'Cultural Discovery & Living Khmer Heritage', km: 'ការស្វែងយល់ពីវប្បធម៌ និងសិល្បៈខ្មែរ' },
        title: { en: 'Khmer traditional attire, culinary heritage & storytelling', km: 'សម្លៀកបំពាក់ប្រពៃណី ម្ហូបអាហារ និងការនិទានរឿងវប្បធម៌ខ្មែរ' },
        lead: {
          en: 'Connect deeply with Cambodian heritage through Khmer traditional costume experiences, live Khmer cooking demonstrations, KouPrenGPret storytelling media, and 100% handcrafted ancestral arts.',
          km: 'ផ្សារភ្ជាប់ខ្លួននឹងវប្បធម៌ខ្មែរ តាមរយៈបទពិសោធន៍សម្លៀកបំពាក់ប្រពៃណីខ្មែរ ការបង្ហាញរបៀបចម្អិនម្ហូបខ្មែរ ការនិទានរឿង និងស្នាដៃសិប្បកម្មដូនតា។',
        },
        story: [
          {
            en: 'For both Cambodian visitors and international guests, Koh Slakèt offers hands-on encounters with Khmer traditions — from trying on timeless traditional attire for memorable photo shoots to watching live cooking demonstrations that share the ingredients and stories behind Khmer gastronomy.',
            km: 'ទាំងសម្រាប់ភ្ញៀវខ្មែរ និងភ្ញៀវអន្តរជាតិ កោះស្លាកែតផ្ដល់បទពិសោធន៍ផ្ទាល់ជាមួយវប្បធម៌ខ្មែរ ចាប់ពីការសាកល្បងស្លៀកសម្លៀកបំពាក់ប្រពៃណីខ្មែរ និងថតរូបអនុស្សាវរីយ៍ រហូតដល់ការបង្ហាញរបៀបចម្អិនម្ហូបខ្មែរដែលណែនាំពីគ្រឿងផ្សំ និងរឿងរ៉ាវប្រវត្តិសាស្ត្រ។',
          },
          {
            en: 'Cultural storytelling also comes alive through KouPrenGPret media productions and handcrafted silk and artisan works at Romduol Mlis Ruot — preserving and elevating ancestral Khmer heritage for future generations.',
            km: 'លើសពីនេះ ការនិទានរឿងវប្បធម៌ និងជីវិតគ្រួសារតាមរយៈកម្មវិធី «គូព្រេងព្រឹទ្ធ» ព្រមទាំងស្នាដៃសិល្បៈធ្វើដោយដៃកូនខ្មែរនៅរំដួលម្លិះរួត ចូលរួមថែរក្សា និងលើកតម្កើងកេរមរតកដូនតាឱ្យស្ថិតស្ថេរតទៅមុខ។',
          },
        ],
        image: kppGalleries['romdoul-malis-rout'][1],
        gallery: kppGalleries['romdoul-malis-rout'],
        items: [
          {
            code: '1.6.1',
            id: 'khmer-costume',
            image: kppGalleries['romdoul-malis-rout'][1],
            title: { en: 'Khmer Traditional Costume Experience', km: 'បទពិសោធន៍សម្លៀកបំពាក់ប្រពៃណីខ្មែរ' },
            description: {
              en: 'Discover the timeless beauty of Khmer traditional attire with costume fittings and memorable photo shoots around the scenic grounds.',
              km: 'ស្វែងយល់ពីសោភ័ណភាពនៃសម្លៀកបំពាក់ប្រពៃណីខ្មែរ តាមរយៈការសាកល្បងស្លៀកពាក់ និងផ្ដិតយករូបភាពនៅទីតាំងផ្សេងៗក្នុងបរិវេណ។',
            },
          },
          {
            code: '1.6.2',
            id: 'cooking-demos',
            image: kppGalleries['bokleak'][0],
            title: { en: 'Live Cooking Demonstrations', km: 'ការបង្ហាញរបៀបចម្អិនម្ហូបខ្មែរ' },
            description: {
              en: 'Explore Khmer gastronomy through live cooking demos introducing fresh local ingredients, preparation methods, and cultural stories.',
              km: 'ស្វែងយល់ពីគ្រឿងផ្សំ វិធីរៀបចំ និងរឿងរ៉ាវនៅពីក្រោយមុខម្ហូបខ្មែរ តាមរយៈការបង្ហាញរបៀបចម្អិនសម្រាប់ក្រុមភ្ញៀវ ឬគ្រួសារ។',
            },
          },
          {
            code: '1.6.3',
            id: 'culture-storytelling',
            image: kppGalleries['mice'][1],
            title: { en: 'Culture, Storytelling & KouPrenGPret Media', km: 'ការនិទានរឿង និងការច្នៃប្រឌិត (កម្មវិធី «គូព្រេងព្រឹទ្ធ»)' },
            description: {
              en: 'Home to creative cultural storytelling including the flagship KouPrenGPret programme sharing real stories of resilient couples and harmonious family life.',
              km: 'ទីតាំងផលិតមាតិកា និងកម្មវិធី «គូព្រេងព្រឹទ្ធ» ដែលចែករំលែករឿងរ៉ាវពិតនៃជីវិតអាពាហ៍ពិពាហ៍ និងគ្រួសារតាមរយៈការនិទានរឿងដ៏មានអត្ថន័យ។',
            },
          },
          {
            code: '1.6.4',
            id: 'khmer-craft',
            image: kppGalleries['romdoul-malis-rout'][0],
            title: { en: 'Ancestral Khmer Craftsmanship', km: 'កេរមរតកសិល្បៈ និងស្នាដៃធ្វើដោយដៃកូនខ្មែរ' },
            description: {
              en: '100% handcrafted Cambodian silk, jewelry, and cultural keepsakes curated at Romduol Mlis Ruot to preserve ancestral artistry.',
              km: 'ស្នាដៃសូត្រខ្មែរ គ្រឿងអលង្ការ និងវត្ថុអនុស្សាវរីយ៍ធ្វើដោយដៃកូនខ្មែរពិតប្រាកដ ១០០% នៅហាងរំដួលម្លិះរួត។',
            },
          },
        ],
      },
      wellness: {
        homePreview: true,
        eyebrow: { en: '02 · Wellness', km: '២ · សុខុមាលភាព' },
        storyTitle: { en: 'Koh Slakét Wellness', km: 'កោះស្លាកែត សុខុមាលភាព' },
        title: { en: 'Wellness for Life — Balanced, Healthy, Happy & Meaningful Living', km: 'សុខុមាលភាពដើម្បីជីវិតដ៏មានតម្លៃ — តុល្យភាព សុខភាពល្អ និងសុភមង្គល' },
        lead: {
          en: 'Wellness is not simply the absence of illness; it is the presence of balance, happiness, meaningful relationships, professional success, and family harmony.',
          km: 'សុខុមាលភាពមិនមែនគ្រាន់តែជាការគ្មានជំងឺប៉ុណ្ណោះទេ ប៉ុន្តែជាការមានតុល្យភាពក្នុងជីវិត សុភមង្គល ទំនាក់ទំនងដែលមានតម្លៃ ភាពជោគជ័យក្នុងអាជីព និងសុខដុមរមនាក្នុងគ្រួសារ។',
        },
        story: [
          {
            en: 'Wellness at Koh Slakèt promotes a balanced, healthy, happy, and meaningful life — guided by our 8 Pillars of Wellness spanning Physical, Mental, Emotional, Social, Relationship, Career & Professional, Family, and Environmental wellbeing.',
            km: 'សុខុមាលភាពនៅកោះស្លាកែត លើកកម្ពស់ការរស់នៅប្រកបដោយតុល្យភាព សុខភាពល្អ សុភមង្គល និងមានអត្ថន័យក្នុងជីវិត ដោយផ្តោតលើសសរស្តម្ភទាំង ៨៖ រាងកាយ ផ្លូវចិត្ត ផ្លូវអារម្មណ៍ សង្គម ទំនាក់ទំនងគូស្នេហ៍ អាជីព គ្រួសារ និងបរិស្ថាន។',
          },
          {
            en: 'Guests enjoy three specialized active wellness facilities nestled in tropical greenery: our Olympic-style outdoor freshwater Swimming Pool (6:00 AM – 8:00 PM), modern poolside Fitness Gym (6:00 AM – 9:00 PM), and traditional Khmer Massage & Spa Therapy (9:00 AM – 9:00 PM).',
            km: 'ភ្ញៀវអាចទទួលយកសេវាសុខុមាលភាពជាក់ស្តែងទាំង ៣ ក្នុងបរិយាកាសធម្មជាតិបៃតង៖ អាងហែលទឹកបែបធម្មជាតិ (6:00 AM – 8:00 PM) ក្លឹបហាត់ប្រាណទំនើបមើលឃើញអាងហែលទឹក (6:00 AM – 9:00 PM) និងសេវាកម្មម៉ាស្សាប្រពៃណីខ្មែរ និងប្រេងក្រអូប (9:00 AM – 9:00 PM)។',
          },
          {
            en: 'We believe that when people are well, couples are strong, careers are meaningful, and families are happy, communities and society as a whole become more harmonious.',
            km: 'យើងជឿជាក់ថា នៅពេលប្រជាជនមានសុខុមាលភាព គូស្វាមីភរិយាមានភាពរឹងមាំ អាជីពមានអត្ថន័យ និងគ្រួសារមានសុភមង្គល នោះសហគមន៍ និងសង្គមទាំងមូលនឹងកាន់តែមានសុខដុមរមនា។',
          },
        ],
        image: kppGalleries['swimming-pool'][0],
        gallery: kppGalleries['wellness'],
        to: '/koh-slaket-wellness',
        actionLabel: { en: 'Visit Koh Slakèt Wellness', km: 'ចូលទៅកាន់ កោះស្លាកែត សុខុមាលភាព' },
        items: [
          {
            code: '2.1',
            id: 'swimming-pool',
            image: kppGalleries['swimming-pool'][0],
            title: { en: 'Swimming Pool (6:00 AM – 8:00 PM)', km: 'អាងហែលទឹកបែបធម្មជាតិ (6:00 AM – 8:00 PM)' },
            description: {
              en: 'Olympic-style outdoor freshwater swimming pool nestled in lush tropical landscaping, with multi-stage pure water filtration and trained lifeguard support.',
              km: 'អាងហែលទឹកកណ្តាលវាលខ្យល់អាកាសបរិសុទ្ធ ទឹកថ្លាឈ្វេង ប្រព័ន្ធចម្រោះកម្រិតខ្ពស់ និងមានអ្នកការពារសុវត្ថិភាពក្រោមម្លប់ឈើត្រឈឹងត្រឈៃ។',
            },
          },
          {
            code: '2.2',
            id: 'fitness-gym',
            image: kppGalleries['fitness-gym'][0],
            title: { en: 'Fitness Gym (6:00 AM – 9:00 PM)', km: 'ក្លឹបហាត់ប្រាណ Fitness Gym (6:00 AM – 9:00 PM)' },
            description: {
              en: 'Premium fitness club equipped with cutting-edge cardio and strength equipment, personal wellness coaches, and panoramic poolside natural views.',
              km: 'មជ្ឈមណ្ឌលហាត់ប្រាណបំពាក់ម៉ាស៊ីន Cardio & កម្លាំងទំនើបស្តង់ដារអន្តរជាតិ មានគ្រូបង្វឹកជំនាញ និងបរិយាកាសកញ្ចក់មើលឃើញអាងហែលទឹក។',
            },
          },
          {
            code: '2.3',
            id: 'massage-spa',
            image: kppGalleries['massage-spa'][0],
            title: { en: 'Massage & Spa Therapy (9:00 AM – 9:00 PM)', km: 'សេវាកម្មម៉ាស្សា និងស្ប៉ា (9:00 AM – 9:00 PM)' },
            description: {
              en: 'Traditional Khmer body massage, herbal compress, and restorative aromatherapy with organic essential oils delivered by certified therapists.',
              km: 'ការថែទាំបំប៉នរាងកាយ បន្ធូរអារម្មណ៍តានតឹង តាមក្បួនម៉ាស្សាប្រពៃណីខ្មែរ រុក្ខជាតិធម្មជាតិ និងប្រេងក្រអូបសរីរាង្គ ដោយអ្នកជំនាញវិជ្ជាជីវៈ។',
            },
          },
        ],
      },
      education: {
        homePreview: true,
        imageOnly: true,
        eyebrow: { en: '03 · Education', km: '៣ · ការអប់រំ' },
        storyTitle: { en: 'Davitra Institute', km: 'វិទ្យាស្ថាន ដាវីត្រា' },
        title: { en: 'Davitra Institute', km: 'វិទ្យាស្ថាន ដាវីត្រា' },
        lead: { en: '', km: '' },
        story: [],
        image: '/images/pillar-education.jpg',
        to: '/davitra-institute',
        actionLabel: { en: 'Visit Davitra Institute', km: 'ចូលទៅកាន់ វិទ្យាស្ថាន ដាវីត្រា' },
        items: [
          {
            code: '3.1.1',
            id: 'nursery',
            image: '/images/pillar-education.jpg',
            title: { en: 'Nursery', km: 'ថ្នាក់ទារកដ្ឋាន និងមត្តេយ្យ (Nursery)' },
            description: { en: '', km: '' },
          },
          {
            code: '3.1.2',
            id: 'k1-k12',
            image: '/images/pillar-education.jpg',
            title: { en: 'K1–K12', km: 'ចំណេះដឹងទូទៅ K1–K12' },
            description: { en: '', km: '' },
          },
          {
            code: '3.1.3',
            id: 'associate-degree',
            image: '/images/pillar-education.jpg',
            title: { en: 'Associate Degree', km: 'ថ្នាក់បរិញ្ញាបត្ររង (Associate Degree)' },
            description: { en: '', km: '' },
          },
          {
            code: '3.1.4',
            id: 'vocational-training',
            image: '/images/pillar-education.jpg',
            title: { en: 'Vocational Training', km: 'ការបណ្តុះបណ្តាលវិជ្ជាជីវៈ' },
            description: { en: '', km: '' },
          },
        ],
      },
      'film-media-entertainments': {
        homePreview: true,
        imageOnly: true,
        eyebrow: { en: '04 · Film, Media & Entertainments', km: '៤ · ភាពយន្ត ប្រព័ន្ធផ្សព្វផ្សាយ និងកម្សាន្ត' },
        storyTitle: { en: 'Film, Media & Entertainments', km: 'ភាពយន្ត និងកម្សាន្ត' },
        title: { en: 'Koh Slakét Studios & Davitra Media', km: 'ស្ទូឌីយោ កោះស្លាកែត និង ដាវីត្រា មេឌា' },
        lead: { en: '', km: '' },
        story: [],
        image: '/images/pillar-film-media.jpg',
        gallery: kppGalleries['recording-studios'],
        items: [
          {
            code: '4.1',
            id: 'movies',
            groupId: 'koh-slaket-studios',
            to: '/koh-slaket-studios',
            image: '/images/pillar-film-media.jpg',
            title: { en: 'Koh Slakét Studios — Movies', km: 'ស្ទូឌីយោ កោះស្លាកែត — ភាពយន្តខ្នាតធំ' },
            description: { en: '', km: '' },
          },
          {
            code: '4.2',
            id: 'short-educational-movies',
            groupId: 'davitra-media',
            to: '/davitra-media',
            image: kppGalleries['recording-studios'][0],
            title: { en: 'Davitra Media — Short Educational Movies', km: 'ដាវីត្រា មេឌា — ភាពយន្តអប់រំខ្លីៗ' },
            description: { en: '', km: '' },
          },
        ],
      },
      'harmony-center': {
        homePreview: true,
        eyebrow: { en: '05 · Harmony Center', km: '៥ · មជ្ឈមណ្ឌលសុខដុមរមនា' },
        storyTitle: { en: 'Harmony Center', km: 'មជ្ឈមណ្ឌលសុខដុមរមនា' },
        title: { en: 'KouPrenGPret – Harmony Development Center (HDC)', km: 'គូព្រេងព្រឹទ្ធ – មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)' },
        lead: {
          en: 'Strong Couples, Thriving Careers, Prosperous Families, and Harmonious Communities — built on Three Core Pillars: Couple • Career • Family.',
          km: '«ស្វាមីភរិយារឹងមាំ អាជីពរីកចម្រើន គ្រួសាររុងរឿង និងសហគមន៍មានសុខដុមរមនា» — តាមរយៈសសរស្តម្ភសំខាន់ទាំង ៣៖ គូជីវិត • អាជីព • គ្រួសារ។',
        },
        story: [
          {
            en: 'A harmonious life does not happen by accident. Our lives are interconnected through relationships, work, and family — when one dimension struggles, it affects the others.',
            km: 'ជីវិតដែលមានភាពសុខដុមរមនា មិនមែនកើតឡើងដោយចៃដន្យទេ។ ជីវិតរបស់យើងត្រូវបានភ្ជាប់ដោយទំនាក់ទំនង ការងារ និងគ្រួសារ។',
          },
          {
            en: 'KouPrenGPret Harmony Development Center (HDC) was founded to help individuals see life as a whole rather than solving issues in isolation. Through Couple • Career • Family, we empower personal growth, strengthen bonds, and cultivate a life of harmony, balance, and purpose.',
            km: 'គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC) បង្កើតឡើងដើម្បីជួយមនុស្សមើលឃើញជីវិតទាំងមូល មិនមែនដោះស្រាយបញ្ហាតែមួយផ្នែកទេ។ តាមរយៈ Couple • Career • Family យើងជួយអ្នកអភិវឌ្ឍខ្លួន ពង្រឹងទំនាក់ទំនង និងបង្កើតជីវិតដែលមានភាពសុខដុមរមនា តុល្យភាព និងអត្ថន័យ។',
          },
          {
            en: 'HDC delivers five core service areas creating lasting social impact: Coaching & Counselling, Capacity Building & Education, Recruitment & Talent Development, Matchmaking & Relationship Preparation, and Networking & Events.',
            km: 'HDC ផ្ដល់សេវាកម្មស្នូលទាំង ៥ រួមមាន ការប្រឹក្សា និងបង្វឹក (Coaching & Counselling) ការអភិវឌ្ឍសមត្ថភាព និងអប់រំ ការជ្រើសរើស និងអភិវឌ្ឍធនធានមនុស្ស ការផ្គូផ្គង និងត្រៀមជីវិតគូ និងបណ្តាញទំនាក់ទំនង និងកម្មវិធីសហគមន៍។',
          },
          {
            en: 'Guided by our motto — "Let us learn together. Let us grow together. Let us lead together" — HDC connects couples, professionals, and families to build harmony and transform lives.',
            km: 'ក្រោមបាវចនា «រៀនជាមួយគ្នា រីកចម្រើនជាមួយគ្នា ដឹកនាំជាមួយគ្នា» និង «រីកចម្រើនជាមួយគ្នាប្រកបដោយភាពសុខដុមរមនា» HDC ជួយកសាងគូជីវិតឥតគណនា លើកស្ទួយអាជីពឆ្នើម និងបង្កើតគ្រួសាររុងរឿង។',
          },
        ],
        image: '/images/pillar-harmony.jpg',
        externalUrl: 'https://www.kouprengpret.com/',
        externalLabel: { en: 'Visit KouPrenGPret', km: 'ចូលទៅកាន់ KouPrenGPret' },
        items: [
          {
            code: '5.1.1',
            id: 'couple-harmony',
            title: { en: 'Couple — Nurture Love & Build True Partnership', km: 'គូជីវិត (Couple) — រក្សាសេចក្តីស្រឡាញ់ និងកសាងភាពជាដៃគូ' },
            description: {
              en: 'Premarital preparation, empathetic communication, conflict resolution, ethical matchmaking, and couple counselling built on mutual respect and trust.',
              km: 'ការត្រៀមលក្ខណៈមុនរៀបការ ការទំនាក់ទំនងប្រកបដោយការយល់ចិត្ត ការដោះស្រាយបញ្ហា និងវិវាទ និងការប្រឹក្សាជីវិតគូ។',
            },
          },
          {
            code: '5.1.2',
            id: 'career-growth',
            title: { en: 'Career — Develop Competency & Thrive with Balance', km: 'អាជីព (Career) — អភិវឌ្ឍសមត្ថភាព និងរីកចម្រើនដោយតុល្យភាព' },
            description: {
              en: 'Ethical leadership, professional ethics & integrity, soft & technical skills training, executive coaching, and career-life balance.',
              km: 'ភាពជាអ្នកដឹកនាំ ក្រមសីលធម៌ និងសុចរិតភាព ការបណ្តុះបណ្តាលជំនាញ និងការស្វែងរកតុល្យភាពរវាងអាជីព និងជីវិត។',
            },
          },
          {
            code: '5.1.3',
            id: 'family-wellbeing',
            title: { en: 'Family — Strengthen Families & Create Happy Homes', km: 'គ្រួសារ (Family) — ពង្រឹងគ្រួសារ និងបង្កើតផ្ទះមានសុភមង្គល' },
            description: {
              en: 'Positive parenting & child education, harmonious intergenerational family relationships, and sustainable family financial management.',
              km: 'ការអប់រំកូនចៅដោយវិជ្ជមាន ទំនាក់ទំនងរវាងជំនាន់ក្នុងគ្រួសារ និងការគ្រប់គ្រងហិរញ្ញវត្ថុគ្រួសារប្រកបដោយនិរន្តរភាព។',
            },
          },
        ],
      },
    },
    formPageKey: 'visit',
    form: {
      eyebrow: { en: 'Reservations & Events', km: 'ការកក់ និងរៀបចំកម្មវិធី' },
      title: { en: 'Plan your visit to Koh Slakèt', km: 'រៀបចំដំណើរទស្សនកិច្ចមកកាន់កោះស្លាកែត' },
      lead: {
        en: 'Share your preferred dates for lakeside dining, wellness retreats, photography bookings or MICE events.',
        km: 'សូមផ្តល់ព័ត៌មានអំពីកាលបរិច្ឆេទ និងសេវាកម្មដែលអ្នកចង់កក់ ដើម្បីក្រុមការងារកោះស្លាកែតរៀបចំជូន។',
      },
      options: [
        { value: 'dining', label: { en: 'Riverside Dining & Day Visit', km: 'អាហារមាត់ទឹក និងទស្សនកិច្ច' } },
        { value: 'wellness', label: { en: 'Koh Slakèt Wellness Sanctuary', km: 'សេវាសុខុមាលភាព កោះស្លាកែត' } },
        { value: 'mice', label: { en: 'MICE, Conference or Private Event', km: 'សន្និសីទ កិច្ចប្រជុំ ឬកម្មវិធីឯកជន' } },
        { value: 'photo', label: { en: 'Commercial Photography Booking', km: 'កក់ទីតាំងថតរូបពាណិជ្ជកម្ម' } },
      ],
      submitLabel: { en: 'Send Resort Enquiry', km: 'ផ្ញើសំណើកក់សេវាកម្ម' },
    },
  },

  'davitra-institute': {
    id: 'davitra-institute',
    basePath: '/davitra-institute',
    domain: 'davitra.edu.kh',
    name: { en: 'Davitra Institute', km: 'វិទ្យាស្ថាន ដាវីត្រា' },
    subBrand: { en: 'Excellence · Quality · Virtue', km: 'ឧត្តមភាព · គុណភាព · គុណធម៌' },
    tagline: { en: 'Excellence · Quality · Virtue', km: 'ឧត្តមភាព · គុណភាព · គុណធម៌' },
    logo: logoDavitraInstitute,
    logoSurface: 'light',
    theme: {
      isDark: false,
      primary: '#0f2b6d',
      primaryDeep: '#091c4a',
      accent: '#1540a0',
      accentSoft: '#f4c95d',
      accentOnDark: '#f4c95d',
      ctaBg: '#1540a0',
      ctaInk: '#ffffff',
      headerBg: 'rgba(255, 255, 255, 0.96)',
      headerText: '#0f2b6d',
      headerMuted: '#3b4b6b',
      headerBorder: '#d5dfef',
      pageBg: '#f4f7fc',
      cardBg: '#ffffff',
      altBg: '#e8eef9',
      ink: '#131d33',
      inkMuted: '#42506d',
      border: '#cfd9ec',
      eyebrow: '#1540a0',
    },
    nav: [
      { key: 'home', path: '', label: { en: 'Home', km: 'ទំព័រដើម' } },
      { key: 'programmes', path: '/programmes', label: { en: 'Programmes', km: 'កម្មវិធីសិក្សា' } },
      { key: 'campus', path: '/campus', label: { en: 'Why Davitra', km: 'អំពីវិទ្យាស្ថាន' } },
      { key: 'admissions', path: '/admissions', label: { en: 'Admissions', km: 'ការចុះឈ្មោះ' } },
    ],
    ctaButton: {
      to: '/davitra-institute/admissions',
      label: { en: 'Apply Now', km: 'ចុះឈ្មោះសិក្សា' },
    },
    hero: {
      eyebrow: { en: 'Excellence · Quality · Virtue', km: 'ឧត្តមភាព · គុណភាព · គុណធម៌' },
      title: {
        en: 'Davitra Institute',
        km: 'វិទ្យាស្ថាន ដាវីត្រា',
      },
      subtitle: { en: '', km: '' },
      image: '/images/pillar-education.jpg',
      primaryAction: { to: '/davitra-institute/programmes', label: { en: 'Explore Academic Pathways', km: 'មើលកម្មវិធីសិក្សាទាំង ៤' } },
      secondaryAction: { to: '/davitra-institute/admissions', label: { en: 'Enquire About Admission', km: 'សាកសួរអំពីការចុះឈ្មោះ' } },
    },
    stats: [
      { value: '4', label: { en: 'Learning Pathways', km: 'កម្រិតសិក្សាទាំង ៤' } },
      { value: 'K1–K12', label: { en: 'General Education', km: 'ចំណេះដឹងទូទៅ' } },
      { value: '2 Yr', label: { en: 'Associate Degree', km: 'ថ្នាក់បរិញ្ញាបត្ររង' } },
      { value: '100%', label: { en: 'Applied Skills Focus', km: 'ផ្តោតលើជំនាញជាក់ស្តែង' } },
    ],
    sections: {
      programmes: {
        imageOnly: true,
        eyebrow: { en: 'Academic Pathways', km: 'ផ្លូវសិក្សានៅដាវីត្រា' },
        title: { en: 'Academic Pathways', km: 'កម្មវិធីសិក្សានៅវិទ្យាស្ថាន ដាវីត្រា' },
        lead: { en: '', km: '' },
        image: '/images/pillar-education.jpg',
        items: [
          {
            code: '3.1.1',
            image: '/images/pillar-education.jpg',
            title: { en: 'Nursery & Early Childhood', km: 'ថ្នាក់ទារកដ្ឋាន និងមត្តេយ្យ (Nursery)' },
            description: { en: '', km: '' },
          },
          {
            code: '3.1.2',
            image: '/images/pillar-education.jpg',
            title: { en: 'General Education (K1–K12)', km: 'ចំណេះដឹងទូទៅ K1–K12' },
            description: { en: '', km: '' },
          },
          {
            code: '3.1.3',
            image: '/images/pillar-education.jpg',
            title: { en: 'Associate Degree Programmes', km: 'ថ្នាក់បរិញ្ញាបត្ររង (Associate Degree)' },
            description: { en: '', km: '' },
          },
          {
            code: '3.1.4',
            image: '/images/pillar-education.jpg',
            title: { en: 'Vocational Training', km: 'ការបណ្តុះបណ្តាលវិជ្ជាជីវៈ' },
            description: { en: '', km: '' },
          },
        ],
      },
      campus: {
        imageOnly: true,
        eyebrow: { en: 'Our Guiding Motto', km: 'បាវចនារបស់វិទ្យាស្ថាន' },
        title: { en: 'Excellence · Quality · Virtue', km: 'ឧត្តមភាព · គុណភាព · គុណធម៌' },
        lead: { en: '', km: '' },
        image: '/images/pillar-education.jpg',
        items: [],
      },
    },
    formPageKey: 'admissions',
    form: {
      eyebrow: { en: 'Admissions Office', km: 'ការិយាល័យទទួលចុះឈ្មោះ' },
      title: { en: 'Enquire about Davitra Institute admissions', km: 'សាកសួរព័ត៌មាន និងចុះឈ្មោះចូលរៀននៅវិទ្យាស្ថាន ដាវីត្រា' },
      lead: {
        en: 'Select the level of study and our academic advisors will share enrolment dates, tuition schedules and campus tour times.',
        km: 'ជ្រើសរើសកម្រិតសិក្សាដែលអ្នកចាប់អារម្មណ៍ ក្រុមការងារនឹងផ្តល់ព័ត៌មានអំពីកាលបរិច្ឆេទចុះឈ្មោះ និងតម្លៃសិក្សាច្បាស់លាស់។',
      },
      options: [
        { value: 'nursery', label: { en: 'Nursery & Early Childhood', km: 'ថ្នាក់ទារកដ្ឋាន និងមត្តេយ្យ' } },
        { value: 'k12', label: { en: 'General Education (K1–K12)', km: 'ចំណេះដឹងទូទៅ K1–K12' } },
        { value: 'associate', label: { en: 'Associate Degree Programme', km: 'ថ្នាក់បរិញ្ញាបត្ររង' } },
        { value: 'vocational', label: { en: 'Vocational Training Course', km: 'វគ្គបណ្តុះបណ្តាលវិជ្ជាជីវៈ' } },
      ],
      submitLabel: { en: 'Request Admission Info', km: 'ផ្ញើសំណើព័ត៌មានចុះឈ្មោះ' },
    },
  },

  'koh-slaket-studios': {
    id: 'koh-slaket-studios',
    basePath: '/koh-slaket-studios',
    domain: 'studios.kohslaket.com',
    name: { en: 'Koh Slakèt Studios', km: 'ស្ទូឌីយោ កោះស្លាកែត' },
    subBrand: { en: 'Khmer Film & Storytelling', km: 'ភាពយន្ត និងការនិទានរឿងខ្មែរ' },
    tagline: { en: 'Original Khmer Cinema', km: 'ភាពយន្តខ្មែរដើមប្រកបដោយគុណភាព' },
    logo: logoKohSlaketStudios,
    logoSurface: 'light',
    theme: {
      isDark: false,
      primary: '#481D29',
      primaryDeep: '#481D29',
      accent: '#A67C35',
      accentSoft: '#A67C35',
      accentOnDark: '#E2BE76',
      ctaBg: '#D4AC5E',
      ctaInk: '#272024',
      headerBg: 'rgba(72, 29, 41, 0.96)',
      headerText: '#F7F2E8',
      headerMuted: 'rgba(247, 242, 232, 0.84)',
      headerBorder: 'rgba(166, 124, 53, 0.45)',
      pageBg: '#F7F2E8',
      cardBg: '#FFFFFF',
      altBg: '#EDE4D3',
      ink: '#272024',
      inkMuted: '#52464C',
      border: '#DDD1BC',
      eyebrow: '#7F5A1B',
    },
    nav: [
      { key: 'home', path: '', label: { en: 'Home', km: 'ទំព័រដើម' } },
      { key: 'films', path: '/films', label: { en: 'Feature Films', km: 'ភាពយន្តខ្នាតធំ' } },
      { key: 'production', path: '/production', label: { en: 'Production', km: 'ការផលិត' } },
      { key: 'collaborate', path: '/collaborate', label: { en: 'Collaborate', km: 'សហការផលិត' } },
    ],
    ctaButton: {
      to: '/koh-slaket-studios/collaborate',
      label: { en: 'Partner With Us', km: 'សហការជាមួយយើង' },
    },
    hero: {
      eyebrow: { en: 'Film · Storytelling · Entertainment', km: 'ភាពយន្ត · ការនិទានរឿង · ការកម្សាន្ត' },
      title: {
        en: 'Koh Slakèt Studios',
        km: 'ស្ទូឌីយោ កោះស្លាកែត',
      },
      subtitle: { en: '', km: '' },
      image: '/images/pillar-film-media.jpg',
      primaryAction: { to: '/koh-slaket-studios/films', label: { en: 'Explore Film Slate', km: 'ទស្សនាស្នាដៃភាពយន្ត' } },
      secondaryAction: { to: '/koh-slaket-studios/collaborate', label: { en: 'Production Enquiries', km: 'សាកសួរអំពីការផលិត' } },
    },
    stats: [
      { value: '4K+', label: { en: 'Cinema Production', km: 'ស្តង់ដារភាពយន្តខ្នាតធំ' } },
      { value: 'Khmer', label: { en: 'Original Screenplays', km: 'សាច់រឿងនិពន្ធដើម' } },
      { value: 'Full', label: { en: 'Pre to Post Pipeline', km: 'ផលិតកម្មពេញលេញ' } },
      { value: 'Local', label: { en: 'Cast & Crew Craft', km: 'គាំទ្រសិល្បករខ្មែរ' } },
    ],
    sections: {
      films: {
        imageOnly: true,
        eyebrow: { en: '4.1.1 · Feature Films', km: '៤.១.១ · ភាពយន្តខ្នាតធំ' },
        storyTitle: { en: 'Khmer Cinema', km: 'សិល្បៈភាពយន្តខ្មែរ' },
        title: { en: 'Feature Films', km: 'ភាពយន្តខ្នាតធំ' },
        lead: { en: '', km: '' },
        story: [],
        image: '/images/pillar-film-media.jpg',
        items: [],
      },
      production: {
        imageOnly: true,
        eyebrow: { en: 'Studio Capabilities', km: 'សមត្ថភាពផលិតកម្ម' },
        storyTitle: { en: 'Studio Craft', km: 'សមត្ថភាពផលិតកម្ម' },
        title: { en: 'Studio Production', km: 'សមត្ថភាពផលិតកម្ម' },
        lead: { en: '', km: '' },
        story: [],
        image: '/images/pillar-film-media.jpg',
        items: [],
      },
    },
    formPageKey: 'collaborate',
    form: {
      eyebrow: { en: 'Production Desk', km: 'ផ្នែកសហការផលិតកម្ម' },
      title: { en: 'Collaborate with Koh Slakèt Studios', km: 'ទាក់ទងសហការជាមួយ ស្ទូឌីយោ កោះស្លាកែត' },
      lead: {
        en: 'Reach out for film co-productions, distribution licensing, casting inquiries or location partnerships.',
        km: 'ផ្ញើសំណើសម្រាប់ការសហការផលិតភាពយន្ត ការចែកចាយ ឬគម្រោងសិល្បៈផ្សេងៗ។',
      },
      options: [
        { value: 'copro', label: { en: 'Feature Film Co-Production', km: 'សហការផលិតភាពយន្តខ្នាតធំ' } },
        { value: 'distribution', label: { en: 'Screening & Distribution Licensing', km: 'សិទ្ធិចាក់បញ្ចាំង និងចែកចាយ' } },
        { value: 'talent', label: { en: 'Cast, Crew or Script Submission', km: 'ដាក់សាច់រឿង ឬសហការសិល្បករ' } },
      ],
      submitLabel: { en: 'Send Studio Enquiry', km: 'ផ្ញើសំណើទៅកាន់ស្ទូឌីយោ' },
    },
  },

  'davitra-media': {
    id: 'davitra-media',
    basePath: '/davitra-media',
    domain: 'media.davitra.com',
    name: { en: 'Davitra Media', km: 'ដាវីត្រា មេឌា' },
    subBrand: { en: 'Original Music & Educational Media', km: 'តន្ត្រីដើម និងភាពយន្តអប់រំខ្លីៗ' },
    tagline: { en: 'Music & Meaningful Stories', km: 'តន្ត្រីដើម និងរឿងអប់រំប្រកបដោយគុណតម្លៃ' },
    logo: logoDavitraMedia,
    logoSurface: 'light',
    theme: {
      isDark: false,
      primary: '#a8191d',
      primaryDeep: '#6e0d10',
      accent: '#a8191d',
      accentSoft: '#e09a24',
      accentOnDark: '#f4c95d',
      ctaBg: '#a8191d',
      ctaInk: '#ffffff',
      headerBg: 'rgba(255, 255, 255, 0.96)',
      headerText: '#1e1416',
      headerMuted: '#574246',
      headerBorder: '#ecd6d6',
      pageBg: '#fcf9f8',
      cardBg: '#ffffff',
      altBg: '#f6eceb',
      ink: '#1e1416',
      inkMuted: '#544145',
      border: '#e5d2d2',
      eyebrow: '#a8191d',
    },
    nav: [
      { key: 'home', path: '', label: { en: 'Home', km: 'ទំព័រដើម' } },
      { key: 'music', path: '/music', label: { en: 'Original Music', km: 'តន្ត្រី និងចម្រៀងដើម' } },
      { key: 'education-films', path: '/education-films', label: { en: 'Educational Films', km: 'ភាពយន្តអប់រំខ្លីៗ' } },
      { key: 'booking', path: '/booking', label: { en: 'Studio Booking', km: 'កក់ស្ទូឌីយោ' } },
    ],
    ctaButton: {
      to: '/davitra-media/booking',
      label: { en: 'Book Studio', km: 'កក់សេវាផលិត' },
    },
    hero: {
      eyebrow: { en: 'Music Production · Short Educational Movies', km: 'ការផលិតតន្ត្រី · ភាពយន្តអប់រំខ្លីៗ' },
      title: {
        en: 'Davitra Media',
        km: 'ដាវីត្រា មេឌា',
      },
      subtitle: { en: '', km: '' },
      image: kppGalleries['recording-studios'][0],
      primaryAction: { to: '/davitra-media/music', label: { en: 'Explore Original Music', km: 'ស្តាប់ និងស្វែងយល់ពីតន្ត្រី' } },
      secondaryAction: { to: '/davitra-media/education-films', label: { en: 'Short Educational Films', km: 'ភាពយន្តអប់រំខ្លីៗ' } },
    },
    stats: [
      { value: '100%', label: { en: 'Original Compositions', km: 'បទនិពន្ធខ្មែរដើម' } },
      { value: 'HD', label: { en: 'Educational Short Films', km: 'ភាពយន្តអប់រំខ្លីៗ' } },
      { value: 'Pro', label: { en: 'Recording & Mastering', km: 'ថតសំឡេង និងម៉ាស្ទ័រ' } },
      { value: 'Open', label: { en: 'Artist Collaborations', km: 'សហការជាមួយសិល្បករ' } },
    ],
    sections: {
      music: {
        imageOnly: true,
        eyebrow: { en: '4.2.2 · Recording Studios', km: '៤.២.២ · ស្ទូឌីយោថតសំឡេង' },
        title: { en: 'Recording Studios & Original Music', km: 'ស្ទូឌីយោថតសំឡេង និងតន្ត្រីដើម' },
        lead: { en: '', km: '' },
        image: kppGalleries['recording-studios'][0],
        gallery: kppGalleries['recording-studios'],
        items: [],
      },
      'education-films': {
        imageOnly: true,
        eyebrow: { en: '4.2.1 · Short Educational Movies', km: '៤.២.១ · ភាពយន្តអប់រំខ្លីៗ' },
        title: { en: 'Short Educational Movies', km: 'ភាពយន្តអប់រំខ្លីៗ' },
        lead: { en: '', km: '' },
        image: '/images/business-davitra-media.jpg',
        items: [],
      },
    },
    formPageKey: 'booking',
    form: {
      eyebrow: { en: 'Davitra Media Studio', km: 'ការិយាល័យ ដាវីត្រា មេឌា' },
      title: { en: 'Book music or educational media production', km: 'កក់សេវាផលិតតន្ត្រី ឬភាពយន្តអប់រំខ្លីៗ' },
      lead: {
        en: 'Tell us about your song project, recording session or educational short film idea.',
        km: 'ប្រាប់យើងអំពីគម្រោងបទចម្រៀង ការថតសំឡេង ឬគំនិតភាពយន្តអប់រំខ្លីរបស់អ្នក។',
      },
      options: [
        { value: 'music', label: { en: 'Original Song & Music Production', km: 'ផលិតបទចម្រៀងដើម និងតន្ត្រី' } },
        { value: 'recording', label: { en: 'Studio Recording & Mastering', km: 'កក់បន្ទប់ថតសំឡេង' } },
        { value: 'edu-film', label: { en: 'Short Educational Movie Project', km: 'ផលិតភាពយន្តអប់រំខ្លី' } },
      ],
      submitLabel: { en: 'Send Media Enquiry', km: 'ផ្ញើសំណើផលិតកម្ម' },
    },
  },

  kouprengpret: {
    id: 'kouprengpret',
    basePath: '/kouprengpret',
    externalUrl: 'https://www.kouprengpret.com/',
    domain: 'www.kouprengpret.com',
    name: { en: 'KouPrenGPret', km: 'គូព្រេងព្រឹទ្ធ' },
    subBrand: { en: 'Harmony Development Center', km: 'មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' },
    tagline: { en: 'Preserving Lasting Love · រក្សាស្នេហ៍អមតៈ', km: 'រក្សាស្នេហ៍អមតៈ · សុខដុមរមនា' },
    logo: logoKouprengpret,
    logoSurface: 'light',
    theme: {
      isDark: false,
      primary: '#2d0d19',
      primaryDeep: '#1e0710',
      accent: '#9c5a18',
      accentSoft: '#f0c975',
      accentOnDark: '#f0c975',
      ctaBg: '#f0c975',
      ctaInk: '#1e0710',
      headerBg: 'rgba(30, 7, 16, 0.97)',
      headerText: '#ffffff',
      headerMuted: 'rgba(255, 255, 255, 0.85)',
      headerBorder: 'rgba(240, 201, 117, 0.4)',
      pageBg: '#faf5ed',
      cardBg: '#ffffff',
      altBg: '#f2e8d9',
      ink: '#23151a',
      inkMuted: '#533e45',
      border: '#dfd0bc',
      eyebrow: '#8a5210',
    },
    nav: [
      { key: 'home', path: '', label: { en: 'Home', km: 'ទំព័រដើម' } },
      { key: 'programmes', path: '/programmes', label: { en: 'Couple · Career · Family', km: 'ជីវិតគូ · អាជីព · គ្រួសារ' } },
      { key: 'approach', path: '/approach', label: { en: 'Our Approach', km: 'វិធីសាស្ត្រណែនាំ' } },
      { key: 'register', path: '/register', label: { en: 'Register', km: 'ចុះឈ្មោះចូលរួម' } },
    ],
    contact: {
      address: {
        en: 'Koh Slaket Studios, National Road 1, Phum Dey Eth Koh Phos, Khum Dey Eth, Kien Svay District, Kandal Province, Cambodia',
        km: 'កោះស្លាកែត ស្ទូឌីយោ ផ្លូវជាតិលេខ ១ ភូមិដីឥដ្ឋកោះផុស ឃុំដីឥដ្ឋ ស្រុកកៀនស្វាយ ខេត្តកណ្តាល',
      },
      phone: '+855 12 406 896 / +855 15 516 365',
      email: 'ceo@kouprengpret.com',
      hours: {
        en: 'Monday – Sunday · 08:00 AM – 07:00 PM',
        km: 'ច័ន្ទ – អាទិត្យ · 08:00 AM – 07:00 PM',
      },
    },
    ctaButton: {
      to: '/kouprengpret/register',
      label: { en: 'Register Workshop', km: 'ចុះឈ្មោះសិក្ខាសាលា' },
    },
    hero: {
      eyebrow: { en: 'Couple • Career • Family · Harmony Development Center', km: 'គូជីវិត • អាជីព • គ្រួសារ · មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' },
      title: {
        en: 'Strong Couples, Thriving Careers, Prosperous Families & Harmonious Communities.',
        km: 'ស្វាមីភរិយារឹងមាំ អាជីពរីកចម្រើន គ្រួសាររុងរឿង និងសហគមន៍មានសុខដុមរមនា',
      },
      subtitle: {
        en: 'KouPrenGPret Harmony Development Center (HDC) empowers personal growth, strengthens bonds, and cultivates a life of harmony, balance, and purpose through Couple • Career • Family.',
        km: 'គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC) — កសាងគូជីវិតឥតគណនា លើកស្ទួយអាជីពឆ្នើម និងបង្កើតគ្រួសាររុងរឿង ក្រោមបាវចនា «រៀនជាមួយគ្នា រីកចម្រើនជាមួយគ្នា ដឹកនាំជាមួយគ្នា»។',
      },
      image: '/images/pillar-harmony.jpg',
      primaryAction: { to: '/kouprengpret/programmes', label: { en: 'Explore 3 Core Pillars', km: 'ស្វែងយល់ពីសសរស្តម្ភទាំង ៣' } },
      secondaryAction: { to: '/kouprengpret/register', label: { en: 'Book Consultation', km: 'ចុះឈ្មោះប្រឹក្សា' } },
    },
    stats: [
      { value: '3', label: { en: 'Core Life Pillars', km: 'សសរស្តម្ភជីវិតទាំង ៣' } },
      { value: '5', label: { en: 'Core Service Areas', km: 'សេវាកម្មស្នូលទាំង ៥' } },
      { value: '8', label: { en: 'Pillars of Wellness', km: 'សសរស្តម្ភសុខុមាលភាព ៨' } },
      { value: 'HDC', label: { en: 'Building Harmony', km: 'កសាងភាពសុខដុមរមនា' } },
    ],
    sections: {
      programmes: {
        eyebrow: { en: 'Three Core Pillars of a Harmonious Life', km: 'សសរស្តម្ភសំខាន់ទាំង ៣ នៃជីវិតសុខដុមរមនា' },
        title: { en: 'One Life. Three Dimensions. One Harmony.', km: 'ជីវិតតែមួយ វិមាត្រទាំងបី សុខដុមរមនាតែមួយ' },
        lead: {
          en: 'A harmonious life does not happen by accident. Our lives are interconnected through relationships, work, and family — at HDC, we connect all three dimensions.',
          km: 'ជីវិតដែលមានភាពសុខដុមរមនា មិនមែនកើតឡើងដោយចៃដន្យទេ។ នៅ HDC យើងភ្ជាប់វិមាត្រទាំងបីនេះ ដើម្បីជួយអ្នកមើលឃើញជីវិតកាន់តែទូលំទូលាយ និងធ្វើការផ្លាស់ប្តូរដែលមានអត្ថន័យ។',
        },
        image: '/images/pillar-harmony.jpg',
        items: [
          {
            code: '01',
            title: { en: 'Couple — Nurture Love. Deepen Empathy. Build True Partnership.', km: 'គូជីវិត (Couple) — រក្សាសេចក្តីស្រឡាញ់ ពង្រឹងការយល់ចិត្ត' },
            description: {
              en: 'Premarital preparation, empathetic communication, and constructive conflict resolution — helping couples build relationships founded on deep empathy, mutual respect, and unshakeable trust.',
              km: 'ការត្រៀមលក្ខណៈមុនរៀបការ ការទំនាក់ទំនងប្រកបដោយការយល់ចិត្ត និងការដោះស្រាយបញ្ហា និងវិវាទ ដើម្បីកសាងទំនាក់ទំនងដែលមានការគោរព និងភាពជាដៃគូរឹងមាំ។',
            },
          },
          {
            code: '02',
            title: { en: 'Career — Develop Competency. Find Clear Direction. Thrive with Balance.', km: 'អាជីព (Career) — អភិវឌ្ឍសមត្ថភាព និងរីកចម្រើនដោយតុល្យភាព' },
            description: {
              en: 'Ethical leadership, professional integrity, soft & technical skills training, and executive coaching to design a purposeful, sustainable career path.',
              km: 'ភាពជាអ្នកដឹកនាំ ក្រមសីលធម៌ និងសុចរិតភាព ការបណ្តុះបណ្តាលជំនាញ និងការណែនាំអាជីព ដើម្បីរីកចម្រើនប្រកបដោយគោលបំណង និងចីរភាព។',
            },
          },
          {
            code: '03',
            title: { en: 'Family — Strengthen Families. Create Happy Homes. Nurture Future Generations.', km: 'គ្រួសារ (Family) — ពង្រឹងគ្រួសារ និងបង្កើតផ្ទះមានសុភមង្គល' },
            description: {
              en: 'Positive parenting & child education, harmonious intergenerational family relationships, and strategic family financial management for lasting peace at home.',
              km: 'ការអប់រំកូនចៅដោយវិជ្ជមាន ទំនាក់ទំនងក្នុងគ្រួសាររវាងជំនាន់ និងការគ្រប់គ្រងហិរញ្ញវត្ថុគ្រួសារប្រកបដោយនិរន្តរភាព។',
            },
          },
        ],
      },
      approach: {
        eyebrow: { en: 'Five Core Service Areas', km: 'សេវាកម្មស្នូលទាំង ៥ របស់ HDC' },
        title: { en: 'A sustainable institutional service model creating lasting social impact', km: 'គំរូសេវាកម្មស្នូលប្រកបដោយចីរភាព និងផលប៉ះពាល់សង្គមវិជ្ជមាន' },
        lead: {
          en: 'From confidential coaching and capacity building to ethical matchmaking, recruitment, and community events, every service is designed for meaningful life transformation.',
          km: 'ចាប់ពីការប្រឹក្សាយោបល់ ការអភិវឌ្ឍសមត្ថភាព ការផ្គូផ្គងដៃគូប្រកបដោយក្រមសីលធម៌ រហូតដល់ការជ្រើសរើសធនធានមនុស្ស និងព្រឹត្តិការណ៍សហគមន៍។',
        },
        image: '/images/pillar-harmony.jpg',
        items: [
          {
            code: '01',
            title: { en: 'Coaching & Counselling', km: 'ការប្រឹក្សា និងបង្វឹក (Coaching & Counselling)' },
            description: {
              en: 'Personal coaching, couple counselling, premarital counselling, marital support, and family counselling in a strictly confidential environment.',
              km: 'ការបង្វឹកអភិវឌ្ឍផ្ទាល់ខ្លួន ការប្រឹក្សាជីវិតគូ ការប្រឹក្សាមុនរៀបការ ការគាំទ្រជីវិតអាពាហ៍ពិពាហ៍ និងការប្រឹក្សាគ្រួសារ។',
            },
          },
          {
            code: '02',
            title: { en: 'Capacity Building & Education', km: 'ការអភិវឌ្ឍសមត្ថភាព និងអប់រំ' },
            description: {
              en: 'Life-skills training, mindset development, relationship education, responsible-marriage preparation, parenting education, and professional competency.',
              km: 'ការបណ្តុះបណ្តាលជំនាញជីវិត ផ្នត់គំនិត ការអប់រំទំនាក់ទំនង និងការត្រៀមរៀបការប្រកបដោយការទទួលខុសត្រូវ។',
            },
          },
          {
            code: '03',
            title: { en: 'Recruitment & Talent Development', km: 'ការជ្រើសរើស និងអភិវឌ្ឍធនធានមនុស្ស' },
            description: {
              en: 'Talent identification, competency & career assessment, job matching, workforce development, and employer–candidate connections.',
              km: 'ការស្វែងរកធនធានមនុស្ស ការវាយតម្លៃសមត្ថភាព ការផ្គូផ្គងការងារ និងការតភ្ជាប់និយោជកជាមួយបេក្ខជន។',
            },
          },
          {
            code: '04',
            title: { en: 'Matchmaking & Relationship Preparation', km: 'ការផ្គូផ្គងដៃគូ និងការត្រៀមជីវិតគូ' },
            description: {
              en: 'Ethical partner matching, compatibility assessment, values alignment, and guided courtship preparation for lifelong partnership.',
              km: 'ការផ្គូផ្គងដៃគូប្រកបដោយក្រមសីលធម៌ ការវាយតម្លៃភាពស៊ីសង្វាក់គ្នា និងការតម្រង់ទិសគោលតម្លៃជីវិត។',
            },
          },
          {
            code: '05',
            title: { en: 'Networking & Events', km: 'បណ្តាញទំនាក់ទំនង និងព្រឹត្តិការណ៍' },
            description: {
              en: 'Weddings and marriage-related events, couple & family activities, conferences, business networking, and KouPrenGPret recognition programs.',
              km: 'ពិធីមង្គលការ ការជួបជុំសហគមន៍ សកម្មភាពគូស្នេហ៍ និងគ្រួសារ សន្និសីទ បណ្តាញធុរកិច្ច និងកម្មវិធីលើកសរសើរ។',
            },
          },
        ],
      },
    },
    formPageKey: 'register',
    form: {
      eyebrow: { en: 'Workshop Registration', km: 'ការចុះឈ្មោះចូលរួម' },
      title: { en: 'Register with KouPrenGPret Harmony Center', km: 'ចុះឈ្មោះសិក្ខាសាលា ឬប្រឹក្សានៅគូព្រេងប្រឹទ្ធ' },
      lead: {
        en: 'Choose the programme track that fits you best. All registrations are handled privately and confidentially.',
        km: 'ជ្រើសរើសកម្មវិធីដែលសមស្របនឹងតម្រូវការរបស់អ្នក។ ព័ត៌មានទាំងអស់ត្រូវបានរក្សាជាការសម្ងាត់។',
      },
      options: [
        { value: 'couple', label: { en: 'Couple Harmony Programme', km: 'កម្មវិធីសុខដុមរមនាជីវិតគូ' } },
        { value: 'career', label: { en: 'Career & Personal Growth Coaching', km: 'ការណែនាំអាជីព និងការអភិវឌ្ឍខ្លួន' } },
        { value: 'family', label: { en: 'Family Wellbeing Workshop', km: 'សិក្ខាសាលាសុខដុមរមនាគ្រួសារ' } },
      ],
      submitLabel: { en: 'Submit Registration', km: 'បញ្ជូនការចុះឈ្មោះ' },
    },
  },

  'koh-slaket-wellness': {
    id: 'koh-slaket-wellness',
    basePath: '/koh-slaket-wellness',
    domain: 'wellness.kohslaket.com',
    name: { en: 'Koh Slakèt Wellness', km: 'កោះស្លាកែត សុខុមាលភាព' },
    subBrand: { en: 'A Natural Wellness Sanctuary', km: 'ទីជម្រកសុខុមាលភាពធម្មជាតិ' },
    tagline: { en: 'A Natural Wellness Sanctuary', km: 'ទីជម្រកសុខុមាលភាពធម្មជាតិ' },
    logo: logoWellness,
    logoSurface: 'light',
    theme: {
      isDark: false,
      primary: '#1d3a22',
      primaryDeep: '#132817',
      accent: '#2a5431',
      accentSoft: '#b58940',
      accentOnDark: '#dfc07c',
      ctaBg: '#1d3a22',
      ctaInk: '#ffffff',
      ctaOnDarkBg: '#dfc07c',
      ctaOnDarkInk: '#132817',
      headerBg: 'rgba(255, 255, 255, 0.96)',
      headerText: '#1d3a22',
      headerMuted: '#465a49',
      headerBorder: '#dbe3d8',
      pageBg: '#f8f7f2',
      cardBg: '#ffffff',
      altBg: '#eef2ea',
      ink: '#1a281d',
      inkMuted: '#495a4c',
      border: '#d6dfd2',
      eyebrow: '#916a29',
    },
    nav: [
      { key: 'home', path: '', label: { en: 'Home', km: 'ទំព័រដើម' } },
      { key: 'therapies', path: '/therapies', label: { en: 'Therapies & Spa', km: 'ការព្យាបាល និងស្ប៉ា' } },
      { key: 'retreats', path: '/retreats', label: { en: 'Retreats', km: 'កម្មវិធីសម្រាកស្ដារសុខភាព' } },
      { key: 'book', path: '/book', label: { en: 'Book a Session', km: 'កក់ទុក' } },
    ],
    contact: {
      address: {
        en: 'Koh Slaket Studios, National Road 1, Phum Dey Eth Koh Phos, Khum Dey Eth, Kien Svay District, Kandal Province',
        km: 'កោះស្លាកែត ស្ទូឌីយោ ផ្លូវជាតិលេខ ១ ភូមិដីឥដ្ឋកោះផុស ឃុំដីឥដ្ឋ ស្រុកកៀនស្វាយ ខេត្តកណ្តាល',
      },
      phone: '+855 16 818 424 / +855 96 8888 811',
      hours: {
        en: 'Pool 6 AM–8 PM · Gym 6 AM–9 PM · Massage 9 AM–9 PM',
        km: 'អាងហែលទឹក 6AM–8PM · Gym 6AM–9PM · ម៉ាស្សា 9AM–9PM',
      },
    },
    ctaButton: {
      to: '/koh-slaket-wellness/book',
      label: { en: 'Book Wellness', km: 'កក់សេវាសុខុមាលភាព' },
    },
    hero: {
      eyebrow: { en: 'Wellness for Life · Natural Sanctuary', km: 'សុខុមាលភាពដើម្បីជីវិតដ៏មានតម្លៃ' },
      title: {
        en: 'Promoting a balanced, healthy, happy, and meaningful life.',
        km: 'ការលើកកម្ពស់ការរស់នៅប្រកបដោយតុល្យភាព សុខភាពល្អ សុភមង្គល និងមានអត្ថន័យ',
      },
      subtitle: {
        en: 'Wellness is not simply the absence of illness; it is the presence of balance, happiness, meaningful relationships, professional success, and family harmony — supported by our Freshwater Swimming Pool, Fitness Gym, and Traditional Khmer Massage & Spa.',
        km: 'សុខុមាលភាពមិនមែនគ្រាន់តែជាការគ្មានជំងឺប៉ុណ្ណោះទេ ប៉ុន្តែជាការមានតុល្យភាពក្នុងជីវិត សុភមង្គល និងសុខដុមរមនា — គាំទ្រដោយអាងហែលទឹកធម្មជាតិ ក្លឹបហាត់ប្រាណទំនើប និងសេវាកម្មម៉ាស្សាប្រពៃណីខ្មែរ។',
      },
      image: '/images/pillar-wellness.jpg',
      primaryAction: { to: '/koh-slaket-wellness/therapies', label: { en: 'Explore Wellness Facilities', km: 'មើលសេវាសុខុមាលភាព' } },
      secondaryAction: { to: '/koh-slaket-wellness/book', label: { en: 'Book Wellness Services', km: 'កក់សេវាសុខុមាលភាព' } },
    },
    stats: [
      { value: '8', label: { en: 'Pillars of Wellness', km: 'សសរស្តម្ភសុខុមាលភាព ៨' } },
      { value: '3', label: { en: 'Active Facilities', km: 'សេវាសុខុមាលភាពទាំង ៣' } },
      { value: '6AM–9PM', label: { en: 'Daily Wellness Hours', km: 'ម៉ោងបើកបម្រើប្រចាំថ្ងៃ' } },
      { value: '100%', label: { en: 'Natural Khmer Herbs', km: 'ឱសថធម្មជាតិខ្មែរសុទ្ធ' } },
    ],
    sections: {
      therapies: {
        eyebrow: { en: 'Active Wellness Facilities', km: 'កន្លែង និងសេវាកម្មសុខុមាលភាពជាក់ស្តែង' },
        title: { en: 'Swimming Pool, Fitness Gym & Massage Therapy', km: 'អាងហែលទឹក ក្លឹបហាត់ប្រាណ និងសេវាកម្មម៉ាស្សា-ស្ប៉ា' },
        lead: {
          en: 'Explore our specialized wellness facilities nestled in lush tropical landscaping, designed to restore body, mind, and everyday vitality.',
          km: 'ស្វែងយល់ពីហេដ្ឋារចនាសម្ព័ន្ធសុខុមាលភាពទាំង ៣ ក្រោមម្លប់ធម្មជាតិបៃតង ដែលរចនាឡើងសម្រាប់ស្តារថាមពលផ្លូវកាយ និងផ្លូវចិត្ត។',
        },
        image: kppGalleries['swimming-pool'][0],
        gallery: kppGalleries['wellness'],
        items: [
          {
            code: '2.1.1',
            image: kppGalleries['swimming-pool'][0],
            title: { en: 'Swimming Pool (6:00 AM – 8:00 PM)', km: '១. អាងហែលទឹកបែបធម្មជាតិ (6:00 AM – 8:00 PM)' },
            description: {
              en: 'Olympic-style outdoor freshwater swimming pool nestled in lush tropical greenery with multi-stage pure water filtration and trained lifeguard support.',
              km: 'អាងហែលទឹកកណ្តាលវាលខ្យល់អាកាសបរិសុទ្ធ ទឹកថ្លាឈ្វេង ប្រព័ន្ធចម្រោះកម្រិតខ្ពស់ និងមានអ្នកការពារសុវត្ថិភាពក្រោមម្លប់ឈើត្រឈឹងត្រឈៃ។',
            },
          },
          {
            code: '2.1.2',
            image: kppGalleries['fitness-gym'][0],
            title: { en: 'Fitness Gym (6:00 AM – 9:00 PM)', km: '២. ក្លឹបហាត់ប្រាណ Fitness Gym (6:00 AM – 9:00 PM)' },
            description: {
              en: 'Premium fitness club with modern cardio & strength equipment (treadmills, bikes, free weights), personal wellness coaches, and panoramic poolside glass views.',
              km: 'មជ្ឈមណ្ឌលហាត់ប្រាណបំពាក់ម៉ាស៊ីន Cardio & កម្លាំងទំនើបស្តង់ដារអន្តរជាតិ ម៉ាស៊ីនរត់ ធាក់កង់ ដុំដែក គ្រូបង្វឹកជំនាញ និងបរិយាកាសកញ្ចក់មើលឃើញអាងហែលទឹក។',
            },
          },
          {
            code: '2.1.3',
            image: kppGalleries['massage-spa'][0],
            title: { en: 'Massage & Spa Therapy (9:00 AM – 9:00 PM)', km: '៣. ម៉ាស្សា និងស្ប៉ា (9:00 AM – 9:00 PM)' },
            description: {
              en: 'Traditional Khmer body massage, warm herbal compresses, and restorative aromatherapy using organic essential oils by certified wellness therapists.',
              km: 'ការថែទាំបំប៉នរាងកាយ បន្ធូរអារម្មណ៍តានតឹង តាមក្បួនម៉ាស្សាបុរាណខ្មែរ រុក្ខជាតិធម្មជាតិ និងប្រេងក្រអូបសរីរាង្គ ដោយអ្នកជំនាញវិជ្ជាជីវៈ។',
            },
          },
        ],
      },
      retreats: {
        eyebrow: { en: 'The 8 Pillars of Wellness', km: 'សសរស្តម្ភទាំង ៨ នៃសុខុមាលភាព' },
        title: { en: 'Holistic wellbeing for Healthy People, Great Careers & Harmonious Society', km: 'សុខុមាលភាពគ្រប់ជ្រុងជ្រោយសម្រាប់បុគ្គល គូស្វាមីភរិយា គ្រួសារ និងសង្គម' },
        lead: {
          en: 'Our wellness philosophy integrates physical, mental, emotional, social, relationship, career, family, and environmental dimensions into everyday living.',
          km: 'ទស្សនវិជ្ជាសុខុមាលភាពរបស់យើងរួមបញ្ចូលសសរស្តម្ភទាំង ៨ ដើម្បីកសាងបុគ្គលមានសុខភាពល្អ គូស្វាមីភរិយាមានសុភមង្គល អាជីពជោគជ័យ គ្រួសារកក់ក្តៅ និងសហគមន៍សុខដុមរមនា។',
        },
        image: '/images/pillar-wellness.jpg',
        items: [
          {
            code: '01',
            title: { en: 'Physical & Environmental Wellness', km: 'សុខុមាលភាពរាងកាយ និងបរិស្ថាន' },
            description: {
              en: 'Exercise, nourishing natural dining, freshwater swimming pool, fitness gym, and clean green ecological living at Koh Slakèt.',
              km: 'ការហាត់ប្រាណ អាហារូបត្ថម្ភបែបធម្មជាតិ អាងហែលទឹក ក្លឹបហាត់ប្រាណ និងបរិស្ថានធម្មជាតិបៃតងស្អាតប្រកបដោយចីរភាព។',
            },
          },
          {
            code: '02',
            title: { en: 'Mental & Emotional Wellness', km: 'សុខុមាលភាពផ្លូវចិត្ត និងផ្លូវអារម្មណ៍' },
            description: {
              en: 'Lifelong learning, personal growth seminars, contemplative lakeside spaces, counselling guidance, stress management, and restorative Khmer massage.',
              km: 'ការបណ្តុះគំនិតវិជ្ជមាន ការសិក្សាពេញមួយជីវិត ការប្រឹក្សាផ្លូវចិត្ត ការគ្រប់គ្រងភាពតានតឹង និងការម៉ាស្សាបន្ធូរអារម្មណ៍។',
            },
          },
          {
            code: '03',
            title: { en: 'Social, Relationship, Career & Family Wellness', km: 'សុខុមាលភាពសង្គម គូស្នេហ៍ អាជីព និងគ្រួសារ' },
            description: {
              en: 'Couple & family retreats, premarital guidance, executive leadership balance, and meaningful community connection in harmony.',
              km: 'កម្មវិធីសម្រាកលំហែសម្រាប់គូស្នេហ៍ និងគ្រួសារ តុល្យភាពការងារ-ជីវិត និងការកសាងទំនាក់ទំនងសហគមន៍ដ៏មានតម្លៃ។',
            },
          },
        ],
      },
    },
    formPageKey: 'book',
    form: {
      eyebrow: { en: 'Wellness Reservations', km: 'ការកក់សេវាសុខុមាលភាព' },
      title: { en: 'Book your Koh Slakèt Wellness experience', km: 'កក់បទពិសោធន៍នៅ កោះស្លាកែត សុខុមាលភាព' },
      lead: {
        en: 'Select your preferred facility or retreat — Swimming Pool, Fitness Gym, Massage & Spa Therapy, or Couple & Family Retreats.',
        km: 'ជ្រើសរើសសេវាសុខុមាលភាពដែលអ្នកពេញចិត្ត — អាងហែលទឹក ក្លឹបហាត់ប្រាណ ម៉ាស្សា និងស្ប៉ា ឬកម្មវិធីសម្រាកលំហែ។',
      },
      options: [
        { value: 'swimming-pool', label: { en: 'Swimming Pool Access (6:00 AM – 8:00 PM)', km: 'អាងហែលទឹកបែបធម្មជាតិ (6:00 AM – 8:00 PM)' } },
        { value: 'fitness-gym', label: { en: 'Fitness Gym Membership / Session (6:00 AM – 9:00 PM)', km: 'ក្លឹបហាត់ប្រាណ Fitness Gym (6:00 AM – 9:00 PM)' } },
        { value: 'massage-spa', label: { en: 'Traditional Khmer Massage & Spa (9:00 AM – 9:00 PM)', km: 'សេវាកម្មម៉ាស្សា និងស្ប៉ា (9:00 AM – 9:00 PM)' } },
        { value: 'couple-retreat', label: { en: 'Couple or Family Wellness Retreat', km: 'កម្មវិធីសម្រាកលំហែសម្រាប់គូស្វាមីភរិយា ឬគ្រួសារ' } },
      ],
      submitLabel: { en: 'Request Booking', km: 'ស្នើសុំការកក់' },
    },
  },
}

export const micrositeList = Object.values(microsites)
