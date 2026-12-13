import logoDavitraMedia from '@/assets/images/image1.png'
import logoKouprengpret from '@/assets/images/logo-kouprengpret.jpg'
import logoDavitraInstitute from '@/assets/images/image8.png'
import logoKohSlaketStudios from '@/assets/images/image9.png'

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
      primary: '#3f1422',
      primaryDeep: '#260b14',
      accent: '#b84a27',
      accentSoft: '#e5b85c',
      accentOnDark: '#f2cc78',
      ctaBg: '#e5b85c',
      ctaInk: '#260b14',
      headerBg: 'rgba(38, 11, 20, 0.96)',
      headerText: '#ffffff',
      headerMuted: 'rgba(255, 255, 255, 0.84)',
      headerBorder: 'rgba(242, 204, 120, 0.35)',
      pageBg: '#f8f6f2',
      cardBg: '#ffffff',
      altBg: '#efe9df',
      ink: '#1e171a',
      inkMuted: '#4b3f44',
      border: '#d8cdbc',
      eyebrow: '#85530d',
    },
    nav: [
      { key: 'home', path: '', label: { en: 'Home', km: 'ទំព័រដើម' } },
      { key: 'experiences', path: '/experiences', label: { en: 'Resort & Dining', km: 'រមណីយដ្ឋាន និងអាហារ' } },
      { key: 'wellness', path: '/wellness', label: { en: 'Wellness Sanctuary', km: 'សុខុមាលភាព' } },
      { key: 'visit', path: '/visit', label: { en: 'Plan a Visit', km: 'រៀបចំដំណើរទស្សនកិច្ច' } },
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
      primaryAction: { to: '/koh-slaket/experiences', label: { en: 'Explore Resort Offerings', km: 'ស្វែងយល់ពីសេវារមណីយដ្ឋាន' } },
      secondaryAction: { to: '/koh-slaket/wellness', label: { en: 'Discover Wellness', km: 'មជ្ឈមណ្ឌលសុខុមាលភាព' } },
    },
    stats: [
      { value: '6', label: { en: 'Resort Pillars', km: 'សេវារមណីយដ្ឋានសំខាន់ៗ' } },
      { value: '100%', label: { en: 'Khmer Heritage Grounded', km: 'ឈរលើមូលដ្ឋានវប្បធម៌ខ្មែរ' } },
      { value: 'MICE', label: { en: 'Pavilions & Events', km: 'សាលប្រជុំ និងកម្មវិធី' } },
      { value: '365', label: { en: 'Days of Calm Nature', km: 'បរិយាកាសធម្មជាតិស្ងប់ស្ងាត់' } },
    ],
    sections: {
      experiences: {
        eyebrow: { en: 'Hospitality & Tourism', km: 'បដិសណ្ឋារកិច្ច និងទេសចរណ៍' },
        title: { en: 'Six signature experiences at Koh Slakèt Resort', km: 'បទពិសោធន៍ទាំង ៦ នៅរមណីយដ្ឋាន កោះស្លាកែត' },
        lead: {
          en: 'Share a meal by the water, discover local Khmer artisans, or host conferences and celebrations surrounded by tranquil gardens.',
          km: 'ចែករំលែកអាហារនៅមាត់ទឹក ស្វែងយល់ពីសិប្បកម្មខ្មែរ ឬរៀបចំសន្និសីទ និងកម្មវិធីផ្សេងៗកណ្តាលធម្មជាតិ។',
        },
        image: '/images/pillar-hospitality.jpg',
        items: [
          {
            code: '1.1',
            title: { en: 'F&B — Riverside Dining', km: 'អាហារ និងភេសជ្ជៈ (F&B)' },
            description: {
              en: 'Seasonal Khmer cuisine, lakeside restaurants and relaxed cafés designed for unhurried meals with family and friends.',
              km: 'អាហារដ្ឋានមាត់ទឹក ម្ហូបខ្មែរប្រចាំរដូវ និងហាងកាហ្វេប្រកបដោយភាពកក់ក្តៅ។',
            },
          },
          {
            code: '1.2',
            title: { en: 'Curated Retails', km: 'ហាងលក់ទំនិញ និងសិប្បកម្ម' },
            description: {
              en: 'Boutiques celebrating Cambodian artisans, silk, ceramics and thoughtful keepsakes.',
              km: 'ហាងទំនិញជ្រើសរើសដែលបង្ហាញពីស្នាដៃសិប្បករខ្មែរ និងវត្ថុអនុស្សាវរីយ៍មានតម្លៃ។',
            },
          },
          {
            code: '1.3',
            title: { en: 'Nature Recreation', km: 'ការកម្សាន្ត និងលំហែកាយ' },
            description: {
              en: 'Open green lawns, quiet walking trails and family outdoor leisure immersed in nature.',
              km: 'ទីធ្លាបៃតង ផ្លូវដើរកម្សាន្ត និងសកម្មភាពលំហែកាយសម្រាប់គ្រួសារ។',
            },
          },
          {
            code: '1.4',
            title: { en: 'MICE & Events', km: 'កិច្ចប្រជុំ សន្និសីទ និងពិព័រណ៍ (MICE)' },
            description: {
              en: 'Meetings, incentives, conferences and exhibitions hosted in timber pavilions with attentive Khmer hospitality.',
              km: 'សាលប្រជុំ សន្និសីទ កម្មវិធីលើកទឹកចិត្ត និងពិព័រណ៍ប្រកបដោយស្តង់ដារ។',
            },
          },
          {
            code: '1.5',
            title: { en: 'Commercial Photography', km: 'សេវាថតរូបពាណិជ្ជកម្ម' },
            description: {
              en: 'Architectural timber pavilions, lotus water gardens and golden natural light for editorial and brand shoots.',
              km: 'ទីតាំងស្ថាបត្យកម្មប្រណីត សួនទឹក និងទេសភាពធម្មជាតិសម្រាប់ការថតរូបពាណិជ្ជកម្ម។',
            },
          },
          {
            code: '1.6',
            title: { en: 'Arts & Culture', km: 'សិល្បៈ និងវប្បធម៌' },
            description: {
              en: 'Live Khmer performances, cultural showcases and community exhibitions keeping living heritage vibrant.',
              km: 'ការតាំងពិព័រណ៍សិល្បៈ ការសម្តែងវប្បធម៌ខ្មែរ និងកម្មវិធីលើកតម្កើងមរតកជាតិ។',
            },
          },
        ],
      },
      wellness: {
        eyebrow: { en: 'Priority Sanctuary', km: 'មជ្ឈមណ្ឌលសុខុមាលភាពអាទិភាព' },
        title: { en: 'Koh Slakèt Wellness Sanctuary', km: 'ទីជម្រកសុខុមាលភាព កោះស្លាកែត' },
        lead: {
          en: 'Take time to rest and recharge in a quiet natural setting uniting traditional Khmer herbal care, restorative therapies and mindful retreats.',
          km: 'ទុកពេលសម្រាក និងបំពេញថាមពលឡើងវិញក្នុងបរិយាកាសធម្មជាតិដ៏ស្ងប់ស្ងាត់ ដោយរួមបញ្ចូលឱសថបុរាណខ្មែរ និងការសម្រាកលំហែផ្លូវចិត្ត។',
        },
        image: '/images/pillar-wellness.jpg',
        items: [
          {
            code: '2.1',
            title: { en: 'Traditional Khmer Herbal Care', km: 'ការព្យាបាលដោយឱសថបុរាណខ្មែរ' },
            description: {
              en: 'Warm herbal compresses, botanical steam rituals and holistic bodywork rooted in Cambodian wellness heritage.',
              km: 'ការថែទាំសុខភាពបែបធម្មជាតិ ការស្អំឱសថបុរាណ និងការម៉ាស្សាសម្រួលសរសៃ។',
            },
          },
          {
            code: '2.2',
            title: { en: 'Guided Rest & Mindfulness', km: 'ការសម្រាកលំហែផ្លូវចិត្ត និងសមាធិ' },
            description: {
              en: 'Quiet lakeside pavilions designed for slow breathing, digital detox and unhurried restoration.',
              km: 'សាលាស្ងប់ស្ងាត់មាត់ទឹកសម្រាប់ការហ្វឹកហាត់ដង្ហើម និងការបន្ធូរអារម្មណ៍។',
            },
          },
          {
            code: '2.3',
            title: { en: 'Personal & Couple Retreats', km: 'កម្មវិធីសម្រាកសម្រាប់បុគ្គល និងគូស្វាមីភរិយា' },
            description: {
              en: 'Tailored half-day and multi-day wellness journeys supporting balance for body and mind.',
              km: 'កម្មវិធីថែទាំសុខុមាលភាពផ្ទាល់ខ្លួនសម្រាប់បុគ្គល និងគូស្វាមីភរិយា។',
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
      isDark: true,
      primary: '#f2be5c',
      primaryDeep: '#121016',
      accent: '#f2be5c',
      accentSoft: '#e8a838',
      accentOnDark: '#f2be5c',
      ctaBg: '#f2be5c',
      ctaInk: '#121016',
      headerBg: 'rgba(18, 16, 22, 0.96)',
      headerText: '#ffffff',
      headerMuted: 'rgba(255, 255, 255, 0.82)',
      headerBorder: 'rgba(242, 190, 92, 0.28)',
      pageBg: '#121016',
      cardBg: '#1c1822',
      altBg: '#18141e',
      ink: '#ffffff',
      inkMuted: '#d5ccd8',
      border: 'rgba(242, 190, 92, 0.25)',
      eyebrow: '#f2be5c',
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
        title: { en: 'Cinematic storytelling rooted in Cambodia', km: 'សិល្បៈភាពយន្តដែលឆ្លុះបញ្ចាំងពីជីវិត និងវប្បធម៌ខ្មែរ' },
        lead: {
          en: 'Enjoy original Khmer stories crafted with care for theatrical audiences at home and international festivals abroad.',
          km: 'រីករាយនឹងភាពយន្ត និងរឿងរ៉ាវខ្មែរដែលផលិតឡើងដោយយកចិត្តទុកដាក់ និងគោរពតម្លៃវប្បធម៌។',
        },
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
        title: { en: 'Built for directors, producers and creative partners', km: 'ត្រៀមខ្លួនសម្រាប់អ្នកដឹកនាំរឿង និងដៃគូផលិតកម្ម' },
        lead: {
          en: 'From location scouting across Koh Slakèt landscapes to full post-production finishing, our studio team partners on ambitious screen projects.',
          km: 'ចាប់ពីការរៀបចំទីតាំងថត ការផលិត រហូតដល់ការកាត់តបញ្ចប់ ក្រុមការងារយើងត្រៀមសហការលើគម្រោងភាពយន្តគ្រប់ខ្នាត។',
        },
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
}

export const micrositeList = Object.values(microsites)
