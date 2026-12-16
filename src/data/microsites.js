import logoDavitraMedia from '@/assets/images/image1.png'
import logoKouprengpret from '@/assets/images/logo-kouprengpret.jpg'
import logoDavitraInstitute from '@/assets/images/image8.png'
import logoKohSlaketStudios from '@/assets/images/image9.png'
import logoWellness from '@/assets/images/logo-wellness.png'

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
                    path: '/fb/the-shore-cafe#food-menu',
                    label: { en: 'Food', km: 'អាហារ (Food)' },
                  },
                  {
                    key: 'drinks-menu',
                    path: '/fb/the-shore-cafe#drinks-menu',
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
            desc: { en: 'Lakeside cycling, boating & family leisure', km: 'ជិះកង់ ជិះទូក និងសកម្មភាពលំហែគ្រួសារ' },
          },
          {
            key: 'mice',
            path: '/mice',
            label: { en: 'MICE', km: 'កិច្ចប្រជុំ សន្និសីទ និងពិព័រណ៍ (MICE)' },
            desc: { en: 'Conferences, executive retreats & banquets', km: 'សន្និសីទ កិច្ចប្រជុំ និងពិធីជប់លៀងធំៗ' },
          },
          {
            key: 'commercial-photography',
            path: '/commercial-photography',
            label: {
              en: 'Pre-wedding & Commercial Photography',
              km: 'ថតរូប Pre-wedding និងពាណិជ្ជកម្ម',
            },
            desc: {
              en: 'Romantic pre-wedding & editorial resort shoot venues',
              km: 'ទីតាំងថតរូប Pre-wedding ពាណិជ្ជកម្ម និងស្ពតផ្សព្វផ្សាយ',
            },
          },
          {
            key: 'arts-culture',
            path: '/arts-culture',
            label: { en: 'Arts & Culture', km: 'សិល្បៈ និងវប្បធម៌' },
            desc: { en: 'Exhibitions, galleries & Khmer performances', km: 'ពិព័រណ៍សិល្បៈ និងការសម្តែងវប្បធម៌ខ្មែរ' },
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
            desc: { en: 'Traditional Khmer herbal spa & lakeside retreats', km: 'ស្ប៉ាឱសថបុរាណខ្មែរ និងការសម្រាកស្ដារសុខភាព' },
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
            desc: { en: 'Human potential, mentorship & harmony programs', km: 'កម្មវិធីអភិវឌ្ឍន៍សក្តានុពល និងភាពសុខដុមរមនា' },
          },
        ],
      },
    ],
    ctaButton: {
      to: '/koh-slaket/visit',
      label: { en: 'Book / Enquire', km: 'កក់ ឬសាកសួរ' },
    },
    hero: {
      eyebrow: { en: 'Main Flagship Destination', km: 'គោលដៅធំ កោះស្លាកែត' },
      title: {
        en: 'Rest by the water. Gather in harmony.',
        km: 'សម្រាកលំហែនៅមាត់ទឹក រស់នៅប្រកបដោយសុខដុមរមនា',
      },
      subtitle: {
        en: 'Koh Slakèt unites lakeside Khmer hospitality, seasonal riverside dining, quiet wellness restoration, arts & culture, and refined MICE pavilions.',
        km: 'កោះស្លាកែតប្រមូលផ្តុំបដិសណ្ឋារកិច្ចខ្មែរ អាហារដ្ឋានមាត់ទឹក មជ្ឈមណ្ឌលសុខុមាលភាព សិល្បៈវប្បធម៌ និងសាលសន្និសីទប្រណីត។',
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
          en: 'Koh Slakèt Lifestyle Resort unites serene lakeside Khmer timber pavilions, seasonal riverside dining, tranquil water gardens, and refined MICE spaces. Designed around the philosophy of Harmony in Life, the destination invites families, travellers, and event hosts to rest, gather, and celebrate surrounded by calm nature.',
          km: 'រមណីយដ្ឋាន កោះស្លាកែត ប្រមូលផ្តុំសាលាឈើខ្មែរមាត់ទឹក អាហារដ្ឋានប្រចាំរដូវ សួនទឹកធម្មជាតិ និងសាលសន្និសីទប្រណីត។ រចនាឡើងក្រោមទស្សនវិជ្ជា «សុខដុមរមនាក្នុងជីវិត» ដើម្បីស្វាគមន៍គ្រួសារ ភ្ញៀវទេសចរ និងកម្មវិធីផ្សេងៗក្នុងបរិយាកាសស្ងប់ស្ងាត់។',
        },
        to: '/koh-slaket/hospitality-tourism',
      },
      {
        id: 'dining',
        image: '/images/pillar-hospitality.jpg',
        title: {
          en: 'Riverside Dining & Pavilions',
          km: 'អាហារដ្ឋានមាត់ទឹក និងបដិសណ្ឋារកិច្ច',
        },
        description: {
          en: 'Set beside tranquil lotus ponds beneath handcrafted woven lanterns and open timber eaves, our lakeside dining pavilions celebrate seasonal Khmer cuisine and unhurried hospitality. Share a meal by the water with family, friends, or conference guests in warm golden light.',
          km: 'ស្ថិតនៅជាប់ស្រះឈូកដ៏ស្ងប់ស្ងាត់ក្រោមដំបូលឈើ និងចង្កៀងឫស្សីប្រពៃណី អាហារដ្ឋានមាត់ទឹករបស់យើងបម្រើម្ហូបខ្មែរប្រចាំរដូវប្រកបដោយភាពកក់ក្តៅ សម្រាប់ការជួបជុំគ្រួសារ មិត្តភក្តិ និងភ្ញៀវកម្មវិធី។',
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
          en: 'Surrounded by emerald water and swaying bamboo groves, Koh Slakèt Wellness Sanctuary offers traditional Khmer herbal care, restorative bodywork, and guided mindfulness retreats. Take quiet time to pause, breathe, and restore balance for body and mind.',
          km: 'ហ៊ុមព័ទ្ធដោយផ្ទៃទឹកថ្លា និងដើមឫស្សីបៃតង ទីជម្រកសុខុមាលភាព កោះស្លាកែត ផ្តល់សេវាថែទាំដោយឱសថបុរាណខ្មែរ ការម៉ាស្សាសម្រួលសរសៃ និងការសម្រាកលំហែផ្លូវចិត្តដើម្បីស្តារតុល្យភាពជីវិត។',
        },
        to: '/koh-slaket/wellness',
      },
      {
        id: 'courtyard',
        image: '/images/pillar-harmony.jpg',
        title: {
          en: 'Water Courtyard & Cultural Gatherings',
          km: 'ទីធ្លាសួនទឹក និងកម្មវិធីសិល្បៈវប្បធម៌',
        },
        description: {
          en: 'Anchored by a circular timber-and-stone courtyard embracing a living reflection pool and ancient shade trees, our cultural sanctuary hosts intimate arts showcases, mindfulness dialogues, private celebrations, and editorial photography rooted in living Khmer heritage.',
          km: 'ទីធ្លាសាលារាងមូលធ្វើពីឈើ និងថ្មធម្មជាតិ ហ៊ុមព័ទ្ធស្រះទឹក និងដើមឈើធំៗ ជាកន្លែងសម្រាប់រៀបចំការតាំងពិព័រណ៍សិល្បៈ ការសម្តែងវប្បធម៌ខ្មែរ កម្មវិធីជួបជុំ និងការថតរូបពាណិជ្ជកម្មប្រណីត។',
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
        title: { en: 'Six signature experiences at Koh Slakèt Resort', km: 'បទពិសោធន៍ទាំង ៦ នៅរមណីយដ្ឋាន កោះស្លាកែត' },
        lead: {
          en: 'Share a meal by the water, discover local Khmer artisans, or host conferences and celebrations surrounded by tranquil gardens.',
          km: 'ចែករំលែកអាហារនៅមាត់ទឹក ស្វែងយល់ពីសិប្បកម្មខ្មែរ ឬរៀបចំសន្និសីទ និងកម្មវិធីផ្សេងៗកណ្តាលធម្មជាតិ។',
        },
        story: [
          {
            en: 'Set along tranquil lotus waters, Koh Slakèt Resort brings together unhurried Khmer hospitality and seasonal riverside dining. Guests gather in open-air timber pavilions and relaxed cafés crafted for unhurried meals with family and friends.',
            km: 'ស្ថិតនៅជាប់ផ្ទៃទឹកស្រះឈូកដ៏ស្ងប់ស្ងាត់ រមណីយដ្ឋាន កោះស្លាកែត រួមបញ្ចូលបដិសណ្ឋារកិច្ចខ្មែរប្រកបដោយភាពកក់ក្តៅ និងអាហារដ្ឋានមាត់ទឹកដែលបម្រើម្ហូបខ្មែរប្រចាំរដូវ សម្រាប់ការជួបជុំគ្រួសារ និងមិត្តភក្តិ។',
          },
          {
            en: 'Beyond dining, curated boutiques celebrate Cambodian artisans through handwoven silk, fine ceramics, and thoughtful keepsakes, while open green lawns and quiet walking trails invite guests of every generation to enjoy nature at their own pace.',
            km: 'ក្រៅពីអាហារ ហាងទំនិញជ្រើសរើសបង្ហាញពីស្នាដៃសិប្បករខ្មែរមានដូចជា សូត្រខ្មែរ កុលាលភាជន៍ និងវត្ថុអនុស្សាវរីយ៍មានតម្លៃ រួមជាមួយទីធ្លាបៃតង និងផ្លូវដើរកម្សាន្តកណ្តាលធម្មជាតិ។',
          },
          {
            en: 'For organisations and creative teams, refined timber MICE pavilions host meetings, incentives, conferences, and exhibitions with attentive local hospitality tailored to every gathering.',
            km: 'សម្រាប់ស្ថាប័ន និងក្រុមការងារ សាលប្រជុំឈើប្រណីតរបស់យើងត្រៀមទទួលរៀបចំកិច្ចប្រជុំ សន្និសីទ កម្មវិធីលើកទឹកចិត្ត និងពិព័រណ៍ប្រកបដោយស្តង់ដារខ្ពស់ និងសេវាកម្មយកចិត្តទុកដាក់។',
          },
          {
            en: 'Architectural pavilions, lotus water gardens, and warm golden light also serve as an inspiring setting for commercial photography and editorial brand shoots throughout the year.',
            km: 'ស្ថាបត្យកម្មសាលាឈើ សួនទឹកស្រះឈូក និងពន្លឺធម្មជាតិពេលថ្ងៃលិច ក៏ជាទីតាំងដ៏ល្អប្រណីតសម្រាប់ការថតរូបពាណិជ្ជកម្ម និងគម្រោងសិល្បៈផ្សេងៗពេញមួយឆ្នាំ។',
          },
          {
            en: 'Live Khmer performances, cultural showcases, and community exhibitions keep living heritage visible, ensuring every visit feels grounded in warmth, creativity, and shared celebration.',
            km: 'ការសម្តែងសិល្បៈខ្មែរផ្ទាល់ ការតាំងពិព័រណ៍វប្បធម៌ និងកម្មវិធីសហគមន៍ជួយលើកតម្កើងមរតកជាតិ ធ្វើឱ្យដំណើរទស្សនកិច្ចនីមួយៗពោរពេញដោយអត្ថន័យ និងភាពសុខដុមរមនា។',
          },
        ],
        image: '/images/pillar-hospitality.jpg',
        items: [
          {
            code: '1.1',
            id: 'fb',
            to: '/koh-slaket/fb',
            image: '/images/fb-the-shore-cafe.jpg',
            title: {
              en: 'Koh Slaket Lifestyle Resort — Food & Beverage',
              km: 'រមណីយដ្ឋាន កោះស្លាកែត — អាហារ និងភេសជ្ជៈ',
            },
            description: {
              en: 'Six signature restaurants: The Shore Café (Food & Drink Menu), LotusPond, LERTEK, Bokleak, Kampingpouy Ler, and Kampingpouy Krom.',
              km: 'ភោជនីយដ្ឋានទាំង ៦៖ The Shore Café, LotusPond, LERTEK, បុកលាក់ (Bokleak), កំពីងពួយលើ និងកំពីងពួយក្រោម។',
            },
          },
          {
            code: '1.2',
            id: 'retails',
            to: '/koh-slaket/retails',
            image: '/images/pillar-harmony.jpg',
            title: { en: 'Retails', km: 'ហាងលក់ទំនិញ និងសិប្បកម្ម' },
            description: {
              en: 'Featuring C & C Mart and Romdoul Malis Rout — everyday resort essentials, Cambodian crafts, and thoughtful keepsakes.',
              km: 'រួមមាន C & C Mart និង Romdoul Malis Rout សម្រាប់ទំនិញប្រើប្រាស់ សិប្បកម្មខ្មែរ និងវត្ថុអនុស្សាវរីយ៍។',
            },
          },
          {
            code: '1.3',
            id: 'recreation',
            to: '/koh-slaket/recreation',
            image: '/images/hero-koh-slaket.jpg',
            title: { en: 'Recreation', km: 'ការកម្សាន្ត និងលំហែកាយ' },
            description: {
              en: 'Open green lawns, quiet walking trails and family outdoor leisure immersed in nature.',
              km: 'ទីធ្លាបៃតង ផ្លូវដើរកម្សាន្ត និងសកម្មភាពលំហែកាយសម្រាប់គ្រួសារ។',
            },
          },
          {
            code: '1.4',
            id: 'mice',
            to: '/koh-slaket/mice',
            image: '/images/pillar-education.jpg',
            title: { en: 'MICE', km: 'កិច្ចប្រជុំ សន្និសីទ និងពិព័រណ៍ (MICE)' },
            description: {
              en: 'Meetings, incentives, conferences and exhibitions hosted in timber pavilions with attentive Khmer hospitality.',
              km: 'សាលប្រជុំ សន្និសីទ កម្មវិធីលើកទឹកចិត្ត និងពិព័រណ៍ប្រកបដោយស្តង់ដារ។',
            },
          },
          {
            code: '1.5',
            id: 'commercial-photography',
            to: '/koh-slaket/commercial-photography',
            image: '/images/pillar-film-media.jpg',
            title: {
              en: 'Pre-wedding & Commercial Photography',
              km: 'ថតរូប Pre-wedding និងពាណិជ្ជកម្ម',
            },
            description: {
              en: 'Architectural timber pavilions, lotus water gardens and golden natural light for pre-wedding, editorial and brand shoots.',
              km: 'ទីតាំងស្ថាបត្យកម្មប្រណីត សួនទឹក និងទេសភាពធម្មជាតិសម្រាប់ការថតរូប Pre-wedding និងពាណិជ្ជកម្ម។',
            },
          },
          {
            code: '1.6',
            id: 'arts-culture',
            to: '/koh-slaket/arts-culture',
            image: '/images/pillar-wellness.jpg',
            title: { en: 'Arts & Culture', km: 'សិល្បៈ និងវប្បធម៌' },
            description: {
              en: 'Live Khmer performances, cultural showcases and community exhibitions keeping living heritage vibrant.',
              km: 'ការតាំងពិព័រណ៍សិល្បៈ ការសម្តែងវប្បធម៌ខ្មែរ និងកម្មវិធីលើកតម្កើងមរតកជាតិ។',
            },
          },
        ],
      },
      fb: {
        homePreview: false,
        eyebrow: {
          en: '1.1 Koh Slaket Lifestyle Resort · 1.1.1 Food & Beverage',
          km: '១.១ រមណីយដ្ឋាន កោះស្លាកែត · ១.១.១ អាហារ និងភេសជ្ជៈ',
        },
        storyTitle: { en: 'Food & Beverage · Restaurant', km: 'អាហារ និងភេសជ្ជៈ · ភោជនីយដ្ឋាន' },
        title: { en: 'Six dining & café restaurants at Koh Slaket Lifestyle Resort', km: 'ភោជនីយដ្ឋាន និងហាងកាហ្វេទាំង ៦ នៅរមណីយដ្ឋាន កោះស្លាកែត' },
        lead: {
          en: 'From artisan lakeside coffee and serene lotus-pond dining to traditional Khmer comfort dishes across six distinct restaurants.',
          km: 'ចាប់ពីកាហ្វេមាត់ទឹក អាហារដ្ឋានស្រះឈូក រហូតដល់ម្ហូបខ្មែរប្រចាំតំបន់នៅទីតាំងទាំង ៦ របស់កោះស្លាកែត។',
        },
        story: [
          {
            en: 'Dining at Koh Slaket Lifestyle Resort unfolds across six distinct culinary spaces beside tranquil waters and shaded timber pavilions. Whether pausing for morning coffee overlooking the shore or sharing an unhurried family feast beside blooming lotus ponds, every table celebrates fresh Cambodian ingredients and warm Khmer hospitality.',
            km: 'បទពិសោធន៍អាហារនៅរមណីយដ្ឋានកោះស្លាកែតរួមមានទីតាំងទាំង ៦ ដែលមានបរិយាកាសដោយឡែកពីគ្នានៅមាត់ទឹក និងក្រោមម្លប់សាលាឈើ។ មិនថាអ្នកមកផឹកកាហ្វេពេលព្រឹក ឬជួបជុំគ្រួសារនៅមាត់ស្រះឈូក គ្រប់មុខម្ហូបសុទ្ធតែប្រើគ្រឿងផ្សំស្រស់ៗ និងបដិសណ្ឋារកិច្ចខ្មែរដ៏កក់ក្តៅ។',
          },
          {
            en: 'Explore The Shore Café (with its full Food & Drink Menu), LotusPond, LERTEK, Bokleak, Kampingpouy Ler, and Kampingpouy Krom — each offering its own rhythm of gathering and taste.',
            km: 'ស្វែងយល់ពី The Shore Café (ជាមួយម៉ឺនុយអាហារ និងភេសជ្ជៈ), LotusPond, LERTEK, បុកលាក់ (Bokleak), កំពីងពួយលើ (Kampingpouy Ler) និងកំពីងពួយក្រោម (Kampingpouy Krom)។',
          },
        ],
        image: '/images/pillar-hospitality.jpg',
        items: [
          {
            code: '01',
            id: 'the-shore-cafe',
            to: '/koh-slaket/fb/the-shore-cafe',
            image: '/images/fb-the-shore-cafe.jpg',
            title: { en: 'The Shore Café', km: 'The Shore Café' },
            description: {
              en: 'Waterfront specialty coffee, curated Food & Drink Menu (Food & Drinks), and tranquil morning breezes beside the shore.',
              km: 'ហាងកាហ្វេមាត់ទឹកជាមួយម៉ឺនុយអាហារ និងភេសជ្ជៈពិសេស នំដុតថ្មីៗ និងខ្យល់អាកាសបរិសុទ្ធពេលព្រឹក។',
            },
          },
          {
            code: '02',
            id: 'lotuspond-restaurant',
            to: '/koh-slaket/fb/lotuspond-restaurant',
            image: '/images/pillar-hospitality.jpg',
            title: { en: 'LotusPond', km: 'LotusPond' },
            description: {
              en: 'Signature lakeside dining celebrating seasonal Khmer cuisine surrounded by blooming lotus gardens.',
              km: 'ភោជនីយដ្ឋានសំខាន់នៅមាត់ស្រះឈូក ដែលបម្រើម្ហូបខ្មែរប្រចាំរដូវប្រកបដោយឱជារស។',
            },
          },
          {
            code: '03',
            id: 'lertek',
            to: '/koh-slaket/fb/lertek',
            image: '/images/fb-lertek.jpg',
            title: { en: 'LERTEK', km: 'LERTEK' },
            description: {
              en: 'Elevated dining terrace offering panoramic water views, curated refreshments, and sunset gatherings.',
              km: 'ទីតាំងអាហារ និងភេសជ្ជៈលើផ្ទៃទឹក ដែលផ្តល់ទេសភាពថ្ងៃលិចដ៏ស្រស់ស្អាតសម្រាប់ការជួបជុំ។',
            },
          },
          {
            code: '04',
            id: 'bokleak',
            to: '/koh-slaket/fb/bokleak',
            image: '/images/fb-bokleak.jpg',
            title: { en: 'Bokleak', km: 'បុកលាក់ (Bokleak)' },
            description: {
              en: 'Beloved Cambodian pounded salads, bold herbs, and lively street-heritage flavours crafted fresh to order.',
              km: 'មុខម្ហូបបុក និងញាំបែបខ្មែររសជាតិដើមប្រកបដោយជីរ និងគ្រឿងទេសស្រស់ៗធ្វើតាមការកម្ម៉ង់។',
            },
          },
          {
            code: '05',
            id: 'kampingpouy-ler',
            to: '/koh-slaket/fb/kampingpouy-ler',
            image: '/images/fb-kampingpouy-ler.jpg',
            title: { en: 'Kampingpouy Ler', km: 'កំពីងពួយលើ (Kampingpouy Ler)' },
            description: {
              en: 'Upper-terrace Khmer culinary pavilion inspired by regional Battambang flavours and warm family meals.',
              km: 'សាលាម្ហូបខ្មែរផ្នែកខាងលើដែលបំផុសគំនិតពីរសជាតិប្រពៃណី និងការជួបជុំគ្រួសារ។',
            },
          },
          {
            code: '06',
            id: 'kampingpouy-krom',
            to: '/koh-slaket/fb/kampingpouy-krom',
            image: '/images/fb-kampingpouy-krom.jpg',
            title: { en: 'Kampingpouy Krom', km: 'កំពីងពួយក្រោម (Kampingpouy Krom)' },
            description: {
              en: 'Water-edge seating designed for relaxed afternoon dishes, cool drinks, and quiet conversation.',
              km: 'កន្លែងអង្គុយជាប់មាត់ទឹកផ្នែកខាងក្រោមសម្រាប់អាហារពេលរសៀល ភេសជ្ជៈត្រជាក់ និងការសន្ទនាកក់ក្តៅ។',
            },
          },
        ],
      },
      'the-shore-cafe': {
        homePreview: false,
        parentKey: 'fb',
        eyebrow: { en: '1.1.1 Food & Beverage · 01 · The Shore Café', km: '១.១.១ អាហារ និងភេសជ្ជៈ · ០១ · The Shore Café' },
        storyTitle: { en: 'The Shore Café', km: 'The Shore Café' },
        title: { en: 'Waterfront coffee, Food & Drink Menu & morning serenity', km: 'កាហ្វេមាត់ទឹក ម៉ឺនុយអាហារ-ភេសជ្ជៈ និងបរិយាកាសស្ងប់ស្ងាត់' },
        lead: {
          en: 'Handcrafted specialty Drinks, freshly prepared Food and artisan pastries, and tranquil morning breezes beside Koh Slakèt’s calm lakeside shore.',
          km: 'ភេសជ្ជៈពិសេសឆុងថ្មីៗ អាហារ និងនំដុតស្រស់ៗ រួមជាមួយខ្យល់អាកាសបរិសុទ្ធនាពេលព្រឹកនៅជាប់មាត់ទឹកកោះស្លាកែត។',
        },
        story: [
          {
            en: 'Set beneath warm timber eaves at the water’s edge, The Shore Café welcomes early risers, families, and remote creatives to pause with freshly pulled espresso, single-origin pour-overs, and flaky morning pastries baked daily.',
            km: 'ស្ថិតនៅក្រោមដំបូលឈើដ៏កក់ក្តៅជាប់មាត់ទឹក The Shore Café ស្វាគមន៍ភ្ញៀវទេសចរ គ្រួសារ និងអ្នកធ្វើការងារច្នៃប្រឌិតឱ្យមកសម្រាកជាមួយកាហ្វេឆុងថ្មីៗ និងនំដុតប្រចាំថ្ងៃ។',
          },
          {
            en: 'Framed by swaying palms and drifting lotus blossoms across sunlit waters, our Food & Drink Menu pairs comforting breakfast plates and baked treats with signature hot and iced beverages from sunrise into late afternoon.',
            km: 'ហ៊ុមព័ទ្ធដោយដើមឈើបៃតង និងស្រះឈូកក្រោមពន្លឺថ្ងៃពេលព្រឹក ម៉ឺនុយអាហារ និងភេសជ្ជៈរបស់យើងបម្រើអាហារពេលព្រឹក នំដុត និងភេសជ្ជៈក្តៅ-ត្រជាក់ពេញមួយថ្ងៃ។',
          },
        ],
        image: '/images/fb-the-shore-cafe.jpg',
        items: [
          {
            code: '01',
            id: 'food-menu',
            image: '/images/shore-cafe-pastries.jpg',
            title: { en: 'Food — Food & Drink Menu', km: 'អាហារ (Food) — ម៉ឺនុយអាហារ និងភេសជ្ជៈ' },
            description: {
              en: 'Warm croissants, tropical tarts, light café plates, and savoury breakfast pairings fresh from our kitchen.',
              km: 'នំក្រូសង់ក្តៅៗ នំផ្លែឈើស្រស់ អាហារសម្រន់ និងអាហារពេលព្រឹកសម្រាប់ទទួលទានជាមួយកាហ្វេ។',
            },
          },
          {
            code: '02',
            id: 'drinks-menu',
            image: '/images/shore-cafe-coffee.jpg',
            title: { en: 'Drinks — Food & Drink Menu', km: 'ភេសជ្ជៈ (Drinks) — ម៉ឺនុយអាហារ និងភេសជ្ជៈ' },
            description: {
              en: 'Small-batch specialty espresso, single-origin pour-overs, botanical teas, and chilled seasonal signatures.',
              km: 'គ្រាប់កាហ្វេលីងថ្មីៗ កាហ្វេ Espresso, Pour-Over តែធម្មជាតិ និងភេសជ្ជៈត្រជាក់ប្រចាំរដូវ។',
            },
          },
          {
            code: '03',
            image: '/images/shore-cafe-terrace.jpg',
            title: { en: 'Lakeside Open-Air Terrace', km: 'ទីធ្លាអង្គុយមាត់ទឹកបើកទូលាយ' },
            description: {
              en: 'Woven rattan seating and natural timber decks catching soft sunrise reflections.',
              km: 'កៅអីផ្តៅ និងរានហាលឈើមាត់ទឹកដែលទទួលខ្យល់អាកាសបរិសុទ្ធពេញមួយថ្ងៃ។',
            },
          },
          {
            code: '04',
            image: '/images/shore-cafe-corner.jpg',
            title: { en: 'Calm Work & Social Corner', km: 'កន្លែងសន្ទនា និងធ្វើការងារស្ងប់ស្ងាត់' },
            description: {
              en: 'Thoughtfully paced acoustics and shaded views ideal for relaxed meetings or personal focus.',
              km: 'បរិយាកាសស្ងប់ស្ងាត់ ស័ក្តិសមសម្រាប់ការជួបជុំមិត្តភក្តិ ឬការងារឯកជន។',
            },
          },
        ],
      },
      'lotuspond-restaurant': {
        homePreview: false,
        parentKey: 'fb',
        eyebrow: { en: '1.1.1 Food & Beverage · 02 · LotusPond', km: '១.១.១ អាហារ និងភេសជ្ជៈ · ០២ · LotusPond' },
        storyTitle: { en: 'LotusPond', km: 'LotusPond' },
        title: { en: 'Signature Khmer dining by the lotus pond', km: 'ភោជនីយដ្ឋានម្ហូបខ្មែរប្រចាំត្រកូលនៅមាត់ស្រះឈូក' },
        lead: {
          en: 'Celebrating seasonal Cambodian gastronomy, refined presentation, and gracious lakeside hospitality beneath lantern-lit timber pavilions.',
          km: 'លើកតម្កើងម្ហូបខ្មែរប្រចាំរដូវប្រកបដោយឱជារស និងបដិសណ្ឋារកិច្ចកក់ក្តៅក្រោមដំបូលសាលាឈើមាត់ស្រះឈូក។',
        },
        story: [
          {
            en: 'As Koh Slakèt’s flagship culinary venue, LotusPond Restaurant honours Cambodian culinary heritage with locally harvested produce, fragrant herbs, and slow-simmered sauces prepared with refined care.',
            km: 'ក្នុងនាមជាភោជនីយដ្ឋានសំខាន់របស់កោះស្លាកែត LotusPond Restaurant ចម្អិនម្ហូបខ្មែរបុរាណ និងសម័យដោយប្រើបន្លែស្រស់ៗ គ្រឿងទេសធម្មជាតិ និងរសជាតិដើមពិតប្រាកដ។',
          },
          {
            en: 'Open teak pavilions stretch above tranquil blooming lotus ponds, illuminating each evening with soft woven lanterns for intimate dinners, family celebrations, and distinguished executive hosting.',
            km: 'សាលាឈើប្រណីតបើកទូលាយនៅមាត់ស្រះឈូក បំភ្លឺដោយចង្កៀងខ្មែរពេលល្ងាច ធ្វើឱ្យការទទួលទានអាហារជាមួយគ្រួសារ ឬភ្ញៀវពិសេសកាន់តែមានភាពស្និទ្ធស្នាល។',
          },
        ],
        image: '/images/pillar-hospitality.jpg',
        items: [
          {
            code: '01',
            image: '/images/lotuspond-menu.jpg',
            title: { en: 'Seasonal Khmer Heritage Menu', km: 'មុខម្ហូបខ្មែរប្រចាំរដូវ' },
            description: {
              en: 'Signature Khmer curries, grilled river fish, and heirloom dishes plated with elegance.',
              km: 'ម្ហូបខ្មែរប្រពៃណី ត្រីទន្លេអាំង និងសម្លប្រចាំតំបន់រៀបចំយ៉ាងប្រណីត។',
            },
          },
          {
            code: '02',
            image: '/images/lotuspond-pavilion.jpg',
            title: { en: 'Lotus-Pond Pavilion Dining', km: 'អាហារដ្ឋានមាត់ស្រះឈូក' },
            description: {
              en: 'Open timber architecture surrounded by serene water lilies and lush tropical greenery.',
              km: 'ស្ថាបត្យកម្មឈើខ្មែរហ៊ុមព័ទ្ធដោយផ្កាឈូក និងធម្មជាតិបៃតងស្រស់បំព្រង។',
            },
          },
          {
            code: '03',
            image: '/images/lotuspond-feast.jpg',
            title: { en: 'Family & Group Feast Tables', km: 'តុអាហារជួបជុំគ្រួសារ និងក្រុមការងារ' },
            description: {
              en: 'Generous shared courses tailored for milestone family gatherings and visiting delegations.',
              km: 'ឈុតអាហារជួបជុំសម្រាប់គ្រួសារ និងគណៈប្រតិភូប្រកបដោយភាពកក់ក្តៅ។',
            },
          },
          {
            code: '04',
            image: '/images/lotuspond-lanterns.jpg',
            title: { en: 'Evening Lantern Ambience', km: 'បរិយាកាសចង្កៀងភ្លើងពេលល្ងាច' },
            description: {
              en: 'Warm woven pendant lighting mirrored across calm lotus waters after dusk.',
              km: 'ពន្លឺចង្កៀងផ្តៅចាំងឆ្លុះលើផ្ទៃទឹកបង្កើតភាពស្ងប់ស្ងាត់ និងរ៉ូមែនទិកពេលយប់។',
            },
          },
        ],
      },
      lertek: {
        homePreview: false,
        parentKey: 'fb',
        eyebrow: { en: 'F&B · 03 · LERTEK', km: 'អាហារ និងភេសជ្ជៈ · ០៣ · LERTEK' },
        storyTitle: { en: 'LERTEK', km: 'LERTEK' },
        title: { en: 'Elevated over-water terrace & sunset lounge', km: 'សាលាអាហារលើផ្ទៃទឹក និងទេសភាពថ្ងៃលិច' },
        lead: {
          en: 'Poised above open lake waters, LERTEK pairs panoramic golden-hour views with curated small plates and signature refreshments.',
          km: 'ស្ថិតនៅពីលើផ្ទៃទឹកដ៏ល្វឹងល្វើយ LERTEK ផ្តល់ជូនទេសភាពថ្ងៃលិចដ៏អស្ចារ្យ ជាមួយអាហារសម្រន់ និងភេសជ្ជៈពិសេស។',
        },
        story: [
          {
            en: 'Literally rising above the water, LERTEK offers guests an uninterrupted 360-degree perspective across Koh Slakèt’s tranquil lake and sugar-palm horizon—best experienced as twilight settles in warm amber light.',
            km: 'សាងសង់ឡើងនៅលើផ្ទៃទឹកផ្ទាល់ LERTEK ផ្តល់នូវទិដ្ឋភាពបែបប៉ាណូរ៉ាមាជុំវិញបឹងកោះស្លាកែត ជាពិសេសនៅពេលថ្ងៃលិចពណ៌មាស។',
          },
          {
            en: 'Whether hosting sunset conversations, acoustic evenings, or curated tastings, this elevated timber deck blends relaxed sophistication with refreshing lake breezes.',
            km: 'សាលានេះស័ក្តិសមបំផុតសម្រាប់ការជួបជុំពេលល្ងាច កម្មវិធីតន្ត្រីស្រទន់ៗ និងការទទួលទានភេសជ្ជៈក្រោមខ្យល់ជំនោរមាត់បឹង។',
          },
        ],
        image: '/images/fb-lertek.jpg',
        items: [
          {
            code: '01',
            image: '/images/lertek-sunset.jpg',
            title: { en: 'Over-Water Sunset Terrace', km: 'រានហាលលើផ្ទៃទឹកទស្សនាថ្ងៃលិច' },
            description: {
              en: 'Unobstructed lake-level views where golden sky meets tranquil water reflections.',
              km: 'ទេសភាពបើកទូលាយគ្មានដែនកំណត់នៅកណ្តាលផ្ទៃទឹកស្ងប់ស្ងាត់។',
            },
          },
          {
            code: '02',
            image: '/images/lertek-drinks.jpg',
            title: { en: 'Signature Craft Refreshments', km: 'ភេសជ្ជៈ និងអាហារសម្រន់ពិសេស' },
            description: {
              en: 'Botanical infusions, cold-pressed tropical coolers, and shareable grilled platters.',
              km: 'ភេសជ្ជៈរសជាតិធម្មជាតិ និងឈុតអាហារសម្រន់ប្រណីតសម្រាប់ចែករំលែក។',
            },
          },
          {
            code: '03',
            image: '/images/lertek-lanterns.jpg',
            title: { en: 'Woven Lantern Canopy', km: 'ពន្លឺចង្កៀងផ្តៅប្រណីត' },
            description: {
              en: 'Glowing Khmer lantern artistry casting gentle warmth as dusk settles.',
              km: 'ចង្កៀងផ្តៅភ្លឺព្រឹមៗបង្កើតបរិយាកាសកក់ក្តៅ និងទាក់ទាញ។',
            },
          },
          {
            code: '04',
            image: '/images/lertek-gatherings.jpg',
            title: { en: 'Twilight Social Gatherings', km: 'ទីតាំងជួបជុំពេលរសៀល និងល្ងាច' },
            description: {
              en: 'Designed for intimate group celebrations, creative meetups, and relaxed evenings.',
              km: 'រៀបចំឡើងសម្រាប់ការជួបជុំមិត្តភក្តិ ក្រុមការងារ និងកម្មវិធីពិសេសពេលល្ងាច។',
            },
          },
        ],
      },
      'kampingpouy-ler': {
        homePreview: false,
        parentKey: 'fb',
        eyebrow: { en: '1.1.1 Food & Beverage · 05 · Kampingpouy Ler', km: '១.១.១ អាហារ និងភេសជ្ជៈ · ០៥ · កំពីងពួយលើ' },
        storyTitle: { en: 'Kampingpouy Ler', km: 'កំពីងពួយលើ (Kampingpouy Ler)' },
        title: { en: 'Upper-terrace regional Khmer cuisine', km: 'សាលាម្ហូបខ្មែររសជាតិដើមនៅទីតាំងខាងលើ' },
        lead: {
          en: 'An elevated Khmer hardwood pavilion inspired by Battambang culinary traditions, heartfelt family recipes, and lush garden views.',
          km: 'សាលាឈើខ្មែរផ្នែកខាងលើ ដែលរក្សារសជាតិម្ហូបប្រពៃណីខេត្តបាត់ដំបង និងការជួបជុំគ្រួសារដ៏កក់ក្តៅ។',
        },
        story: [
          {
            en: 'Set on the upper garden terrace, Kampingpouy Ler celebrates hearty Cambodian home-style dishes passed down through generations—highlighting roasted spices, sun-ripened produce, and wood-fired depth.',
            km: 'តាំងនៅលើទីធ្លាសួនផ្នែកខាងលើ កំពីងពួយលើផ្តោតលើម្ហូបខ្មែររសជាតិគ្រួសារបែបប្រពៃណីដែលចម្អិនដោយយកចិត្តទុកដាក់ និងគ្រឿងផ្សំធម្មជាតិ។',
          },
          {
            en: 'Surrounded by carved timber eaves and expansive treetop views toward the water, generous teak tables bring multi-generational families together in comfort and authentic Khmer warmth.',
            km: 'ហ៊ុមព័ទ្ធដោយសិល្បៈឈើឆ្លាក់ និងទេសភាពសួនបៃតង តុឈើធំទូលាយស្វាគមន៍សមាជិកគ្រួសារគ្រប់ជំនាន់ឱ្យជួបជុំទទួលទានអាហារយ៉ាងសប្បាយរីករាយ។',
          },
        ],
        image: '/images/fb-kampingpouy-ler.jpg',
        items: [
          {
            code: '01',
            image: '/images/kampingpouy-ler-recipes.jpg',
            title: { en: 'Regional Battambang Recipes', km: 'រសជាតិម្ហូបប្រចាំតំបន់បាត់ដំបង' },
            description: {
              en: 'Traditional slow-cooked dishes, aromatic herbal broths, and authentic regional specialties.',
              km: 'ម្ហូបខ្មែរចម្អិនតាមរូបមន្តប្រពៃណី និងសម្លឈ្ងុយឆ្ងាញ់ប្លែកមាត់។',
            },
          },
          {
            code: '02',
            image: '/images/kampingpouy-ler-pavilion.jpg',
            title: { en: 'Carved Hardwood Pavilion', km: 'សាលាឈើឆ្លាក់បែបប្រពៃណី' },
            description: {
              en: 'Upper-elevation Khmer timber craftsmanship cooled by cross-breezes beneath tall eaves.',
              km: 'ស្ថាបត្យកម្មឈើប្រណីតមានខ្យល់ចេញចូលល្អ និងម្លប់ត្រជាក់ពេញមួយថ្ងៃ។',
            },
          },
          {
            code: '03',
            image: '/images/kampingpouy-ler-platters.jpg',
            title: { en: 'Generous Family Platters', km: 'ឈុតម្ហូបគ្រួសារដ៏សម្បូរបែប' },
            description: {
              en: 'Designed for shared weekend lunches and celebratory meals with loved ones.',
              km: 'រៀបចំជាឈុតអាហារថ្ងៃត្រង់ និងល្ងាចសម្រាប់គ្រួសារទាំងមូល។',
            },
          },
          {
            code: '04',
            image: '/images/kampingpouy-ler-outlook.jpg',
            title: { en: 'Garden & Lake Outlook', km: 'ទិដ្ឋភាពសួនច្បារ និងផ្ទៃបឹង' },
            description: {
              en: 'Peaceful upper views overlooking flowering walkways and calm lakeside pavilions.',
              km: 'ទេសភាពស្ងប់ស្ងាត់មើលពីខាងលើឃើញសួនផ្កា និងផ្ទៃបឹងដ៏ស្រស់ស្អាត។',
            },
          },
        ],
      },
      'kampingpouy-krom': {
        homePreview: false,
        parentKey: 'fb',
        eyebrow: { en: '1.1.1 Food & Beverage · 06 · Kampingpouy Krom', km: '១.១.១ អាហារ និងភេសជ្ជៈ · ០៦ · កំពីងពួយក្រោម' },
        storyTitle: { en: 'Kampingpouy Krom', km: 'កំពីងពួយក្រោម (Kampingpouy Krom)' },
        title: { en: 'Water-edge deck & relaxed afternoon dining', km: 'កន្លែងអង្គុយជាប់មាត់ទឹក និងអាហារពេលរសៀល' },
        lead: {
          en: 'Low lakeside timber decks shaded by bamboo and tropical trees, made for unhurried afternoon dishes, chilled drinks, and close connection.',
          km: 'រានហាលឈើជាប់មាត់ទឹកក្រោមម្លប់ឫស្សី និងដើមឈើត្រជាក់ សម្រាប់អាហារពេលរសៀល ភេសជ្ជៈត្រជាក់ និងការសន្ទនាស្និទ្ធស្នាល។',
        },
        story: [
          {
            en: 'Nestled right beside the water’s edge below the main terrace, Kampingpouy Krom captures the quiet pleasure of lakeside living—where dappled bamboo shade and gentle ripples set an effortless afternoon pace.',
            km: 'ស្ថិតនៅជាប់មាត់ទឹកផ្នែកខាងក្រោម កំពីងពួយក្រោមផ្តល់បរិយាកាសធម្មជាតិជិតស្និទ្ធជាមួយទឹក ក្រោមម្លប់ដើមឫស្សី និងខ្យល់ត្រជាក់ស្រួល។',
          },
          {
            en: 'Guests linger over refreshing coconut and herbal coolers, seasonal fruit platters, and lighter Cambodian comfort plates alongside calm mirror-like reflections.',
            km: 'ភ្ញៀវអាចសម្រាកទទួលទានភេសជ្ជៈត្រជាក់ ផ្លែឈើស្រស់ និងមុខម្ហូបងាយៗបែបខ្មែររួមជាមួយទេសភាពទឹកបឹងដ៏ស្ងប់ស្ងាត់។',
          },
        ],
        image: '/images/fb-kampingpouy-krom.jpg',
        items: [
          {
            code: '01',
            image: '/images/kampingpouy-krom-deck.jpg',
            title: { en: 'Water-Edge Deck Seating', km: 'កន្លែងអង្គុយជាប់ផ្ទៃទឹក' },
            description: {
              en: 'Intimate low timber seating positioned directly alongside tranquil water reflections.',
              km: 'តុអង្គុយឈើជាប់មាត់ទឹកដែលផ្តល់អារម្មណ៍ត្រជាក់ស្រស់ស្រាយ។',
            },
          },
          {
            code: '02',
            image: '/images/kampingpouy-krom-bites.jpg',
            title: { en: 'Relaxed Afternoon Dishes', km: 'អាហារពេលរសៀលស្រាលៗ' },
            description: {
              en: 'Comforting light Khmer plates, savoury skewers, and crispy bites for afternoon sharing.',
              km: 'មុខម្ហូបសម្រន់ពេលរសៀលរសជាតិឈ្ងុយឆ្ងាញ់សម្រាប់ទទួលទានជុំគ្នា។',
            },
          },
          {
            code: '03',
            image: '/images/kampingpouy-krom-drinks.jpg',
            title: { en: 'Chilled Botanical Drinks', km: 'ភេសជ្ជៈធម្មជាតិត្រជាក់ចិត្ត' },
            description: {
              en: 'Fresh coconut, palm-sugar coolers, and tropical citrus blends served ice-cold.',
              km: 'ទឹកដូងស្រស់ ភេសជ្ជៈផ្លែឈើ និងតែធម្មជាតិត្រជាក់ៗ។',
            },
          },
          {
            code: '04',
            image: '/images/kampingpouy-krom-bamboo.jpg',
            title: { en: 'Bamboo-Shaded Tranquility', km: 'ម្លប់ឫស្សី និងភាពស្ងប់ស្ងាត់' },
            description: {
              en: 'Natural foliage shelter ideal for quiet afternoon chats away from city noise.',
              km: 'ជម្រកម្លប់ឈើធម្មជាតិស័ក្តិសមសម្រាប់ការជជែកកម្សាន្តស្ងាត់ជ្រងំ។',
            },
          },
        ],
      },
      bokleak: {
        homePreview: false,
        parentKey: 'fb',
        eyebrow: { en: '1.1.1 Food & Beverage · 04 · Bokleak', km: '១.១.១ អាហារ និងភេសជ្ជៈ · ០៤ · បុកលាក់' },
        storyTitle: { en: 'Bokleak', km: 'បុកលាក់ (Bokleak)' },
        title: { en: 'Lively Cambodian pounded salads & bold herbs', km: 'មុខម្ហូបបុក និងញាំបែបខ្មែររសជាតិដើម' },
        lead: {
          en: 'Celebrating beloved Cambodian mortar-pounded salads, crisp tropical vegetables, roasted peanuts, and smoky grilled pairings crafted fresh to order.',
          km: 'បង្ហាញពីស្នាដៃម្ហូបបុកខ្មែរដ៏ឈ្ងុយឆ្ងាញ់ បន្លែស្រស់ សណ្តែកដីលីង និងសាច់អាំងរសជាតិដើមធ្វើថ្មីៗតាមការកម្ម៉ង់។',
        },
        story: [
          {
            en: 'Named in tribute to Cambodia’s vibrant tradition of mortar-pounded salads, Bokleak pairs crisp green papaya, yardlong beans, lime, garlic, and fragrant local herbs with balanced sweet-tangy-spicy dressings made to order.',
            km: 'បុកលាក់នាំមកនូវរសជាតិដើមនៃមុខម្ហូបបុកខ្មែរដ៏ល្បីល្បាញ ផ្សំពីល្ហុងស្រួយ សណ្តែកគួរ ក្រូចឆ្មារ ជីរ និងគ្រឿងទេសដុតបុកថ្មីៗគ្រប់ចាន។',
          },
          {
            en: 'Alongside freshly pounded salads, guests enjoy smoky charcoal-grilled skewers and rustic street-heritage favourites served in handmade ceramic bowls within our serene resort gardens.',
            km: 'បន្ថែមលើមុខម្ហូបបុក ភ្ញៀវក៏អាចទទួលទានសាច់អាំងឈ្ងុយឆ្ងាញ់ និងម្ហូបប្រពៃណីខ្មែរច្រើនមុខទៀតក្នុងបរិយាកាសសួនច្បារដ៏ស្អាតបាត។',
          },
        ],
        image: '/images/fb-bokleak.jpg',
        items: [
          {
            code: '01',
            image: '/images/bokleak-salad.jpg',
            title: { en: 'Freshly Pounded Khmer Salads', km: 'មុខម្ហូបបុកធ្វើថ្មីៗតាមការកម្ម៉ង់' },
            description: {
              en: 'Traditional green papaya, mango, and crisp seasonal salads pounded fresh in clay mortars.',
              km: 'បុកល្ហុង បុកស្វាយ និងបុកផ្លែឈើស្រួយៗបុកភ្លាមៗតាមកម្រិតហឹរដែលអ្នកចូលចិត្ត។',
            },
          },
          {
            code: '02',
            image: '/images/bokleak-herbs.jpg',
            title: { en: 'Bold Local Herbs & Spices', km: 'ជីរ និងគ្រឿងទេសខ្មែរធម្មជាតិ' },
            description: {
              en: 'Fragrant garden herbs, toasted peanuts, sun-cured lime, and heirloom chilies.',
              km: 'ជីរដាំក្នុងស្រុក សណ្តែកដីលីង ក្រូចឆ្មារ និងគ្រឿងផ្សំស្រស់ស្អាត។',
            },
          },
          {
            code: '03',
            image: '/images/bokleak-grilled.jpg',
            title: { en: 'Grilled Street-Heritage Pairings', km: 'សាច់អាំង និងម្ហូបបន្ទាប់បន្សំ' },
            description: {
              en: 'Smoky marinated skewers, sticky rice, and classic Cambodian accompaniments.',
              km: 'សាច់អាំងរសជាតិខ្មែរ បាយដំណើប និងគ្រឿងក្លែមបែបប្រពៃណី។',
            },
          },
          {
            code: '04',
            image: '/images/bokleak-ceramics.jpg',
            title: { en: 'Handcrafted Resort Dining', km: 'បរិយាកាសអាហារដ្ឋានប្រណីត' },
            description: {
              en: 'Beloved Cambodian flavours elevated with handmade ceramics and attentive garden hospitality.',
              km: 'ម្ហូបប្រចាំតំបន់រៀបចំយ៉ាងស្អាតបាតក្នុងចានសេរ៉ាមិចសិប្បកម្មខ្មែរ។',
            },
          },
        ],
      },
      retails: {
        homePreview: false,
        eyebrow: { en: '1.2 · Retails', km: '១.២ · ហាងលក់ទំនិញ និងសិប្បកម្ម' },
        storyTitle: { en: 'Curated Retails', km: 'ហាងលក់ទំនិញ និងសិប្បកម្ម' },
        title: { en: 'Cambodian craft, silk and keepsakes', km: 'ស្នាដៃសិប្បករខ្មែរ សូត្រ និងវត្ថុអនុស្សាវរីយ៍' },
        lead: {
          en: 'Boutiques celebrating local Cambodian artisans, handwoven textiles, ceramics, and thoughtful heritage gifts.',
          km: 'ហាងទំនិញជ្រើសរើសដែលលើកតម្កើងស្នាដៃសិប្បករខ្មែរ ក្រណាត់សូត្រ កុលាលភាជន៍ និងវត្ថុអនុស្សាវរីយ៍មានតម្លៃ។',
        },
        story: [
          {
            en: 'Koh Slakèt’s retail boutiques bring together independent Cambodian makers, silk weavers, ceramicists, and botanical artisans under one serene roof.',
            km: 'ហាងលក់ទំនិញនៅកោះស្លាកែតប្រមូលផ្តុំស្នាដៃសិប្បករខ្មែរ អ្នកតម្បាញសូត្រ អ្នកផលិតកុលាលភាជន៍ និងផលិតផលធម្មជាតិក្នុងស្រុក។',
          },
          {
            en: 'Every object is selected for enduring quality and cultural authenticity—offering guests meaningful gifts and homewares rooted in local livelihoods.',
            km: 'រាល់ផលិតផលត្រូវបានជ្រើសរើសដោយយកចិត្តទុកដាក់លើគុណភាព និងអត្តសញ្ញាណវប្បធម៌ខ្មែរ ដើម្បីផ្តល់ជាកាដូ និងវត្ថុប្រើប្រាស់ប្រកបដោយតម្លៃ។',
          },
        ],
        image: '/images/pillar-hospitality.jpg',
        items: [
          {
            code: '1.2.1',
            id: 'cc-mart',
            image: '/images/pillar-hospitality.jpg',
            title: { en: 'C & C Mart', km: 'C & C Mart' },
            description: {
              en: 'Convenient resort mart offering fresh daily essentials, snacks, beverages, and thoughtful travel necessities for visitors and families.',
              km: 'ហាងទំនិញទំនើបប្រចាំរមណីយដ្ឋានដែលផ្តល់ជូនគ្រឿងឧបភោគបរិភោគ ភេសជ្ជៈ និងសម្ភារៈប្រើប្រាស់ប្រចាំថ្ងៃ។',
            },
          },
          {
            code: '1.2.2',
            id: 'romdoul-malis-rout',
            image: '/images/pillar-harmony.jpg',
            title: { en: 'Romdoul Malis Rout', km: 'Romdoul Malis Rout' },
            description: {
              en: 'Curated Cambodian boutique showcasing traditional Khmer textiles, artisan crafts, botanical care, and meaningful heritage keepsakes.',
              km: 'ហាងផលិតផលខ្មែរជ្រើសរើសដែលបង្ហាញពីក្រណាត់សូត្រ សិប្បកម្មប្រពៃណី និងវត្ថុអនុស្សាវរីយ៍មានតម្លៃ។',
            },
          },
        ],
      },
      recreation: {
        homePreview: false,
        eyebrow: { en: '1.3 · Recreation', km: '១.៣ · ការកម្សាន្ត និងលំហែកាយ' },
        storyTitle: { en: 'Nature Recreation', km: 'ការកម្សាន្ត និងលំហែកាយ' },
        title: { en: 'Open lawns, trails and lakeside leisure', km: 'ទីធ្លាបៃតង ផ្លូវដើរកម្សាន្ត និងលំហែមាត់ទឹក' },
        lead: {
          en: 'Tranquil green spaces, waterside walkways, and wholesome outdoor activities designed for families and guests of all ages.',
          km: 'ទីធ្លាបៃតងស្ងប់ស្ងាត់ ផ្លូវដើរមាត់ទឹក និងសកម្មភាពកម្សាន្តបែបធម្មជាតិសម្រាប់គ្រួសារគ្រប់វ័យ។',
        },
        story: [
          {
            en: 'Shaded garden pathways, lotus-lined walkways, and expansive lawns invite visitors to slow down, walk together, and breathe deeply in nature.',
            km: 'ផ្លូវដើរក្រោមម្លប់ឈើ សួនច្បារមាត់ទឹក និងទីធ្លាបៃតងធំទូលាយ អញ្ជើញភ្ញៀវឱ្យសម្រាកលំហែ និងដើរកម្សាន្តជាមួយគ្រួសារក្នុងធម្មជាតិបរិសុទ្ធ។',
          },
          {
            en: 'Whether spending a gentle weekend afternoon with children or enjoying sunset breezes by the water, recreation at Koh Slakèt centres on unhurried connection.',
            km: 'មិនថាចំណាយពេលចុងសប្តាហ៍ជាមួយកូនៗ ឬស្រូបយកខ្យល់អាកាសពេលល្ងាចនៅមាត់ទឹក ការកម្សាន្តនៅកោះស្លាកែតផ្តោតលើសុខដុមរមនា និងភាពជិតស្និទ្ធ។',
          },
        ],
        image: '/images/hero-koh-slaket.jpg',
        items: [],
      },
      mice: {
        homePreview: false,
        eyebrow: { en: '1.4 · MICE', km: '១.៤ · កិច្ចប្រជុំ សន្និសីទ និងពិព័រណ៍ (MICE)' },
        storyTitle: { en: 'MICE & Events', km: 'កិច្ចប្រជុំ សន្និសីទ និងពិព័រណ៍' },
        title: { en: 'Meetings, incentives, conferences and exhibitions', km: 'សាលប្រជុំ សន្និសីទ កម្មវិធីលើកទឹកចិត្ត និងពិព័រណ៍' },
        lead: {
          en: 'Refined Khmer timber pavilions and tranquil lakeside grounds tailored for executive meetings, conferences, and cultural exhibitions.',
          km: 'សាលាឈើប្រណីត និងទីធ្លាធម្មជាតិមាត់ទឹកសម្រាប់រៀបចំកិច្ចប្រជុំ សន្និសីទ និងពិព័រណ៍ប្រកបដោយស្តង់ដារខ្ពស់។',
        },
        story: [
          {
            en: 'Our MICE pavilions combine architectural Khmer timber craftsmanship with flexible seating, clear audiovisual support, and attentive hospitality for corporate retreats, conferences, and leadership summits.',
            km: 'សាលប្រជុំ MICE របស់យើងរួមបញ្ចូលស្ថាបត្យកម្មឈើខ្មែរជាមួយបរិក្ខារទំនើប សោតទស្សន៍ច្បាស់លាស់ និងសេវាកម្មបដិសណ្ឋារកិច្ចសម្រាប់សន្និសីទ និងកិច្ចប្រជុំសំខាន់ៗ។',
          },
          {
            en: 'Dedicated dining and wellness breaks allow teams to step directly onto lotus terraces, turning productive workdays into restorative shared experiences.',
            km: 'ការរៀបចំអាហារសម្រន់ និងពេលសម្រាកនៅមាត់ទឹកជួយឱ្យក្រុមការងារទទួលបានថាមពលថ្មី និងផ្លាស់ប្តូរគំនិតប្រកបដោយប្រសិទ្ធភាព។',
          },
        ],
        image: '/images/hero-koh-slaket.jpg',
        items: [],
      },
      'commercial-photography': {
        homePreview: false,
        eyebrow: {
          en: '1.5 · Pre-wedding & Commercial Photography',
          km: '១.៥ · ថតរូប Pre-wedding និងពាណិជ្ជកម្ម',
        },
        storyTitle: {
          en: 'Pre-wedding & Commercial Photography',
          km: 'ថតរូប Pre-wedding និងពាណិជ្ជកម្ម',
        },
        title: {
          en: 'Romantic pre-wedding, timber pavilions and golden-hour backdrops',
          km: 'ទីតាំងថតរូប Pre-wedding ស្ថាបត្យកម្មប្រណីត និងទេសភាពធម្មជាតិ',
        },
        lead: {
          en: 'Serene water reflections, traditional Khmer pavilions, and lush gardens curated for pre-wedding sessions, editorial campaigns, fashion, and brand shoots.',
          km: 'ផ្ទៃទឹកថ្លា សាលាឈើប្រពៃណី និងសួនច្បារបៃតងសម្រាប់ការថតរូប Pre-wedding ម៉ូដ និងយុទ្ធនាការម៉ាកយីហោ។',
        },
        story: [
          {
            en: 'Koh Slakèt offers photographers, production agencies, and brands access to authentic Khmer timber architecture, circular stone courtyards, and serene lotus water gardens.',
            km: 'កោះស្លាកែតផ្តល់ជូនអ្នកថតរូប និងផលិតកម្មនូវទីតាំងស្ថាបត្យកម្មឈើខ្មែរពិតប្រាកដ ទីធ្លារាងមូល និងសួនទឹកស្រះឈូកដ៏ប្រណីត។',
          },
          {
            en: 'Dedicated location coordination ensures smooth scheduling, private staging areas, and optimal natural light throughout morning and golden-hour sessions.',
            km: 'ក្រុមការងារសម្របសម្រួលទីតាំងជួយរៀបចំពេលវេលា កន្លែងត្រៀមខ្លួនឯកជន និងពន្លឺធម្មជាតិដ៏ល្អបំផុតសម្រាប់ការថតគ្រប់ប្រភេទ។',
          },
        ],
        image: '/images/pillar-harmony.jpg',
        items: [],
      },
      'arts-culture': {
        homePreview: false,
        eyebrow: { en: '1.6 · Arts & Culture', km: '១.៦ · សិល្បៈ និងវប្បធម៌' },
        storyTitle: { en: 'Arts & Culture', km: 'សិល្បៈ និងវប្បធម៌' },
        title: { en: 'Celebrating living Khmer heritage and creative expression', km: 'លើកតម្កើងមរតកសិល្បៈ និងវប្បធម៌ខ្មែរ' },
        lead: {
          en: 'Live classical and contemporary Khmer performances, curated art showcases, and community cultural gatherings.',
          km: 'ការសម្តែងសិល្បៈខ្មែរបុរាណ និងសហសម័យ ការតាំងពិព័រណ៍ស្នាដៃ និងកម្មវិធីវប្បធម៌សហគមន៍។',
        },
        story: [
          {
            en: 'Grounded in Khmer cultural pride, Koh Slakèt provides a welcoming stage for traditional musicians, dancers, visual artists, and storytellers across generations.',
            km: 'ដោយឈរលើមោទនភាពវប្បធម៌ខ្មែរ កោះស្លាកែតបង្កើតវេទិកាសម្រាប់សិល្បករតន្ត្រី របាំ វិចិត្រករ និងអ្នកនិទានរឿងខ្មែរគ្រប់ជំនាន់។',
          },
          {
            en: 'Seasonal exhibitions and evening performances in our water courtyard keep living heritage close to families, travellers, and young audiences.',
            km: 'ការតាំងពិព័រណ៍តាមរដូវកាល និងការសម្តែងពេលល្ងាចនៅទីធ្លាសួនទឹកជួយរក្សា និងផ្សព្វផ្សាយមរតកវប្បធម៌ដល់គ្រួសារ ភ្ញៀវទេសចរ និងយុវជន។',
          },
        ],
        image: '/images/pillar-harmony.jpg',
        items: [],
      },
      wellness: {
        homePreview: true,
        eyebrow: { en: '02 · Wellness', km: '២ · សុខុមាលភាព' },
        storyTitle: { en: 'Koh Slakét Wellness', km: 'កោះស្លាកែត សុខុមាលភាព' },
        title: { en: 'Koh Slakèt Wellness Sanctuary', km: 'ទីជម្រកសុខុមាលភាព កោះស្លាកែត' },
        lead: {
          en: 'Take time to rest and recharge in a quiet natural setting uniting traditional Khmer herbal care, restorative therapies and mindful retreats.',
          km: 'ទុកពេលសម្រាក និងបំពេញថាមពលឡើងវិញក្នុងបរិយាកាសធម្មជាតិដ៏ស្ងប់ស្ងាត់ ដោយរួមបញ្ចូលឱសថបុរាណខ្មែរ និងការសម្រាកលំហែផ្លូវចិត្ត។',
        },
        story: [
          {
            en: 'Nestled beside emerald waters and swaying bamboo groves, Koh Slakèt Wellness Sanctuary is a quiet refuge created for unhurried rest, gentle restoration, and everyday wellbeing.',
            km: 'ស្ថិតនៅក្បែរផ្ទៃទឹកថ្លា និងដើមឫស្សីបៃតងដ៏ត្រជាក់ ទីជម្រកសុខុមាលភាព កោះស្លាកែត ត្រូវបានបង្កើតឡើងជាទីកន្លែងស្ងប់ស្ងាត់សម្រាប់ការសម្រាកលំហែ និងការស្តារថាមពលជីវិត។',
          },
          {
            en: 'Rooted in Cambodian wellness heritage, our practitioners offer warm traditional Khmer herbal compresses, botanical steam rituals, and holistic bodywork tailored to ease tension and renew vitality.',
            km: 'ដោយឈរលើមូលដ្ឋាននៃប្រពៃណីថែទាំសុខភាពខ្មែរ អ្នកជំនាញរបស់យើងផ្តល់ការស្អំឱសថបុរាណ ការឆ្ពុងរុក្ខជាតិធម្មជាតិ និងការម៉ាស្សាសម្រួលសរសៃ ដើម្បីកាត់បន្ថយភាពតានតឹង និងបង្កើនថាមពលរាងកាយ។',
          },
          {
            en: 'Open lakeside pavilions welcome guests for guided rest, slow breathing, and mindful quiet away from daily noise, offering space to pause and reconnect with nature.',
            km: 'សាលាស្ងប់ស្ងាត់នៅមាត់ទឹកស្វាគមន៍ភ្ញៀវសម្រាប់ការហ្វឹកហាត់ដង្ហើម សមាធិ និងការសម្រាកផ្លូវចិត្តឆ្ងាយពីភាពអ៊ូអរប្រចាំថ្ងៃ។',
          },
          {
            en: 'Whether visiting for a peaceful afternoon or a multi-day retreat, personalised wellbeing programmes support lasting balance for both individuals and couples.',
            km: 'មិនថាអ្នកមកសម្រាករយៈពេលខ្លី ឬចូលរួមកម្មវិធីថែទាំច្រើនថ្ងៃ កម្មវិធីសុខុមាលភាពផ្ទាល់ខ្លួនរបស់យើងជួយបង្កើតតុល្យភាពផ្លូវកាយ និងផ្លូវចិត្តសម្រាប់បុគ្គល និងគូស្វាមីភរិយា។',
          },
        ],
        image: '/images/pillar-wellness.jpg',
        items: [
          {
            code: '2.1',
            id: 'herbal-care',
            title: { en: 'Traditional Khmer Herbal Care', km: 'ការព្យាបាលដោយឱសថបុរាណខ្មែរ' },
            description: {
              en: 'Warm herbal compresses, botanical steam rituals and holistic bodywork rooted in Cambodian wellness heritage.',
              km: 'ការថែទាំសុខភាពបែបធម្មជាតិ ការស្អំឱសថបុរាណ និងការម៉ាស្សាសម្រួលសរសៃ។',
            },
          },
          {
            code: '2.2',
            id: 'mindfulness',
            title: { en: 'Guided Rest & Mindfulness', km: 'ការសម្រាកលំហែផ្លូវចិត្ត និងសមាធិ' },
            description: {
              en: 'Quiet lakeside pavilions designed for slow breathing, digital detox and unhurried restoration.',
              km: 'សាលាស្ងប់ស្ងាត់មាត់ទឹកសម្រាប់ការហ្វឹកហាត់ដង្ហើម និងការបន្ធូរអារម្មណ៍។',
            },
          },
          {
            code: '2.3',
            id: 'retreats',
            title: { en: 'Personal & Couple Retreats', km: 'កម្មវិធីសម្រាកសម្រាប់បុគ្គល និងគូស្វាមីភរិយា' },
            description: {
              en: 'Tailored half-day and multi-day wellness journeys supporting balance for body and mind.',
              km: 'កម្មវិធីថែទាំសុខុមាលភាពផ្ទាល់ខ្លួនសម្រាប់បុគ្គល និងគូស្វាមីភរិយា។',
            },
          },
        ],
      },
      education: {
        homePreview: true,
        eyebrow: { en: '03 · Education', km: '៣ · ការអប់រំ' },
        storyTitle: { en: 'Davitra Institute', km: 'វិទ្យាស្ថាន ដាវីត្រា' },
        title: { en: 'Davitra Institute — Excellence · Quality · Virtue', km: 'វិទ្យាស្ថាន ដាវីត្រា — ឧត្តមភាព · គុណភាព · គុណធម៌' },
        lead: {
          en: 'Four structured learning pathways from Nursery and K1–K12 general education to Associate Degree and Vocational Training.',
          km: 'កម្មវិធីសិក្សាទាំង ៤ កម្រិត ចាប់ពីថ្នាក់មត្តេយ្យ និងចំណេះដឹងទូទៅ K1–K12 រហូតដល់បរិញ្ញាបត្ររង និងជំនាញវិជ្ជាជីវៈ។',
        },
        story: [
          {
            en: 'Led by Davitra Institute under the guiding motto Excellence · Quality · Virtue, our education pillar nurtures curious, capable learners from early childhood through professional career readiness.',
            km: 'ដឹកនាំដោយ វិទ្យាស្ថាន ដាវីត្រា ក្រោមបាវចនា «ឧត្តមភាព · គុណភាព · គុណធម៌» វិស័យអប់រំរបស់យើងបណ្តុះបណ្តាលអ្នកសិក្សាពីកុមារភាពរហូតដល់អាជីពការងារពិតប្រាកដ។',
          },
          {
            en: 'Our Nursery and K1–K12 general education programmes unite warm pastoral care, strong academic foundations, and Khmer cultural grounding so students grow with confidence and integrity.',
            km: 'កម្មវិធីទារកដ្ឋាន មត្តេយ្យ និងចំណេះដឹងទូទៅ K1–K12 រួមបញ្ចូលការថែទាំកក់ក្តៅ មូលដ្ឋានវិទ្យាសាស្ត្ររឹងមាំ និងតម្លៃវប្បធម៌ខ្មែរ។',
          },
          {
            en: 'For post-secondary students and working adults, Associate Degree pathways deliver applied knowledge designed around modern Cambodian workplaces.',
            km: 'សម្រាប់និស្សិត និងអ្នកសិក្សាពេញវ័យ ថ្នាក់បរិញ្ញាបត្ររងផ្តល់ចំណេះដឹងអនុវត្តជាក់ស្តែងដែលស្របតាមតម្រូវការទីផ្សារការងារកម្ពុជា។',
          },
          {
            en: 'Practical Vocational Training equips graduates with hands-on skills and personal development habits they can apply immediately in sustainable local careers.',
            km: 'ការបណ្តុះបណ្តាលវិជ្ជាជីវៈផ្តល់ជំនាញផ្ទាល់ដៃ និងទម្លាប់អភិវឌ្ឍខ្លួនដែលអាចយកទៅប្រើប្រាស់ភ្លាមៗក្នុងអាជីពប្រកបដោយចីរភាព។',
          },
        ],
        image: '/images/pillar-education.jpg',
        to: '/davitra-institute',
        actionLabel: { en: 'Visit Davitra Institute', km: 'ចូលទៅកាន់ វិទ្យាស្ថាន ដាវីត្រា' },
        items: [
          {
            code: '3.1.1',
            id: 'nursery',
            title: { en: 'Nursery', km: 'ថ្នាក់ទារកដ្ឋាន និងមត្តេយ្យ (Nursery)' },
            description: {
              en: 'Warm, nurturing early childhood care that encourages curiosity, gentle social habits and joyful discovery.',
              km: 'ការថែទាំ និងអប់រំកុមារតូចប្រកបដោយភាពកក់ក្តៅ ដើម្បីបណ្តុះភាពចង់ដឹង និងទម្លាប់ល្អពីក្មេង។',
            },
          },
          {
            code: '3.1.2',
            id: 'k1-k12',
            title: { en: 'K1–K12', km: 'ចំណេះដឹងទូទៅ K1–K12' },
            description: {
              en: 'Structured primary and secondary education balancing strong academic foundations, Khmer cultural grounding and character.',
              km: 'កម្មវិធីសិក្សាបឋម និងមធ្យមសិក្សាដែលរួមបញ្ចូលចំណេះដឹងរឹងមាំ វប្បធម៌ខ្មែរ និងសីលធម៌។',
            },
          },
          {
            code: '3.1.3',
            id: 'associate-degree',
            title: { en: 'Associate Degree', km: 'ថ្នាក់បរិញ្ញាបត្ររង (Associate Degree)' },
            description: {
              en: 'Applied higher-education programmes preparing graduates with career-ready knowledge and practical confidence.',
              km: 'កម្មវិធីឧត្តមសិក្សាជាក់ស្តែងដែលផ្តល់ចំណេះដឹង និងសមត្ថភាពត្រៀមខ្លួនសម្រាប់ទីផ្សារការងារ។',
            },
          },
          {
            code: '3.1.4',
            id: 'vocational-training',
            title: { en: 'Vocational Training', km: 'ការបណ្តុះបណ្តាលវិជ្ជាជីវៈ' },
            description: {
              en: 'Hands-on skills training and personal development courses built for real workplaces and sustainable local careers.',
              km: 'វគ្គបណ្តុះបណ្តាលជំនាញវិជ្ជាជីវៈផ្ទាល់ដៃ និងការអភិវឌ្ឍសមត្ថភាពសម្រាប់អាជីពប្រកបដោយចីរភាព។',
            },
          },
        ],
      },
      'film-media-entertainments': {
        homePreview: true,
        eyebrow: { en: '04 · Film, Media & Entertainments', km: '៤ · ភាពយន្ត ប្រព័ន្ធផ្សព្វផ្សាយ និងកម្សាន្ត' },
        storyTitle: { en: 'Film, Media & Entertainments', km: 'ភាពយន្ត និងកម្សាន្ត' },
        title: { en: 'Koh Slakét Studios & Davitra Media', km: 'ស្ទូឌីយោ កោះស្លាកែត និង ដាវីត្រា មេឌា' },
        lead: {
          en: 'Original Khmer feature movies crafted by Koh Slakét Studios alongside short educational movies and original music by Davitra Media.',
          km: 'ភាពយន្តខ្នាតធំដោយ ស្ទូឌីយោ កោះស្លាកែត រួមជាមួយភាពយន្តអប់រំខ្លីៗ និងតន្ត្រីដើមដោយ ដាវីត្រា មេឌា។',
        },
        story: [
          {
            en: 'Koh Slakèt’s creative pillar unites feature cinema and meaningful educational media through two complementary studios: Koh Slakét Studios and Davitra Media.',
            km: 'វិស័យភាពយន្ត និងប្រព័ន្ធផ្សព្វផ្សាយរបស់កោះស្លាកែត រួមបញ្ចូលការផលិតភាពយន្តខ្នាតធំ និងភាពយន្តអប់រំមានអត្ថន័យ តាមរយៈស្ទូឌីយោទាំងពីរគឺ ស្ទូឌីយោ កោះស្លាកែត និង ដាវីត្រា មេឌា។',
          },
          {
            en: 'Koh Slakét Studios produces original Khmer feature movies—bringing Cambodian writers, directors, cinematographers, and cast together to tell heartfelt stories for audiences at home and abroad.',
            km: 'ស្ទូឌីយោ កោះស្លាកែត ផលិតភាពយន្តខ្នាតធំខ្មែរ ដោយប្រមូលផ្តុំអ្នកនិពន្ធ អ្នកដឹកនាំរឿង អ្នកថតភាពយន្ត និងតារាសម្តែងខ្មែរ ដើម្បីនិទានរឿងរ៉ាវពោរពេញដោយមនោសញ្ចេតនា។',
          },
          {
            en: 'Alongside theatrical cinema, Davitra Media crafts short educational movies and original Khmer songs designed to share practical life skills, culture, and positive values with families and learners.',
            km: 'ទន្ទឹមនឹងនេះ ដាវីត្រា មេឌា ផលិតភាពយន្តអប់រំខ្លីៗ និងបទចម្រៀងខ្មែរដើម ដើម្បីចែករំលែកជំនាញជីវិត វប្បធម៌ និងគុណតម្លៃល្អៗដល់គ្រួសារ និងអ្នកសិក្សា។',
          },
          {
            en: 'Together, both houses nurture emerging local filmmakers, musicians, and storytellers while keeping Cambodian voices vibrant across screen and sound.',
            km: 'ស្ថាប័នទាំងពីររួមគ្នាបណ្តុះទេពកោសល្យយុវជនភាពយន្ត និងសិល្បករតន្ត្រីខ្មែរ ដើម្បីឱ្យសិល្បៈជាតិរស់រវើកគ្រប់ជំនាន់។',
          },
        ],
        image: '/images/pillar-film-media.jpg',
        items: [
          {
            code: '4.1',
            id: 'movies',
            groupId: 'koh-slaket-studios',
            to: '/koh-slaket-studios',
            title: { en: 'Koh Slakét Studios — Movies', km: 'ស្ទូឌីយោ កោះស្លាកែត — ភាពយន្តខ្នាតធំ' },
            description: {
              en: 'Feature films and narrative cinema celebrating Cambodian talent, heritage, and contemporary stories.',
              km: 'ការផលិតភាពយន្តខ្នាតធំ និងសាច់រឿងដែលលើកតម្កើងទេពកោសល្យ និងវប្បធម៌ខ្មែរ។',
            },
          },
          {
            code: '4.2',
            id: 'short-educational-movies',
            groupId: 'davitra-media',
            to: '/davitra-media',
            title: { en: 'Davitra Media — Short Educational Movies', km: 'ដាវីត្រា មេឌា — ភាពយន្តអប់រំខ្លីៗ' },
            description: {
              en: 'Short educational movies, studio recordings, and original Khmer music sharing practical wisdom and inspiration.',
              km: 'ភាពយន្តអប់រំខ្លីៗ ការថតសំឡេង និងចម្រៀងខ្មែរដើមដែលចែករំលែកចំណេះដឹង និងគុណតម្លៃជីវិត។',
            },
          },
        ],
      },
      'harmony-center': {
        homePreview: true,
        eyebrow: { en: '05 · Harmony Center', km: '៥ · មជ្ឈមណ្ឌលសុខដុមរមនា' },
        storyTitle: { en: 'Harmony Center', km: 'មជ្ឈមណ្ឌលសុខដុមរមនា' },
        title: { en: 'KouPrenGPret – Harmony Development Center', km: 'គូព្រេងព្រឹទ្ធ – មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' },
        lead: {
          en: 'Dedicated coaching and relationship programmes supporting Couple, Career, and Family wellbeing.',
          km: 'កម្មវិធីបណ្តុះបណ្តាល និងប្រឹក្សាយោបល់សម្រាប់សុខដុមរមនាជីវិតគូ អាជីព និងគ្រួសារ។',
        },
        story: [
          {
            en: 'At the heart of Koh Slakèt’s human-development mission stands KouPrenGPret – Harmony Development Center, a welcoming space dedicated to helping couples, professionals, and families thrive together.',
            km: 'ជាបេះដូងនៃបេសកកម្មអភិវឌ្ឍមនុស្សរបស់កោះស្លាកែត គូព្រេងព្រឹទ្ធ – មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា ជួយឱ្យគូស្វាមីភរិយា បុគ្គលិកអាជីព និងគ្រួសាររស់នៅប្រកបដោយភាពកក់ក្តៅ និងយល់ចិត្តគ្នា។',
          },
          {
            en: 'Through guided relationship dialogues, couples learn practical ways to listen deeply, navigate differences with respect, and build shared futures grounded in empathy.',
            km: 'តាមរយៈកម្មវិធីសន្ទនាសម្រាប់ជីវិតគូ គូស្វាមីភរិយារៀនសូត្រពីវិធីស្តាប់គ្នា ដោះស្រាយភាពខុសគ្នាដោយការគោរព និងកសាងអនាគតរួមគ្នា។',
          },
          {
            en: 'Applied coaching for Career and Family wellbeing equips individuals with clear communication tools, ethical leadership habits, and trust across generations.',
            km: 'កម្មវិធីបណ្តុះបណ្តាលសម្រាប់អាជីព និងគ្រួសារផ្តល់ជំនាញទំនាក់ទំនងច្បាស់លាស់ ភាពជាអ្នកដឹកនាំប្រកបដោយសីលធម៌ និងទំនុកចិត្តរវាងជំនាន់។',
          },
          {
            en: 'Every workshop turns Harmony in Life from an ideal into practical habits participants apply daily at home and at work.',
            km: 'រាល់សិក្ខាសាលាបម្លែងទស្សនវិជ្ជា «សុខដុមរមនាក្នុងជីវិត» ទៅជាទម្លាប់ជាក់ស្តែងដែលអាចយកទៅអនុវត្តប្រចាំថ្ងៃទាំងនៅផ្ទះ និងកន្លែងការងារ។',
          },
        ],
        image: '/images/pillar-harmony.jpg',
        externalUrl: 'https://www.kouprengpret.com/',
        externalLabel: { en: 'Visit KouPrenGPret', km: 'ចូលទៅកាន់ KouPrenGPret' },
        items: [
          {
            code: '5.1.1',
            id: 'couple-harmony',
            title: { en: 'Couple Harmony', km: 'សុខដុមរមនាជីវិតគូ (Couple)' },
            description: {
              en: 'Guided dialogues and workshops helping couples deepen empathy, communicate clearly and navigate change together.',
              km: 'កម្មវិធីសន្ទនា និងសិក្ខាសាលាដែលជួយគូស្វាមីភរិយាពង្រឹងការយល់ចិត្តគ្នា និងការទំនាក់ទំនងប្រកបដោយសេចក្តីគោរព។',
            },
          },
          {
            code: '5.1.2',
            id: 'career-growth',
            title: { en: 'Career & Personal Growth', km: 'អាជីព និងការអភិវឌ្ឍខ្លួន (Career)' },
            description: {
              en: 'Applied coaching and skill-building programmes supporting purpose, collaboration and ethical leadership at work.',
              km: 'កម្មវិធីបណ្តុះបណ្តាលជំនាញ និងការណែនាំអាជីព ដើម្បីរីកចម្រើនប្រកបដោយតុល្យភាពក្នុងការងារ។',
            },
          },
          {
            code: '5.1.3',
            id: 'family-wellbeing',
            title: { en: 'Family Wellbeing', km: 'សុខដុមរមនាគ្រួសារ (Family)' },
            description: {
              en: 'Practical family sessions that strengthen trust across generations and nurture warm, supportive homes.',
              km: 'សិក្ខាសាលាគ្រួសារដែលជួយពង្រឹងទំនាក់ទំនងរវាងជំនាន់ និងកសាងគ្រួសារប្រកបដោយភាពកក់ក្តៅ។',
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
        en: 'Practical education from Nursery to Career.',
        km: 'ការអប់រំជាក់ស្តែង ពីមត្តេយ្យដល់អាជីពការងារ',
      },
      subtitle: {
        en: 'Davitra Institute offers structured K–12 general education, applied Associate Degree programmes, and hands-on vocational training grounded in Khmer values.',
        km: 'វិទ្យាស្ថាន ដាវីត្រា ផ្តល់ការអប់រំពីកម្រិតមត្តេយ្យដល់ថ្នាក់ទី១២ ថ្នាក់បរិញ្ញាបត្ររង និងការបណ្តុះបណ្តាលជំនាញវិជ្ជាជីវៈប្រកបដោយគុណភាព និងគុណធម៌។',
      },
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
        eyebrow: { en: 'Academic Pathways', km: 'ផ្លូវសិក្សានៅដាវីត្រា' },
        title: { en: 'Four structured pathways for lifelong learning', km: 'កម្មវិធីសិក្សាទាំង ៤ កម្រិតនៅវិទ្យាស្ថាន ដាវីត្រា' },
        lead: {
          en: 'Build practical skills you can use at work and in everyday life — from gentle early childhood care to career-ready vocational qualifications.',
          km: 'កសាងជំនាញជាក់ស្តែងដែលអាចយកទៅប្រើក្នុងការងារ និងជីវិតប្រចាំថ្ងៃ ពីកុមារភាពរហូតដល់ជំនាញវិជ្ជាជីវៈ។',
        },
        image: '/images/pillar-education.jpg',
        items: [
          {
            code: '3.1.1',
            title: { en: 'Nursery & Early Childhood', km: 'ថ្នាក់ទារកដ្ឋាន និងមត្តេយ្យ (Nursery)' },
            description: {
              en: 'Warm, nurturing early childhood care that encourages curiosity, gentle social habits and joyful discovery.',
              km: 'ការថែទាំ និងអប់រំកុមារតូចប្រកបដោយភាពកក់ក្តៅ ដើម្បីបណ្តុះភាពចង់ដឹង និងទម្លាប់ល្អពីក្មេង។',
            },
          },
          {
            code: '3.1.2',
            title: { en: 'General Education (K1–K12)', km: 'ចំណេះដឹងទូទៅ K1–K12' },
            description: {
              en: 'Primary and secondary education balancing strong academic foundations, Khmer cultural grounding and character.',
              km: 'កម្មវិធីសិក្សាបឋម និងមធ្យមសិក្សាដែលរួមបញ្ចូលចំណេះដឹងរឹងមាំ វប្បធម៌ខ្មែរ និងសីលធម៌។',
            },
          },
          {
            code: '3.1.3',
            title: { en: 'Associate Degree Programmes', km: 'ថ្នាក់បរិញ្ញាបត្ររង (Associate Degree)' },
            description: {
              en: 'Applied higher-education programmes preparing graduates with career-ready knowledge and practical confidence.',
              km: 'កម្មវិធីឧត្តមសិក្សាជាក់ស្តែងដែលផ្តល់ចំណេះដឹង និងសមត្ថភាពត្រៀមខ្លួនសម្រាប់ទីផ្សារការងារ។',
            },
          },
          {
            code: '3.1.4',
            title: { en: 'Vocational Training', km: 'ការបណ្តុះបណ្តាលវិជ្ជាជីវៈ' },
            description: {
              en: 'Hands-on skills training and personal development courses built for real workplaces and sustainable local careers.',
              km: 'វគ្គបណ្តុះបណ្តាលជំនាញវិជ្ជាជីវៈផ្ទាល់ដៃ និងការអភិវឌ្ឍសមត្ថភាពសម្រាប់អាជីពប្រកបដោយចីរភាព។',
            },
          },
        ],
      },
      campus: {
        eyebrow: { en: 'Our Guiding Motto', km: 'បាវចនារបស់វិទ្យាស្ថាន' },
        title: { en: 'Grounded in Excellence, Quality and Virtue', km: 'ឈរលើគុណតម្លៃ ឧត្តមភាព គុណភាព និងគុណធម៌' },
        lead: {
          en: 'Programme availability, qualification details and enrolment dates are confirmed directly with the Davitra Institute admissions office.',
          km: 'ព័ត៌មានលម្អិតអំពីកម្មវិធីសិក្សា សញ្ញាបត្រ និងកាលបរិច្ឆេទចុះឈ្មោះ សូមបញ្ជាក់ផ្ទាល់ជាមួយការិយាល័យសិក្សាវិទ្យាស្ថាន ដាវីត្រា។',
        },
        image: '/images/pillar-education.jpg',
        items: [
          {
            code: '01',
            title: { en: 'Excellence', km: 'ឧត្តមភាព (Excellence)' },
            description: {
              en: 'Clear learning benchmarks, supportive mentors and practical projects that help every learner reach their potential.',
              km: 'ស្តង់ដារសិក្សាច្បាស់លាស់ គ្រូបង្រៀនយកចិត្តទុកដាក់ និងគម្រោងអនុវត្តជាក់ស្តែង។',
            },
          },
          {
            code: '02',
            title: { en: 'Quality', km: 'គុណភាព (Quality)' },
            description: {
              en: 'Structured curriculum designed for modern Cambodian workplaces and continuous personal development.',
              km: 'កម្មវិធីសិក្សារចនាឡើងស្របតាមតម្រូវការទីផ្សារការងារកម្ពុជា និងការរីកចម្រើនផ្ទាល់ខ្លួន។',
            },
          },
          {
            code: '03',
            title: { en: 'Virtue', km: 'គុណធម៌ (Virtue)' },
            description: {
              en: 'Respectful conduct, integrity and Khmer cultural pride woven into everyday campus life.',
              km: 'សីលធម៌ល្អ សុចរិតភាព និងមោទនភាពវប្បធម៌ខ្មែរក្នុងជីវិតសិក្សាប្រចាំថ្ងៃ។',
            },
          },
        ],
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
        en: 'Original Khmer stories crafted for the big screen.',
        km: 'ភាពយន្ត និងរឿងរ៉ាវខ្មែរដើម សម្រាប់ទស្សនិកជនជាតិ និងអន្តរជាតិ',
      },
      subtitle: {
        en: 'Koh Slakèt Studios develops feature films and screen storytelling that keep Cambodian talent, contemporary life and cultural heritage visible.',
        km: 'ស្ទូឌីយោ កោះស្លាកែត ផលិតភាពយន្តខ្នាតធំ និងសាច់រឿងដែលលើកតម្កើងទេពកោសល្យ សិល្បករ និងប្រពៃណីវប្បធម៌ខ្មែរ។',
      },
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
        eyebrow: { en: '4.1.1 · Feature Films', km: '៤.១.១ · ភាពយន្តខ្នាតធំ' },
        storyTitle: { en: 'Khmer Cinema', km: 'សិល្បៈភាពយន្តខ្មែរ' },
        title: { en: 'Cinematic storytelling rooted in Cambodia', km: 'សិល្បៈភាពយន្តដែលឆ្លុះបញ្ចាំងពីជីវិត និងវប្បធម៌ខ្មែរ' },
        lead: {
          en: 'Enjoy original Khmer stories crafted with care for theatrical audiences at home and international festivals abroad.',
          km: 'រីករាយនឹងភាពយន្ត និងរឿងរ៉ាវខ្មែរដែលផលិតឡើងដោយយកចិត្តទុកដាក់ និងគោរពតម្លៃវប្បធម៌។',
        },
        story: [
          {
            en: 'Koh Slakèt Studios crafts narrative feature cinema rooted in authentic Cambodian life, blending heartfelt human drama with refined visual cinematography.',
            km: 'ស្ទូឌីយោ កោះស្លាកែត ផលិតភាពយន្តខ្នាតធំដែលឆ្លុះបញ្ចាំងពីជីវភាពពិតរបស់ប្រជាជនកម្ពុជា ដោយរួមបញ្ចូលសាច់រឿងមនោសញ្ចេតនាជ្រាលជ្រៅ និងគុណភាពរូបភាពស្តង់ដារខ្ពស់។',
          },
          {
            en: 'Inside our writers room, Cambodian authors, historians, and directors collaborate closely to develop original screenplays that honour Khmer values while speaking to contemporary audiences.',
            km: 'នៅក្នុងក្រុមនិពន្ធ អ្នកនិពន្ធ អ្នកប្រវត្តិសាស្ត្រ និងអ្នកដឹកនាំរឿងខ្មែរសហការគ្នាយ៉ាងជិតស្និទ្ធ ដើម្បីបង្កើតសាច់រឿងដើមថ្មីៗដែលគោរពតម្លៃវប្បធម៌ខ្មែរ និងទាក់ទាញទស្សនិកជនសម័យថ្មី។',
          },
          {
            en: 'Every production places cultural care at its core—from period detail and natural Cambodian landscapes to original soundscapes and expressive local performances.',
            km: 'រាល់ការផលិតតែងផ្តល់អាទិភាពលើភាពត្រឹមត្រូវនៃវប្បធម៌ ចាប់ពីការរៀបចំឈុតឆាក ទេសភាពធម្មជាតិខ្មែរ រហូតដល់សំឡេង និងការសម្តែងប្រកបដោយវិជ្ជាជីវៈ។',
          },
          {
            en: 'Through theatrical premieres, community film nights, and international festival partnerships, we bring original Khmer cinema to audiences both at home and abroad.',
            km: 'តាមរយៈការសម្ពោធចាក់បញ្ចាំងក្នុងរោងភាពយន្ត កម្មវិធីសហគមន៍ និងដៃគូមហោស្រពអន្តរជាតិ យើងនាំយកស្នាដៃភាពយន្តខ្មែរទៅកាន់ទស្សនិកជនទូទាំងប្រទេស និងលើឆាកអន្តរជាតិ។',
          },
        ],
        image: '/images/pillar-film-media.jpg',
        items: [
          {
            code: '01',
            title: { en: 'Feature Movies', km: 'ភាពយន្តខ្នាតធំ (Movies)' },
            description: {
              en: 'Narrative cinema blending heartfelt human drama, Khmer cultural authenticity and refined visual cinematography.',
              km: 'ការផលិតភាពយន្តខ្នាតធំដែលបង្ហាញពីសាច់រឿងមនោសញ្ចេតនា វប្បធម៌ និងគុណភាពរូបភាពខ្ពស់។',
            },
          },
          {
            code: '02',
            title: { en: 'Original Screenplay Development', km: 'ការអភិវឌ្ឍសាច់រឿង និងបទនិពន្ធដើម' },
            description: {
              en: 'Writers room collaborating with Cambodian authors, historians and directors to bring fresh scripts to life.',
              km: 'ក្រុមអ្នកនិពន្ធសហការជាមួយអ្នកដឹកនាំរឿងខ្មែរ ដើម្បីបង្កើតសាច់រឿងថ្មីៗប្រកបដោយគុណតម្លៃ។',
            },
          },
          {
            code: '03',
            title: { en: 'Theatrical & Cultural Screenings', km: 'ការចាក់បញ្ចាំងភាពយន្ត និងពិព័រណ៍សិល្បៈ' },
            description: {
              en: 'Premieres, community film nights and distribution partnerships connecting audiences with Khmer cinema.',
              km: 'កម្មវិធីសម្ពោធភាពយន្ត និងការចែកចាយស្នាដៃទៅកាន់ទស្សនិកជនទូទាំងប្រទេស និងអន្តរជាតិ។',
            },
          },
        ],
      },
      production: {
        eyebrow: { en: 'Studio Capabilities', km: 'សមត្ថភាពផលិតកម្ម' },
        storyTitle: { en: 'Studio Craft', km: 'សមត្ថភាពផលិតកម្ម' },
        title: { en: 'Built for directors, producers and creative partners', km: 'ត្រៀមខ្លួនសម្រាប់អ្នកដឹកនាំរឿង និងដៃគូផលិតកម្ម' },
        lead: {
          en: 'From location scouting across Koh Slakèt landscapes to full post-production finishing, our studio team partners on ambitious screen projects.',
          km: 'ចាប់ពីការរៀបចំទីតាំងថត ការផលិត រហូតដល់ការកាត់តបញ្ចប់ ក្រុមការងារយើងត្រៀមសហការលើគម្រោងភាពយន្តគ្រប់ខ្នាត។',
        },
        story: [
          {
            en: 'From early script development and location scouting across Koh Slakèt’s tranquil landscapes to full post-production finishing, our studio supports screen projects from concept to premiere.',
            km: 'ចាប់ពីការអភិវឌ្ឍសាច់រឿងដំបូង ការជ្រើសរើសទីតាំងថតដ៏សម្បូរបែបនៅកោះស្លាកែត រហូតដល់ការកាត់តបញ្ចប់ ស្ទូឌីយោរបស់យើងគាំទ្រគម្រោងភាពយន្តគ្រប់ដំណាក់កាល។',
          },
          {
            en: 'We welcome transparent co-production partnerships, joint film financing, and local line production for domestic and regional releases seeking dependable execution in Cambodia.',
            km: 'យើងស្វាគមន៍កិច្ចសហការផលិតភាពយន្តប្រកបដោយតម្លាភាព ការវិនិយោគរួម និងសេវាផលិតកម្មក្នុងស្រុកសម្រាប់គម្រោងថ្នាក់ជាតិ និងតំបន់។',
          },
          {
            en: 'Our dedicated crew brings together experienced Khmer directors of photography, lighting specialists, and production designers committed to cinema-grade craft.',
            km: 'ក្រុមការងាររបស់យើងប្រមូលផ្តុំដោយអ្នកដឹកនាំរូបភាព អ្នកបច្ចេកទេសភ្លើង និងអ្នករចនាឈុតឆាកខ្មែរដែលមានបទពិសោធន៍ខ្ពស់ក្នុងវិស័យភាពយន្ត។',
          },
          {
            en: 'Equally important, Koh Slakèt Studios nurtures emerging Cambodian actors, editors, and young filmmakers with sustainable creative opportunities across every project.',
            km: 'ទន្ទឹមនឹងនេះ ស្ទូឌីយោ កោះស្លាកែត ក៏បណ្តុះបណ្តាល និងផ្តល់ឱកាសការងារប្រកបដោយចីរភាពដល់តារាសម្តែង អ្នកកាត់ត និងយុវជនភាពយន្តខ្មែរជំនាន់ក្រោយផងដែរ។',
          },
        ],
        image: '/images/pillar-film-media.jpg',
        items: [
          {
            code: 'A',
            title: { en: 'Co-Production Partnerships', km: 'កិច្ចសហការផលិតភាពយន្ត' },
            description: {
              en: 'Joint film financing, local line production and creative collaboration for domestic and regional releases.',
              km: 'សហការផលិតភាពយន្តជាមួយដៃគូក្នុងស្រុក និងតំបន់ប្រកបដោយតម្លាភាព និងវិជ្ជាជីវៈ។',
            },
          },
          {
            code: 'B',
            title: { en: 'Directing & Cinematography', km: 'ការដឹកនាំរឿង និងថតភាពយន្ត' },
            description: {
              en: 'Experienced Khmer directors of photography, lighting crews and production design teams.',
              km: 'ក្រុមអ្នកថតភាពយន្ត ភ្លើង និងការរចនាឈុតឆាកប្រកបដោយបទពិសោធន៍។',
            },
          },
          {
            code: 'C',
            title: { en: 'Talent & Creative Incubation', km: 'ការបណ្តុះទេពកោសល្យសិល្បករ' },
            description: {
              en: 'Creating sustainable opportunities for emerging Cambodian actors, editors and filmmakers.',
              km: 'បង្កើតឱកាសការងារ និងការអភិវឌ្ឍជំនាញសម្រាប់តារាសម្តែង និងយុវជនភាពយន្តខ្មែរ។',
            },
          },
        ],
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
        en: 'Original Khmer music and short films that inspire.',
        km: 'ចម្រៀងខ្មែរដើម និងភាពយន្តអប់រំខ្លីៗ ដែលបំផុសគំនិតល្អៗ',
      },
      subtitle: {
        en: 'Davitra Media produces original Khmer songs, professional studio recordings, and accessible short educational movies crafted for families and learners.',
        km: 'ដាវីត្រា មេឌា ផលិតបទចម្រៀងខ្មែរដើម សេវាថតសំឡេងស្តង់ដារ និងភាពយន្តអប់រំខ្លីៗសម្រាប់គ្រួសារ និងអ្នកសិក្សា។',
      },
      image: '/images/business-davitra-media.jpg',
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
        eyebrow: { en: '4.2.2 · Music Studio', km: '៤.២.២ · ការផលិតតន្ត្រី' },
        title: { en: 'Original songs, arrangements and studio recording', km: 'ការនិពន្ធបទចម្រៀងដើម ការលេងភ្លេង និងការថតសំឡេង' },
        lead: {
          en: 'Celebrating local Cambodian vocalists, songwriters and musicians with warm acoustic and contemporary studio production.',
          km: 'លើកតម្កើងសិល្បករ អ្នកនិពន្ធ និងតន្ត្រីករខ្មែរជាមួយការផលិតសំឡេងប្រកបដោយគុណភាព និងអត្តសញ្ញាណខ្មែរ។',
        },
        image: '/images/business-davitra-media.jpg',
        items: [
          {
            code: 'M1',
            title: { en: 'Original Song Composition', km: 'ការនិពន្ធទំនុកច្រៀង និងបទភ្លេងដើម' },
            description: {
              en: 'Melodies and lyrics rooted in Khmer emotion, storytelling and modern listening appeal.',
              km: 'ការនិពន្ធបទចម្រៀងថ្មីៗដែលមានអត្ថន័យជ្រាលជ្រៅ និងសមស្របតាមសម័យកាល។',
            },
          },
          {
            code: 'M2',
            title: { en: 'Vocal Recording & Mastering', km: 'ការថតសំឡេង និងកាត់តសំឡេង' },
            description: {
              en: 'Dedicated acoustic recording suites for solo artists, ensembles, film scores and voiceovers.',
              km: 'បន្ទប់ថតសំឡេងស្តង់ដារសម្រាប់អ្នកចម្រៀង តន្ត្រីភាពយន្ត និងការបញ្ចូលសំឡេង។',
            },
          },
          {
            code: 'M3',
            title: { en: 'Artist Production Partnerships', km: 'គាំទ្រ និងសហការជាមួយសិល្បករ' },
            description: {
              en: 'Supporting local Cambodian singers and instrumentalists from arrangement to release.',
              km: 'សហការជាមួយសិល្បករក្នុងស្រុកចាប់ពីការរៀបចំបទរហូតដល់ការផ្សព្វផ្សាយ។',
            },
          },
        ],
      },
      'education-films': {
        eyebrow: { en: '4.2.1 · Short Educational Movies', km: '៤.២.១ · ភាពយន្តអប់រំខ្លីៗ' },
        title: { en: 'Short films sharing life skills, culture and values', km: 'ភាពយន្តខ្លីចែករំលែកជំនាញជីវិត សីលធម៌ និងវប្បធម៌ខ្មែរ' },
        lead: {
          en: 'Accessible, engaging short movies created for families, students and everyday learners across Cambodia.',
          km: 'ភាពយន្តខ្លីងាយយល់ និងមានប្រយោជន៍សម្រាប់គ្រួសារ សិស្សានុសិស្ស និងអ្នកសិក្សាទូទៅ។',
        },
        image: '/images/business-davitra-media.jpg',
        items: [
          {
            code: 'E1',
            title: { en: 'Everyday Life Skills Series', km: 'រឿងខ្លីអំពីជំនាញជីវិតប្រចាំថ្ងៃ' },
            description: {
              en: 'Practical stories illustrating communication, empathy, personal growth and healthy habits.',
              km: 'សាច់រឿងជាក់ស្តែងអំពីការទំនាក់ទំនង ការយល់ចិត្តគ្នា និងទម្លាប់រស់នៅល្អ។',
            },
          },
          {
            code: 'E2',
            title: { en: 'Khmer Heritage & Values', km: 'វប្បធម៌ និងសីលធម៌ខ្មែរ' },
            description: {
              en: 'Bite-sized visual narratives passing down Cambodian customs and proverbs to younger generations.',
              km: 'រឿងខ្លីលើកតម្កើងប្រពៃណី ទំនៀមទម្លាប់ និងសុភាសិតខ្មែរដល់ក្មេងជំនាន់ក្រោយ។',
            },
          },
          {
            code: 'E3',
            title: { en: 'Custom Institutional Media', km: 'ការផលិតវីដេអូអប់រំសម្រាប់ស្ថាប័ន' },
            description: {
              en: 'Educational video series produced for schools, community organisations and purpose-driven brands.',
              km: 'ផលិតវីដេអូអប់រំសម្រាប់សាលារៀន អង្គការសហគមន៍ និងស្ថាប័នដៃគូ។',
            },
          },
        ],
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
    ctaButton: {
      to: '/kouprengpret/register',
      label: { en: 'Register Workshop', km: 'ចុះឈ្មោះសិក្ខាសាលា' },
    },
    hero: {
      eyebrow: { en: 'រក្សាស្នេហ៍អមតៈ · Harmony Development Center', km: 'រក្សាស្នេហ៍អមតៈ · មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' },
      title: {
        en: 'Strengthening couples, careers and families together.',
        km: 'ពង្រឹងជីវិតគូ អាជីព និងសុខដុមរមនាគ្រួសារប្រកបដោយភាពកក់ក្តៅ',
      },
      subtitle: {
        en: 'Practise ways to listen with empathy, talk through differences with respect, and build practical harmony at home and in your work.',
        km: 'ហ្វឹកហាត់វិធីស្តាប់គ្នាដោយការយល់ចិត្ត ពិភាក្សាដោះស្រាយភាពខុសគ្នាដោយការគោរព និងកសាងសុខដុមរមនាពិតប្រាកដក្នុងជីវិតគូ អាជីព និងគ្រួសារ។',
      },
      image: '/images/pillar-harmony.jpg',
      primaryAction: { to: '/kouprengpret/programmes', label: { en: 'Explore 3 Core Programmes', km: 'ស្វែងយល់ពីកម្មវិធីទាំង ៣' } },
      secondaryAction: { to: '/kouprengpret/register', label: { en: 'Register for a Session', km: 'ចុះឈ្មោះចូលរួមកម្មវិធី' } },
    },
    stats: [
      { value: '3', label: { en: 'Life Harmony Pillars', km: 'សសរស្តម្ភសុខដុមរមនាទាំង ៣' } },
      { value: 'Safe', label: { en: 'Confidential Guidance', km: 'ការណែនាំរក្សាការសម្ងាត់' } },
      { value: '1:1', label: { en: 'Workshops & Coaching', km: 'សិក្ខាសាលា និងការប្រឹក្សា' } },
      { value: 'Real', label: { en: 'Practical Daily Tools', km: 'ជំនាញអនុវត្តជាក់ស្តែង' } },
    ],
    sections: {
      programmes: {
        eyebrow: { en: 'Three Pillars of Harmony', km: 'កម្មវិធីអភិវឌ្ឍន៍សុខដុមរមនាទាំង ៣' },
        title: { en: 'Guided programmes for Couple, Career and Family', km: 'កម្មវិធីសម្រាប់ជីវិតគូ អាជីព និងគ្រួសារ' },
        lead: {
          en: 'Participants leave every session able to name practical communication skills they gained and apply them immediately in daily life.',
          km: 'អ្នកចូលរួមទទួលបានជំនាញទំនាក់ទំនង និងវិធីសាស្ត្រជាក់ស្តែងដែលអាចយកទៅអនុវត្តភ្លាមៗក្នុងជីវិតប្រចាំថ្ងៃ។',
        },
        image: '/images/pillar-harmony.jpg',
        items: [
          {
            code: '5.1.1',
            title: { en: 'Couple Harmony', km: 'សុខដុមរមនាជីវិតគូ (Couple)' },
            description: {
              en: 'Guided dialogues and workshops helping couples deepen empathy, communicate clearly and navigate change together.',
              km: 'កម្មវិធីសន្ទនា និងសិក្ខាសាលាដែលជួយគូស្វាមីភរិយាពង្រឹងការយល់ចិត្តគ្នា និងការទំនាក់ទំនងប្រកបដោយសេចក្តីគោរព។',
            },
          },
          {
            code: '5.1.2',
            title: { en: 'Career & Personal Growth', km: 'អាជីព និងការអភិវឌ្ឍខ្លួន (Career)' },
            description: {
              en: 'Applied coaching and skill-building programmes supporting purpose, collaboration and ethical leadership at work.',
              km: 'កម្មវិធីបណ្តុះបណ្តាលជំនាញ និងការណែនាំអាជីព ដើម្បីរីកចម្រើនប្រកបដោយតុល្យភាពក្នុងការងារ។',
            },
          },
          {
            code: '5.1.3',
            title: { en: 'Family Wellbeing', km: 'សុខដុមរមនាគ្រួសារ (Family)' },
            description: {
              en: 'Practical family sessions that strengthen trust across generations and nurture warm, supportive homes.',
              km: 'សិក្ខាសាលាគ្រួសារដែលជួយពង្រឹងទំនាក់ទំនងរវាងជំនាន់ និងកសាងគ្រួសារប្រកបដោយភាពកក់ក្តៅ។',
            },
          },
        ],
      },
      approach: {
        eyebrow: { en: 'How We Work', km: 'វិធីសាស្ត្ររបស់គូព្រេងប្រឹទ្ធ' },
        title: { en: 'Warm, respectful dialogue rooted in Khmer wisdom', km: 'ការសន្ទនាប្រកបដោយភាពកក់ក្តៅ និងប្រាជ្ញាវប្បធម៌ខ្មែរ' },
        lead: {
          en: 'We create a welcoming, strictly confidential environment where individuals, couples and families practise listening without judgement.',
          km: 'យើងបង្កើតបរិយាកាសកក់ក្តៅ និងរក្សាការសម្ងាត់ពេញលេញ ដើម្បីឱ្យបុគ្គល គូស្វាមីភរិយា និងគ្រួសារអាចហ្វឹកហាត់ការស្តាប់គ្នាដោយគ្មានការវិនិច្ឆ័យ។',
        },
        image: '/images/pillar-harmony.jpg',
        items: [
          {
            code: '01',
            title: { en: 'Deep Respectful Listening', km: 'ការស្តាប់គ្នាដោយការគោរព' },
            description: {
              en: 'Learn structured dialogue habits that turn tension into understanding.',
              km: 'រៀនទម្លាប់សន្ទនាដែលប្រែក្លាយការយល់ច្រឡំទៅជាការយល់ចិត្តគ្នា។',
            },
          },
          {
            code: '02',
            title: { en: 'Practical Step-by-Step Plans', km: 'ផែនការអនុវត្តជាជំហានៗ' },
            description: {
              en: 'Move beyond theory with actionable habits tailored to real Cambodian family and work life.',
              km: 'លើសពីទ្រឹស្តី ដោយផ្តោតលើទម្លាប់អនុវត្តជាក់ស្តែងសម្រាប់គ្រួសារ និងកន្លែងធ្វើការ។',
            },
          },
          {
            code: '03',
            title: { en: 'Strict Confidentiality', km: 'ការរក្សាការសម្ងាត់ដាច់ខាត' },
            description: {
              en: 'Every personal story and family consultation is protected with complete integrity.',
              km: 'រាល់រឿងរ៉ាវផ្ទាល់ខ្លួន និងការប្រឹក្សាគ្រួសារត្រូវបានការពារដោយសុចរិតភាពខ្ពស់បំផុត។',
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
    ctaButton: {
      to: '/koh-slaket-wellness/book',
      label: { en: 'Book Wellness', km: 'កក់សេវាសុខុមាលភាព' },
    },
    hero: {
      eyebrow: { en: 'A Natural Wellness Sanctuary', km: 'ទីជម្រកសុខុមាលភាពធម្មជាតិ' },
      title: {
        en: 'Take time to rest and recharge in calm nature.',
        km: 'ទុកពេលសម្រាក និងបំពេញថាមពលឡើងវិញក្នុងធម្មជាតិដ៏ស្ងប់ស្ងាត់',
      },
      subtitle: {
        en: 'Surrounded by emerald gardens and still water, Koh Slakèt Wellness unites traditional Khmer herbal care, restorative spa rituals and mindful retreats for body and spirit.',
        km: 'ស្ថិតនៅកណ្តាលសួនបៃតង និងផ្ទៃទឹកស្ងប់ស្ងាត់ កោះស្លាកែត សុខុមាលភាព រួមបញ្ចូលការថែទាំដោយឱសថបុរាណខ្មែរ ស្ប៉ាធម្មជាតិ និងកម្មវិធីសម្រាកលំហែផ្លូវកាយ និងផ្លូវចិត្ត។',
      },
      image: '/images/pillar-wellness.jpg',
      primaryAction: { to: '/koh-slaket-wellness/therapies', label: { en: 'Explore Therapies & Spa', km: 'មើលសេវាព្យាបាល និងស្ប៉ា' } },
      secondaryAction: { to: '/koh-slaket-wellness/book', label: { en: 'Book an Experience', km: 'កក់បទពិសោធន៍' } },
    },
    stats: [
      { value: '100%', label: { en: 'Natural Khmer Herbs', km: 'ឱសថធម្មជាតិខ្មែរសុទ្ធ' } },
      { value: '3', label: { en: 'Holistic Pathways', km: 'ផ្នែកថែទាំសុខភាពទាំង ៣' } },
      { value: 'Private', label: { en: 'Lakeside Pavilions', km: 'សាលាឯកជនមាត់ទឹក' } },
      { value: 'Calm', label: { en: 'Nature Sanctuary', km: 'បរិយាកាសស្ងប់ស្ងាត់' } },
    ],
    sections: {
      therapies: {
        eyebrow: { en: 'Holistic Therapies & Spa', km: 'សេវាព្យាបាល និងស្ប៉ាធម្មជាតិ' },
        title: { en: 'Restorative rituals rooted in Cambodian herbal wisdom', km: 'ការថែទាំសុខភាពដោយប្រាជ្ញាឱសថបុរាណខ្មែរ' },
        lead: {
          en: 'Every treatment is guided by warm hospitality and locally grown botanicals, crafted to ease tension and restore natural vitality.',
          km: 'រាល់ការថែទាំប្រើប្រាស់រុក្ខជាតិឱសថក្នុងស្រុក និងបច្ចេកទេសបុរាណ ដើម្បីកាត់បន្ថយភាពតានតឹង និងបង្កើនថាមពលរាងកាយ។',
        },
        image: '/images/pillar-wellness.jpg',
        items: [
          {
            code: '2.1.1',
            title: { en: 'Traditional Khmer Herbal Compress', km: 'ការស្អំឱសថបុរាណខ្មែរ' },
            description: {
              en: 'Warm steamed bundles of lemongrass, turmeric, galangal and kaffir lime gently soothe muscles and stimulate circulation.',
              km: 'ការស្អំក្តៅដោយរុក្ខជាតិឱសថធម្មជាតិ ដូចជា ស្លឹកគ្រៃ រមៀត រំដេង និងក្រូចសើច ដើម្បីសម្រួលសាច់ដុំ និងចរន្តឈាម។',
            },
          },
          {
            code: '2.1.2',
            title: { en: 'Botanical Steam & Floral Baths', km: 'ការឆ្ពុងឱសថ និងត្រាំទឹកផ្កាធម្មជាតិ' },
            description: {
              en: 'Aromatic herbal steam pavilions followed by tranquil lotus-petal baths that deeply refresh skin and breath.',
              km: 'បន្ទប់ឆ្ពុងចំហាយរុក្ខជាតិក្រអូប និងការត្រាំទឹកផ្កាឈូកធម្មជាតិ ដើម្បីផ្តល់ភាពស្រស់ស្រាយដល់ស្បែក និងដង្ហើម។',
            },
          },
          {
            code: '2.1.3',
            title: { en: 'Restorative Bodywork & Aromatherapy', km: 'ការម៉ាស្សាសម្រួលសរសៃ និងប្រេងធម្មជាតិ' },
            description: {
              en: 'Slow, attentive Khmer and aromatic oil therapies tailored to relieve fatigue and promote deep, restful sleep.',
              km: 'ការម៉ាស្សាបែបខ្មែរ និងប្រេងក្រអូបធម្មជាតិដែលជួយបំបាត់ការនឿយហត់ និងជួយឱ្យគេងលក់ស្កប់ស្កល់។',
            },
          },
        ],
      },
      retreats: {
        eyebrow: { en: 'Mindful Retreats', km: 'កម្មវិធីសម្រាកស្ដារសុខភាព' },
        title: { en: 'Unhurried journeys for individuals and couples', km: 'ដំណើរកម្សាន្តស្ដារថាមពលសម្រាប់បុគ្គល និងគូស្វាមីភរិយា' },
        lead: {
          en: 'Step away from daily noise into lakeside pavilions designed for slow breathing, quiet reflection and lasting balance.',
          km: 'ដកខ្លួនចេញពីភាពអ៊ូអរប្រចាំថ្ងៃ មកសម្រាកនៅសាលាមាត់ទឹកសម្រាប់ការហ្វឹកហាត់ដង្ហើម និងការស្ដារតុល្យភាពជីវិត។',
        },
        image: '/images/pillar-wellness.jpg',
        items: [
          {
            code: '01',
            title: { en: 'Half-Day Sanctuary Escape', km: 'កម្មវិធីសម្រាកកន្លះថ្ងៃ' },
            description: {
              en: 'Herbal tea welcome, botanical steam, signature therapy and unhurried quiet time beside the reflection pool.',
              km: 'តែឱសថស្វាគមន៍ ការឆ្ពុងធម្មជាតិ ការម៉ាស្សាពិសេស និងពេលវេលាសម្រាកស្ងប់ស្ងាត់ក្បែរអាងទឹក។',
            },
          },
          {
            code: '02',
            title: { en: 'Mindfulness & Breathwork Sessions', km: 'ការហ្វឹកហាត់ដង្ហើម និងសមាធិ' },
            description: {
              en: 'Guided gentle movement, breathing practices and digital detox sessions overlooking bamboo groves.',
              km: 'ការហាត់ប្រាណស្រាលៗ ការហ្វឹកហាត់ដង្ហើម និងការសម្រាកផ្លូវចិត្តក្រោមម្លប់ដើមឫស្សី។',
            },
          },
          {
            code: '03',
            title: { en: 'Couple & Personalised Retreats', km: 'កម្មវិធីសម្រាប់គូស្វាមីភរិយា និងផ្ទាល់ខ្លួន' },
            description: {
              en: 'Bespoke full-day or multi-day wellbeing programmes combining spa rituals, nourishing cuisine and peaceful rest.',
              km: 'កម្មវិធីថែទាំសុខភាពពេញមួយថ្ងៃ ឬច្រើនថ្ងៃ ដែលរួមបញ្ចូលស្ប៉ា អាហារសុខភាព និងការសម្រាកដ៏ស្ងប់សុខ។',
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
        en: 'Select your preferred therapy or retreat and share your ideal date. Our sanctuary hosts will confirm availability personally.',
        km: 'ជ្រើសរើសសេវាព្យាបាល ឬកម្មវិធីសម្រាកដែលអ្នកពេញចិត្ត រួចក្រុមការងារយើងនឹងទាក់ទងបញ្ជាក់ជូនវិញ។',
      },
      options: [
        { value: 'herbal-spa', label: { en: 'Traditional Khmer Herbal Spa & Therapies', km: 'ស្ប៉ាឱសថបុរាណខ្មែរ និងការព្យាបាល' } },
        { value: 'half-day', label: { en: 'Half-Day Sanctuary Escape', km: 'កម្មវិធីសម្រាកកន្លះថ្ងៃ' } },
        { value: 'couple-retreat', label: { en: 'Couple or Personalised Wellness Retreat', km: 'កម្មវិធីសម្រាប់គូស្វាមីភរិយា ឬផ្ទាល់ខ្លួន' } },
        { value: 'mindfulness', label: { en: 'Mindfulness & Breathwork Session', km: 'វគ្គហ្វឹកហាត់ដង្ហើម និងសមាធិ' } },
      ],
      submitLabel: { en: 'Request Booking', km: 'ស្នើសុំការកក់' },
    },
  },
}

export const micrositeList = Object.values(microsites)
