import logoDavitraMedia from '@/assets/images/image1.png'
import logoKouprengpret from '@/assets/images/logo-kouprengpret.jpg'
import logoDavitraInstitute from '@/assets/images/image8.png'
import logoKohSlaketStudios from '@/assets/images/image9.png'
import logoWellness from '@/assets/images/logo-wellness.png'

/**
 * Five Divisions strictly adhering to Section 5 (Section 3 Homepage) & Section 7 (Division Page Template):
 * Hero | Overview | Services (3-6 cards) | Featured Experiences | Proof | Gallery | Related Group Experiences | Contact
 */
export const divisions = [
  {
    slug: 'lifestyle-resort',
    code: '01',
    name: {
      en: 'Hospitality and Tourism Innovation',
      km: 'បដិសណ្ឋារកិច្ច និងនវានុវត្តន៍ទេសចរណ៍',
    },
    brandName: {
      en: 'Koh Slaket Lifestyle Resort',
      km: 'រមណីយដ្ឋាន កោះស្លាកែត',
    },
    homepageSummary: {
      en: 'A Cambodian lifestyle destination for nature, dining, culture, stays, weddings, MICE and recreation.',
      km: 'គោលដៅរបៀបរស់នៅកម្ពុជាសម្រាប់ធម្មជាតិ ម្ហូបអាហារ វប្បធម៌ ការស្នាក់នៅ ពិធីមង្គលការ MICE និងការកម្សាន្ត។',
    },
    homepageAction: {
      en: 'Explore the Destination',
      km: 'ស្វែងយល់ពីគោលដៅទេសចរណ៍',
    },
    heroImage: '/images/hero-koh-slaket.jpg',
    heroValueProp: {
      en: 'A Destination Blending Culture, Nature and Diverse Culinary Experiences just 20 minutes from Phnom Penh.',
      km: 'គោលដៅទេសចរណ៍ដែលផ្សារភ្ជាប់វប្បធម៌ ធម្មជាតិ និងរសជាតិម្ហូបអាហារដ៏សម្បូរបែប ត្រឹមតែ ២០ នាទីពីភ្នំពេញ។',
    },
    heroCta: {
      label: { en: 'Plan Your Visit', km: 'រៀបចំដំណើរទស្សនកិច្ច' },
      path: '/contact/visit',
    },
    overview: {
      purpose: {
        en: 'To deliver warm Cambodian hospitality in a waterfront natural setting where guests gather for authentic dining, cultural heritage, meaningful celebrations and corporate retreats.',
        km: 'ផ្តល់ជូនបដិសណ្ឋារកិច្ចខ្មែរដ៏កក់ក្តៅក្នុងបរិយាកាសធម្មជាតិមាត់ទឹក សម្រាប់ការទទួលទានអាហារ ការស្វែងយល់វប្បធម៌ ពិធីអបអរសាទរ និងកម្មវិធីក្រុមហ៊ុន។',
      },
      audience: {
        en: 'Families, weekend leisure visitors, couples, corporate event planners, and international cultural travellers.',
        km: 'គ្រួសារ ភ្ញៀវទេសចរចុងសប្តាហ៍ គូស្វាមីភរិយា អ្នករៀបចំកម្មវិធីក្រុមហ៊ុន និងភ្ញៀវអន្តរជាតិ។',
      },
      roleInGroup: {
        en: 'Serves as the physical flagship destination of Koh Slaket Group in Kien Svay, Kandal Province — hosting guests, retreats, events and cultural showcases across all divisions.',
        km: 'ដើរតួនាទីជាគោលដៅទេសចរណ៍ស្នូលរបស់ កោះស្លាកែត គ្រុប នៅស្រុកកៀនស្វាយ ខេត្តកណ្តាល សម្រាប់ទទួលភ្ញៀវ និងរៀបចំកម្មវិធីនានា។',
      },
      differentiator: {
        en: 'Six distinctive culinary venues, authentic Khmer architecture, floating river huts, Harmony Hall (50–300 guests) and family recreation united on one accessible green campus.',
        km: 'ភោជនីយដ្ឋាន ៦ ប្រភេទ ស្ថាបត្យកម្មខ្មែរ កញ្ចុះបណ្តែតទឹក សាលសុខដុមរមនា (៥០–៣០០ នាក់) និងសួនកម្សាន្តគ្រួសារនៅក្នុងបរិវេណបៃតងតែមួយ។',
      },
    },
    services: [
      {
        title: { en: 'Diverse Destination Dining', km: 'ភោជនីយដ្ឋាន និងហាងកាហ្វេទាំង ៦' },
        benefit: {
          en: 'Six curated venues from lotus-pond fine dining and over-water fusion to casual street snacks and floating huts.',
          km: 'ជម្រើសអាហារ ៦ បែប ចាប់ពីភោជនីយដ្ឋានស្រះឈូក ភោជនីយដ្ឋានលើទឹក រហូតដល់កញ្ចុះបណ្តែតទឹក និងហាងកាហ្វេ។',
        },
        path: '/experiences/dining',
      },
      {
        title: { en: 'Weddings & Cultural Celebrations', km: 'ពិធីមង្គលការ និងការអបអរសាទរ' },
        benefit: {
          en: 'Traditional Khmer ceremonies, micro weddings and waterside receptions supported by dedicated event planners.',
          km: 'ពិធីមង្គលការប្រពៃណីខ្មែរ អាពាហ៍ពិពាហ៍ខ្នាតតូច និងពិធីជប់លៀងមាត់ទឹកដោយមានក្រុមការងាររៀបចំជំនាញ។',
        },
        path: '/events/weddings',
      },
      {
        title: { en: 'MICE & Executive Retreats', km: 'កិច្ចប្រជុំ សន្និសីទ និង MICE' },
        benefit: {
          en: 'Harmony Hall with acoustic engineering, LED wall and tailored catering for 50–300 delegates.',
          km: 'សាលសុខដុមរមនាបំពាក់ប្រព័ន្ធសំឡេង អេក្រង់ LED និងសេវាម្ហូបអាហារសម្រាប់ភ្ញៀវ ៥០–៣០០ នាក់។',
        },
        path: '/experiences/mice',
      },
      {
        title: { en: 'Family Recreation & Craft Retails', km: 'ការកម្សាន្តគ្រួសារ និងសិប្បកម្មខ្មែរ' },
        benefit: {
          en: 'Max’s Playground, The Playhouse, Khmer hammocks, C&C Mart and Romduol Mlis Ruot handcrafted Khmer artisan shop.',
          km: 'សួនកម្សាន្តកុមារ Max’s Playground, The Playhouse អង្រឹងខ្មែរ ម៉ាត C&C និងហាងសិប្បកម្ម រំដួលម្លិះរួត។',
        },
        path: '/experiences/recreation',
      },
      {
        title: { en: 'Accommodation & Nature Escapes', km: 'ការស្នាក់នៅ និងលំហែក្នុងធម្មជាតិ' },
        benefit: {
          en: 'Quiet lakeside pavilions and retreat stays designed for couples, families and leadership groups.',
          km: 'កន្លែងស្នាក់នៅស្ងប់ស្ងាត់មាត់ទឹកសម្រាប់គូស្វាមីភរិយា គ្រួសារ និងក្រុមថ្នាក់ដឹកនាំ។',
        },
        path: '/experiences/accommodation',
      },
      {
        title: { en: 'Arts, Culture & Photography Grounds', km: 'សិល្បៈ វប្បធម៌ និងទីតាំងថតរូប' },
        benefit: {
          en: 'Khmer traditional attire, live cooking demos and five architectural houses for pre-wedding and editorial shoots.',
          km: 'សម្លៀកបំពាក់ប្រពៃណីខ្មែរ ការបង្ហាញចម្អិនម្ហូប និងផ្ទះស្ថាបត្យកម្ម ៥ រចនាបថសម្រាប់ថតរូប។',
        },
        path: '/experiences/cultural',
      },
    ],
    featuredExperiences: [
      { title: { en: 'Explore Koh Slaket Lifestyle Resort', km: 'ទស្សនា រមណីយដ្ឋាន កោះស្លាកែត' }, path: '/destinations/lifestyle-resort' },
      { title: { en: 'Lotus Pond Restaurant', km: 'ភោជនីយដ្ឋាន ស្រះឈូក (Lotus Pond)' }, path: '/restaurants/lotus-pond' },
      { title: { en: 'Harmony Hall MICE & Events', km: 'សាលសុខដុមរមនា សម្រាប់ MICE' }, path: '/experiences/mice' },
      { title: { en: 'Khmer Weddings & Celebrations', km: 'ពិធីមង្គលការប្រពៃណីខ្មែរ' }, path: '/events/weddings' },
    ],
    proof: {
      metrics: [
        { value: '6', label: { en: 'Distinct Dining Venues', km: 'ភោជនីយដ្ឋាន និងហាងកាហ្វេ' } },
        { value: '20 min', label: { en: 'From Central Phnom Penh', km: 'ពីកណ្តាលរាជធានីភ្នំពេញ' } },
        { value: '50–300', label: { en: 'Harmony Hall Guest Capacity', km: 'ចំណុះសាលសុខដុមរមនា' } },
        { value: '100%', label: { en: 'Local Khmer Craft at Romduol Mlis Ruot', km: 'ស្នាដៃធ្វើដោយដៃកូនខ្មែរ' } },
      ],
      testimonial: {
        quote: {
          en: 'A welcoming waterfront setting where our entire team could run morning workshops in Harmony Hall and enjoy authentic Khmer hospitality by the lotus pond.',
          km: 'ទីតាំងមាត់ទឹកដ៏កក់ក្តៅ ដែលក្រុមការងារយើងអាចប្រជុំពេលព្រឹកនៅសាលសុខដុមរមនា និងទទួលទានអាហារខ្មែរជុំគ្នាជិតស្រះឈូក។',
        },
        author: { en: 'Corporate Retreat Organiser, Phnom Penh', km: 'អ្នករៀបចំកម្មវិធីក្រុមហ៊ុន ភ្នំពេញ' },
      },
      partners: [
        { en: 'Kandal Provincial Tourism Stakeholders', km: 'ដៃគូទេសចរណ៍ខេត្តកណ្តាល' },
        { en: 'Cambodian Artisan & Craft Networks', km: 'បណ្តាញសិប្បករកម្ពុជា' },
        { en: 'Corporate & NGO Retreat Clients', km: 'ស្ថាប័នក្រុមហ៊ុន និងអង្គការដៃគូ' },
      ],
    },
    gallery: [
      { src: '/images/hero-koh-slaket.jpg', caption: { en: 'Koh Slaket waterfront landscape', km: 'ទេសភាពមាត់ទឹក កោះស្លាកែត' } },
      { src: '/images/lotuspond-pavilion.jpg', caption: { en: 'Lotus Pond dining pavilion', km: 'ភោជនីយដ្ឋានស្រះឈូក' } },
      { src: '/images/lertek-sunset.jpg', caption: { en: 'LERTEK over-water dining at dusk', km: 'ភោជនីយដ្ឋានលើទឹក LERTEK នាពេលល្ងាច' } },
      { src: '/images/kampingpouy-krom-deck.jpg', caption: { en: 'Kamping Pouy Krom floating huts', km: 'កញ្ចុះបណ្តែតទឹក កំពីងពួយក្រោម' } },
    ],
    relatedDivisions: ['wellness', 'harmony-development', 'media-entertainment'],
    enquiryType: 'visit',
  },
  {
    slug: 'davitra-institute',
    code: '02',
    logo: logoDavitraInstitute,
    name: {
      en: 'Education',
      km: 'ការអប់រំ',
    },
    brandName: {
      en: 'Davitra Institute',
      km: 'វិទ្យាស្ថាន ដាវីត្រា',
    },
    homepageSummary: {
      en: 'Practical learning and professional development for capability, leadership and service excellence.',
      km: 'ការសិក្សាជាក់ស្តែង និងការអភិវឌ្ឍវិជ្ជាជីវៈ ដើម្បីពង្រឹងសមត្ថភាព ភាពជាអ្នកដឹកនាំ និងឧត្តមភាពសេវាកម្ម។',
    },
    homepageAction: {
      en: 'Discover Programmes',
      km: 'ស្វែងយល់ពីកម្មវិធីសិក្សា',
    },
    heroImage: '/images/pillar-education.jpg',
    heroValueProp: {
      en: 'Practical Cambodian education and vocational pathways grounded in excellence, quality and virtue.',
      km: 'ការអប់រំ និងការបណ្តុះបណ្តាលវិជ្ជាជីវៈជាក់ស្តែង ឈរលើគុណតម្លៃ ឧត្តមភាព គុណភាព និងគុណធម៌។',
    },
    heroCta: {
      label: { en: 'Enquire About Programmes', km: 'សាកសួរអំពីកម្មវិធីសិក្សា' },
      path: '/contact/visit',
    },
    overview: {
      purpose: {
        en: 'To equip young learners, students and working adults with practical academic foundations, workplace capability, ethical leadership and hospitality service excellence.',
        km: 'បំពាក់ចំណេះដឹងមូលដ្ឋាន សមត្ថភាពការងារ ភាពជាអ្នកដឹកនាំប្រកបដោយក្រមសីលធម៌ និងជំនាញបដិសណ្ឋារកិច្ចដល់សិស្សានុសិស្ស និងអ្នកសិក្សាពេញវ័យ។',
      },
      audience: {
        en: 'Parents seeking holistic K–12 schooling, youth pursuing associate degrees or vocational skills, and professionals advancing leadership capability.',
        km: 'មាតាបិតាដែលស្វែងរកសាលា K–12 យុវជនសិក្សាបរិញ្ញាបត្ររង ឬវិជ្ជាជីវៈ និងបុគ្គលិកស្ថាប័ន។',
      },
      roleInGroup: {
        en: 'Drives Koh Slaket Group’s human-capital mission, connecting classroom learning with real-world hospitality, media and community environments.',
        km: 'ជាកម្លាំងចលករនៃការអភិវឌ្ឍធនធានមនុស្សរបស់ កោះស្លាកែត គ្រុប ដោយផ្សារភ្ជាប់ទ្រឹស្តីនឹងការអនុវត្តជាក់ស្តែង។',
      },
      differentiator: {
        en: 'Seamless multi-stage pathways from early childhood to applied vocational training paired with character education and Khmer cultural grounding.',
        km: 'ផ្លូវសិក្សាបន្តបន្ទាប់ពីកុមារភាពដល់វិជ្ជាជីវៈ រួមផ្សំការអប់រំចរិយាធម៌ និងមូលដ្ឋានវប្បធម៌ខ្មែរ។',
      },
    },
    services: [
      {
        title: { en: 'Early Childhood & Nursery', km: 'ថ្នាក់ទារកដ្ឋាន និងមត្តេយ្យ' },
        benefit: {
          en: 'Warm, structured early learning encouraging curiosity, communication and respectful social habits.',
          km: 'ការថែទាំ និងអប់រំកុមារតូចប្រកបដោយភាពកក់ក្តៅ ដើម្បីបណ្តុះភាពចង់ដឹង និងទម្លាប់ល្អ។',
        },
      },
      {
        title: { en: 'General Education (K1–K12)', km: 'ចំណេះដឹងទូទៅ (K1–K12)' },
        benefit: {
          en: 'Strong academic foundations balanced with bilingual communication, critical thinking and Khmer heritage.',
          km: 'មូលដ្ឋានសិក្សារឹងមាំ រួមជាមួយភាសា ការគិតវិភាគ និងអត្តសញ្ញាណវប្បធម៌ខ្មែរ។',
        },
      },
      {
        title: { en: 'Associate Degree Pathways', km: 'ថ្នាក់បរិញ្ញាបត្ររង (Associate Degree)' },
        benefit: {
          en: 'Career-focused higher education designed for real workplace readiness in hospitality, business and technology.',
          km: 'កម្មវិធីឧត្តមសិក្សាជាក់ស្តែងសម្រាប់ត្រៀមខ្លួនចូលទីផ្សារការងារក្នុងវិស័យបដិសណ្ឋារកិច្ច និងធុរកិច្ច។',
        },
      },
      {
        title: { en: 'Vocational & Service Excellence Training', km: 'ការបណ្តុះបណ្តាលវិជ្ជាជីវៈ និងសេវាកម្ម' },
        benefit: {
          en: 'Hands-on hospitality, culinary, customer service and workplace leadership workshops with practical assessment.',
          km: 'វគ្គហ្វឹកហាត់ផ្ទាល់ដៃលើជំនាញបដិសណ្ឋារកិច្ច ម្ហូបអាហារ សេវាកម្មអតិថិជន និងភាពជាអ្នកដឹកនាំ។',
        },
      },
    ],
    featuredExperiences: [
      { title: { en: 'Leadership & Organisational Retreats', km: 'កម្មវិធីបណ្តុះបណ្តាលភាពជាអ្នកដឹកនាំ' }, path: '/experiences/mice' },
      { title: { en: 'Youth & Community Education Impact', km: 'ផលប៉ះពាល់ការអប់រំយុវជន' }, path: '/impact' },
      { title: { en: 'Programme & Admissions Enquiry', km: 'សាកសួរព័ត៌មានចុះឈ្មោះ' }, path: '/contact/visit' },
    ],
    proof: {
      metrics: [
        { value: '4', label: { en: 'Connected Learning Stages', km: 'កម្រិតសិក្សាតភ្ជាប់គ្នា' } },
        { value: 'K–12', label: { en: 'General Education Track', km: 'កម្មវិធីចំណេះដឹងទូទៅ' } },
        { value: '2 Years', label: { en: 'Applied Associate Pathways', km: 'កម្មវិធីបរិញ្ញាបត្ររង' } },
        { value: 'Practice', label: { en: 'Real-Workplace Integration', km: 'ការអនុវត្តផ្ទាល់ក្នុងការងារ' } },
      ],
      testimonial: {
        quote: {
          en: 'Programme availability, intake calendars and qualification details are confirmed directly with the Davitra Institute admissions team to ensure clear guidance for every family.',
          km: 'កាលបរិច្ឆេទចុះឈ្មោះ កម្មវិធីសិក្សា និងព័ត៌មានលម្អិតត្រូវបានបញ្ជាក់ផ្ទាល់ដោយក្រុមការងារវិទ្យាស្ថាន ដាវីត្រា ដើម្បីផ្តល់ការណែនាំច្បាស់លាស់ជូនគ្រប់គ្រួសារ។',
        },
        author: { en: 'Davitra Institute Academic Governance Note', km: 'កំណត់សម្គាល់ការិយាល័យសិក្សា វិទ្យាស្ថាន ដាវីត្រា' },
      },
      partners: [
        { en: 'Hospitality & Resort Practical Placement Sites', km: 'ទីតាំងកម្មសិក្សាវិស័យបដិសណ្ឋារកិច្ច' },
        { en: 'Local Schools & Community Youth Programmes', km: 'សាលារៀន និងកម្មវិធីយុវជនសហគមន៍' },
      ],
    },
    gallery: [
      { src: '/images/pillar-education.jpg', caption: { en: 'Davitra Institute learning community', km: 'សហគមន៍សិក្សានៃវិទ្យាស្ថាន ដាវីត្រា' } },
      { src: '/images/pillar-harmony.jpg', caption: { en: 'Collaborative workshop environment', km: 'បរិយាកាសសិក្ខាសាលាសហការ' } },
    ],
    relatedDivisions: ['harmony-development', 'lifestyle-resort', 'media-entertainment'],
    enquiryType: 'visit',
  },
  {
    slug: 'wellness',
    code: '03',
    logo: logoWellness,
    name: {
      en: 'Wellness',
      km: 'សុខុមាលភាព',
    },
    brandName: {
      en: 'Koh Slaket Wellness',
      km: 'មជ្ឈមណ្ឌលសុខុមាលភាព កោះស្លាកែត',
    },
    homepageSummary: {
      en: 'Restorative experiences supporting physical wellbeing, emotional balance and healthier living.',
      km: 'បទពិសោធន៍ស្តារថាមពលដែលគាំទ្រសុខភាពផ្លូវកាយ តុល្យភាពផ្លូវចិត្ត និងការរស់នៅប្រកបដោយសុខភាពល្អ។',
    },
    homepageAction: {
      en: 'Explore Wellness',
      km: 'ស្វែងយល់ពីសុខុមាលភាព',
    },
    heroImage: '/images/pillar-wellness.jpg',
    heroValueProp: {
      en: 'A calm natural sanctuary promoting physical vitality, emotional balance and restorative Khmer care.',
      km: 'ទីជម្រកធម្មជាតិដ៏ស្ងប់ស្ងាត់ លើកកម្ពស់សុខភាពរាងកាយ តុល្យភាពអារម្មណ៍ និងការថែទាំបែបប្រពៃណីខ្មែរ។',
    },
    heroCta: {
      label: { en: 'Book a Wellness Experience', km: 'កក់បទពិសោធន៍សុខុមាលភាព' },
      path: '/contact/visit',
    },
    overview: {
      purpose: {
        en: 'To provide accessible, nature-immersed wellness facilities and restorative retreats that help guests recharge physically, mentally and emotionally.',
        km: 'ផ្តល់ជូនសេវា និងកម្មវិធីសុខុមាលភាពក្នុងបរិយាកាសធម្មជាតិ ដើម្បីជួយភ្ញៀវស្តារថាមពលផ្លូវកាយ និងផ្លូវចិត្ត។',
      },
      audience: {
        en: 'Busy professionals, couples, families, retreat participants and local residents seeking healthier routines.',
        km: 'អ្នកធ្វើការ គូស្វាមីភរិយា គ្រួសារ អ្នកចូលរួមកម្មវិធីសម្រាកលំហែ និងប្រជាជនក្នុងតំបន់។',
      },
      roleInGroup: {
        en: 'Anchors the Group’s commitment to holistic wellbeing across resort guests, retreat participants and community members.',
        km: 'ជាផ្នែកស្នូលដែលជំរុញសុខុមាលភាពគ្រប់ជ្រុងជ្រោយសម្រាប់ភ្ញៀវរមណីយដ្ឋាន និងសហគមន៍។',
      },
      differentiator: {
        en: 'Combines an outdoor freshwater swimming pool, poolside fitness club, traditional Khmer massage with natural herbs, and structured wellbeing retreats.',
        km: 'រួមបញ្ចូលអាងហែលទឹកបែបធម្មជាតិ ក្លឹបហាត់ប្រាណមាត់អាង ម៉ាស្សាប្រពៃណីខ្មែរដោយឱសថធម្មជាតិ និងកម្មវិធីសម្រាកស្ដារសុខភាព។',
      },
    },
    services: [
      {
        title: { en: 'Freshwater Swimming Pool', km: 'អាងហែលទឹកធម្មជាតិ' },
        benefit: {
          en: 'Open daily 06:00–20:00 in lush tropical landscaping with multi-stage filtration and trained lifeguard supervision.',
          km: 'បើករៀងរាល់ថ្ងៃ ម៉ោង ០៦:០០–២០:០០ ក្រោមម្លប់ធម្មជាតិបៃតង មានប្រព័ន្ធចម្រោះទឹកស្អាត និងអ្នកការពារសុវត្ថិភាព។',
        },
        path: '/experiences/wellness',
      },
      {
        title: { en: 'Poolside Fitness Gym', km: 'ក្លឹបហាត់ប្រាណ Fitness Gym' },
        benefit: {
          en: 'Open daily 06:00–21:00 with modern cardio and strength equipment, panoramic pool views and guidance.',
          km: 'បើករៀងរាល់ថ្ងៃ ម៉ោង ០៦:០០–២១:០០ បំពាក់ឧបករណ៍ Cardio និងកម្លាំងទំនើប ជាមួយទេសភាពអាងហែលទឹក។',
        },
        path: '/experiences/wellness',
      },
      {
        title: { en: 'Traditional Khmer Massage & Spa', km: 'ម៉ាស្សាប្រពៃណីខ្មែរ និងស្ប៉ា' },
        benefit: {
          en: 'Open daily 09:00–21:00 featuring traditional Khmer bodywork, herbal compresses and organic aromatherapy.',
          km: 'បើករៀងរាល់ថ្ងៃ ម៉ោង ០៩:០០–២១:០០ បម្រើម៉ាស្សាប្រពៃណីខ្មែរ ប្រក់ឱសថធម្មជាតិ និងប្រេងក្រអូបសរីរាង្គ។',
        },
        path: '/experiences/wellness',
      },
      {
        title: { en: 'Guided Wellness & Balance Retreats', km: 'កម្មវិធីសម្រាកលំហែ និងតុល្យភាពជីវិត' },
        benefit: {
          en: 'Half-day and weekend programmes integrating gentle movement, nourishing meals and quiet nature reflection.',
          km: 'កម្មវិធីកន្លះថ្ងៃ និងចុងសប្តាហ៍ ដែលរួមបញ្ចូលការហាត់ប្រាណ អាហារសុខភាព និងការសម្រាកលំហែក្នុងធម្មជាតិ។',
        },
        path: '/experiences/retreats',
      },
    ],
    featuredExperiences: [
      { title: { en: 'Wellness Experiences & Schedules', km: 'បទពិសោធន៍ និងម៉ោងសុខុមាលភាព' }, path: '/experiences/wellness' },
      { title: { en: 'Couples & Family Retreats', km: 'កម្មវិធីសម្រាកលំហែគូស្នេហ៍ និងគ្រួសារ' }, path: '/experiences/retreats' },
      { title: { en: 'Koh Slaket Lifestyle Resort', km: 'រមណីយដ្ឋាន កោះស្លាកែត' }, path: '/destinations/lifestyle-resort' },
    ],
    proof: {
      metrics: [
        { value: '3', label: { en: 'Active Wellness Facilities', km: 'ហេដ្ឋារចនាសម្ព័ន្ធសុខុមាលភាព' } },
        { value: '06:00–21:00', label: { en: 'Daily Operating Span', km: 'ម៉ោងបម្រើប្រចាំថ្ងៃ' } },
        { value: '8 Pillars', label: { en: 'Holistic Wellbeing Framework', km: 'សសរស្តម្ភសុខុមាលភាពទាំង ៨' } },
        { value: 'Natural', label: { en: 'Khmer Botanical & Herbal Care', km: 'ឱសថធម្មជាតិខ្មែរ' } },
      ],
      testimonial: {
        quote: {
          en: 'An unhurried afternoon swimming under the trees followed by a traditional Khmer herbal compress left our whole family refreshed.',
          km: 'ការហែលទឹកក្រោមម្លប់ឈើ និងការម៉ាស្សាប្រក់ឱសថខ្មែរនាពេលរសៀល ធ្វើឱ្យគ្រួសារយើងទាំងមូលមានអារម្មណ៍ស្រស់ស្រាយឡើងវិញ។',
        },
        author: { en: 'Weekend Guest, Kandal Province', km: 'ភ្ញៀវចុងសប្តាហ៍ ខេត្តកណ្តាល' },
      },
      partners: [
        { en: 'Certified Khmer Massage Practitioners', km: 'អ្នកជំនាញម៉ាស្សាប្រពៃណីខ្មែរមានវិញ្ញាបនបត្រ' },
        { en: 'Local Organic Herbal Suppliers', km: 'អ្នកផ្គត់ផ្គង់រុក្ខជាតិឱសថធម្មជាតិក្នុងស្រុក' },
      ],
    },
    gallery: [
      { src: '/images/pillar-wellness.jpg', caption: { en: 'Koh Slaket Wellness natural setting', km: 'បរិយាកាសធម្មជាតិ កោះស្លាកែត សុខុមាលភាព' } },
      { src: '/images/hero-koh-slaket.jpg', caption: { en: 'Waterfront calm for mindful walks', km: 'ផ្លូវដើរលំហែមាត់ទឹកដ៏ស្ងប់ស្ងាត់' } },
    ],
    relatedDivisions: ['lifestyle-resort', 'harmony-development', 'davitra-institute'],
    enquiryType: 'visit',
  },
  {
    slug: 'media-entertainment',
    code: '04',
    logo: logoKohSlaketStudios,
    secondaryLogo: logoDavitraMedia,
    name: {
      en: 'Media and Entertainment',
      km: 'ប្រព័ន្ធផ្សព្វផ្សាយ និងកម្សាន្ត',
    },
    brandName: {
      en: 'Koh Slaket Studios & Davitra Media',
      km: 'ស្ទូឌីយោ កោះស្លាកែត និង ដាវីត្រា មេឌា',
    },
    homepageSummary: {
      en: 'Film, music, cultural storytelling and production inspired by Cambodia.',
      km: 'ភាពយន្ត តន្ត្រី ការនិទានរឿងវប្បធម៌ និងការផលិតដែលបំផុសគំនិតដោយកម្ពុជា។',
    },
    homepageAction: {
      en: 'Discover Productions',
      km: 'ស្វែងយល់ពីស្នាដៃផលិតកម្ម',
    },
    heroImage: '/images/pillar-film-media.jpg',
    heroValueProp: {
      en: 'Original Khmer cinema, music recording and educational storytelling crafted for Cambodian and international audiences.',
      km: 'ភាពយន្តខ្មែរដើម ការថតសំឡេងតន្ត្រី និងការនិទានរឿងអប់រំសម្រាប់ទស្សនិកជនជាតិ និងអន្តរជាតិ។',
    },
    heroCta: {
      label: { en: 'Request Production Info', km: 'ស្នើសុំព័ត៌មានផលិតកម្ម' },
      path: '/contact/media',
    },
    overview: {
      purpose: {
        en: 'To preserve and advance contemporary Cambodian storytelling through feature cinema, original music compositions and short educational films.',
        km: 'ថែរក្សា និងលើកកម្ពស់ការនិទានរឿងកម្ពុជាសម័យថ្មី តាមរយៈភាពយន្តខ្នាតធំ បទចម្រៀងដើម និងភាពយន្តអប់រំខ្លីៗ។',
      },
      audience: {
        en: 'Cinema and music audiences, local artists, film co-production partners, commercial brands and educational institutions.',
        km: 'ទស្សនិកជន សិល្បករក្នុងស្រុក ដៃគូសហការផលិតភាពយន្ត ម៉ាកពាណិជ្ជកម្ម និងស្ថាប័នអប់រំ។',
      },
      roleInGroup: {
        en: 'Unites two specialised creative units — Koh Slaket Studios (feature films and visual production) and Davitra Media (original music and short educational media).',
        km: 'ប្រមូលផ្តុំអង្គភាពច្នៃប្រឌិត ២ គឺ ស្ទូឌីយោ កោះស្លាកែត (ភាពយន្តខ្នាតធំ) និង ដាវីត្រា មេឌា (តន្ត្រីដើម និងភាពយន្តអប់រំខ្លី)។',
      },
      differentiator: {
        en: 'Direct access to Koh Slaket’s scenic lakeside locations, five themed architectural residences and dedicated audio-visual studio facilities.',
        km: 'មានទីតាំងថតមាត់ទឹកធម្មជាតិ ផ្ទះស្ថាបត្យកម្ម ៥ រចនាបថ និងស្ទូឌីយោថតសំឡេង-រូបភាពពេញលេញ។',
      },
    },
    services: [
      {
        title: { en: 'Feature Film Production (Koh Slaket Studios)', km: 'ផលិតកម្មភាពយន្តខ្នាតធំ (ស្ទូឌីយោ កោះស្លាកែត)' },
        benefit: {
          en: 'End-to-end Khmer screenwriting, directing, production management and post-production celebrating Cambodian life.',
          km: 'ការនិពន្ធសាច់រឿង ការដឹកនាំ ការផលិត និងការកាត់តភាពយន្តដែលលើកតម្កើងជីវិត និងវប្បធម៌ខ្មែរ។',
        },
        path: '/experiences/entertainment',
      },
      {
        title: { en: 'Music Production & Recording (Davitra Media)', km: 'ការផលិតតន្ត្រី និងថតសំឡេង (ដាវីត្រា មេឌា)' },
        benefit: {
          en: 'Original Khmer song composition, studio recording, mixing and mastering supporting local vocalists and musicians.',
          km: 'ការនិពន្ធចម្រៀងខ្មែរដើម ការថតសំឡេង Mixing និង Mastering ដើម្បីគាំទ្រសិល្បករក្នុងស្រុក។',
        },
        path: '/experiences/entertainment',
      },
      {
        title: { en: 'Short Educational & Cultural Films', km: 'ភាពយន្តអប់រំ និងវប្បធម៌ខ្លីៗ' },
        benefit: {
          en: 'Accessible visual stories exploring family values, life skills, heritage and community harmony.',
          km: 'សាច់រឿងខ្លីងាយយល់ អំពីតម្លៃគ្រួសារ ជំនាញជីវិត មរតកវប្បធម៌ និងសុខដុមរមនាសង្គម។',
        },
        path: '/experiences/entertainment',
      },
      {
        title: { en: 'Filming Locations & Commercial Production', km: 'ទីតាំងថតភាពយន្ត និងផលិតកម្មពាណិជ្ជកម្ម' },
        benefit: {
          en: 'Coordinate shoots across waterfront grounds and five themed architectural houses with on-site production support.',
          km: 'សម្របសម្រួលការថតនៅទីតាំងមាត់ទឹក និងផ្ទះស្ថាបត្យកម្ម ៥ រចនាបថ ព្រមទាំងក្រុមការងារគាំទ្រ។',
        },
        path: '/contact/media',
      },
    ],
    featuredExperiences: [
      { title: { en: 'Film, Music & Entertainment Showcase', km: 'ស្នាដៃភាពយន្ត និងតន្ត្រី' }, path: '/experiences/entertainment' },
      { title: { en: 'Request Production & Location Info', km: 'សាកសួរអំពីការផលិត និងទីតាំងថត' }, path: '/contact/media' },
      { title: { en: 'Khmer Cultural Experiences', km: 'បទពិសោធន៍វប្បធម៌ខ្មែរ' }, path: '/experiences/cultural' },
    ],
    proof: {
      metrics: [
        { value: '2', label: { en: 'Dedicated Creative Studios', km: 'ស្ទូឌីយោច្នៃប្រឌិតឯកទេស' } },
        { value: '5 Houses', label: { en: 'Themed Architectural Backdrops', km: 'ផ្ទះស្ថាបត្យកម្ម ៥ រចនាបថ' } },
        { value: '4K+', label: { en: 'Cinema & Audio Infrastructure', km: 'ប្រព័ន្ធថតភាពយន្ត និងសំឡេង' } },
        { value: 'Original', label: { en: 'Cambodian Stories & Music', km: 'ស្នាដៃនិពន្ធខ្មែរដើម' } },
      ],
      testimonial: {
        quote: {
          en: 'Having scenic Khmer architecture, water landscapes and recording rooms in one coordinated location streamlines every stage of production.',
          km: 'ការមានស្ថាបត្យកម្មខ្មែរ ទេសភាពមាត់ទឹក និងបន្ទប់ថតសំឡេងនៅទីតាំងតែមួយ ជួយឱ្យការផលិតដំណើរការយ៉ាងរលូន។',
        },
        author: { en: 'Production Partner, Phnom Penh', km: 'ដៃគូផលិតកម្ម ភ្នំពេញ' },
      },
      partners: [
        { en: 'Independent Cambodian Filmmakers & Musicians', km: 'ផលិតករភាពយន្ត និងតន្ត្រីករឯករាជ្យកម្ពុជា' },
        { en: 'KouPrenGPret Cultural Storytelling Series', km: 'កម្មវិធីនិទានរឿងវប្បធម៌ គូព្រេងព្រឹទ្ធ' },
      ],
    },
    gallery: [
      { src: '/images/pillar-film-media.jpg', caption: { en: 'Koh Slaket Studios film craft', km: 'ផលិតកម្មភាពយន្ត ស្ទូឌីយោ កោះស្លាកែត' } },
      { src: '/images/business-davitra-media.jpg', caption: { en: 'Davitra Media recording & music production', km: 'ស្ទូឌីយោថតសំឡេង ដាវីត្រា មេឌា' } },
    ],
    relatedDivisions: ['lifestyle-resort', 'davitra-institute', 'harmony-development'],
    enquiryType: 'media',
  },
  {
    slug: 'harmony-development',
    code: '05',
    logo: logoKouprengpret,
    externalUrl: 'https://www.kouprengpret.com/',
    name: {
      en: 'Harmony Development',
      km: 'អភិវឌ្ឍន៍សុខដុមរមនា',
    },
    brandName: {
      en: 'KouPrenGPret Harmony Development Center (HDC)',
      km: 'គូព្រេងព្រឹទ្ធ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)',
    },
    homepageSummary: {
      en: 'Education, coaching, retreats and community programmes for couples, careers and families.',
      km: 'ការអប់រំ ការបង្វឹក កម្មវិធីសម្រាកលំហែ និងសកម្មភាពសហគមន៍សម្រាប់គូជីវិត អាជីព និងគ្រួសារ។',
    },
    homepageAction: {
      en: 'Visit KouPrenGPret',
      km: 'ចូលទៅកាន់ KouPrenGPret',
    },
    heroImage: '/images/pillar-harmony.jpg',
    heroValueProp: {
      en: 'A member division of Koh Slaket Group dedicated to professional education, coaching, relationship guidance and family-development programmes.',
      km: 'ផ្នែកមួយនៃ កោះស្លាកែត គ្រុប ដែលផ្តោតលើការអប់រំវិជ្ជាជីវៈ ការបង្វឹក ការណែនាំទំនាក់ទំនង និងកម្មវិធីអភិវឌ្ឍន៍គ្រួសារ។',
    },
    heroCta: {
      label: { en: 'Visit KouPrenGPret.com', km: 'ចូលទៅកាន់ KouPrenGPret.com' },
      externalUrl: 'https://www.kouprengpret.com/',
    },
    overview: {
      purpose: {
        en: 'To strengthen couples, support thriving careers and build prosperous, harmonious families through structured professional education, coaching, relationship guidance and community retreats.',
        km: 'ពង្រឹងជីវិតគូ គាំទ្រអាជីពរីកចម្រើន និងកសាងគ្រួសារមានសុខដុមរមនា តាមរយៈការអប់រំវិជ្ជាជីវៈ ការបង្វឹក និងការណែនាំទំនាក់ទំនង។',
      },
      audience: {
        en: 'Engaged and married couples, working professionals, parents, families and community organisations.',
        km: 'គូដណ្តឹង និងគូស្វាមីភរិយា អ្នកវិជ្ជាជីវៈ មាតាបិតា គ្រួសារ និងស្ថាប័នសហគមន៍។',
      },
      roleInGroup: {
        en: 'Operates as the specialist social-impact and human-harmony division of Koh Slaket Group, with its dedicated specialist platform at KouPrenGPret.com.',
        km: 'ដំណើរការជាផ្នែកឯកទេសសុខដុមរមនា និងផលប៉ះពាល់សង្គមរបស់ កោះស្លាកែត គ្រុប ដោយមានវេបសាយឯកទេសផ្ទាល់នៅ KouPrenGPret.com។',
      },
      differentiator: {
        en: 'Unites three interconnected life pillars (Couple, Career, Family) delivered through five structured service areas that directly advance Koh Slaket Group’s long-term social-impact goals.',
        km: 'ផ្សារភ្ជាប់សសរស្តម្ភជីវិតទាំង ៣ (គូជីវិត អាជីព គ្រួសារ) តាមរយៈវិស័យសេវាកម្មទាំង ៥ ដើម្បីសម្រេចគោលដៅយុទ្ធសាស្ត្រសង្គមរបស់ក្រុមហ៊ុន។',
      },
    },
    /**
     * Explicit governance explanation required by Section 2 Terminology & Governance Notes:
     * "Explain the relationship between three pillars, five service areas and strategic goals. Avoid presenting them as competing structures."
     */
    frameworkAlignment: {
      title: {
        en: 'How Our Three Pillars, Five Service Areas and Strategic Goals Work Together',
        km: 'ទំនាក់ទំនងរវាងសសរស្តម្ភទាំង ៣ វិស័យសេវាកម្មទាំង ៥ និងគោលដៅយុទ្ធសាស្ត្រ',
      },
      intro: {
        en: 'Rather than separate or competing models, HDC’s architecture works as one unified system: the Three Pillars define WHO we serve, the Five Service Areas define HOW we deliver support, and our Strategic Goals define the measurable IMPACT we build for Cambodian society.',
        km: 'រចនាសម្ព័ន្ធរបស់ HDC មិនមែនដាច់ដោយឡែកពីគ្នាទេ ប៉ុន្តែដំណើរការជាប្រព័ន្ធតែមួយ៖ សសរស្តម្ភទាំង ៣ កំណត់ «ក្រុមគោលដៅ» វិស័យសេវាកម្មទាំង ៥ កំណត់ «វិធីសាស្ត្រផ្តល់សេវា» និងគោលដៅយុទ្ធសាស្ត្រកំណត់ «លទ្ធផលវិជ្ជមាន» សម្រាប់សង្គមកម្ពុជា។',
      },
      layers: [
        {
          step: '01',
          label: { en: 'Three Core Pillars (Focus Areas)', km: 'សសរស្តម្ភស្នូលទាំង ៣ (វិស័យផ្តោតសំខាន់)' },
          items: [
            { en: 'Couple — Premarital preparation, communication & lasting partnership', km: 'គូជីវិត — ការត្រៀមមុនរៀបការ ការទំនាក់ទំនង និងភាពជាដៃគូយូរអង្វែង' },
            { en: 'Career — Ethical leadership, capability building & work-life balance', km: 'អាជីព — ភាពជាអ្នកដឹកនាំ ក្រមសីលធម៌ និងតុល្យភាពការងារ-ជីវិត' },
            { en: 'Family — Positive parenting, intergenerational harmony & household stewardship', km: 'គ្រួសារ — ការអប់រំកូនវិជ្ជមាន សុខដុមរមនារវាងជំនាន់ និងការគ្រប់គ្រងគ្រួសារ' },
          ],
        },
        {
          step: '02',
          label: { en: 'Five Service Areas (Delivery Methods)', km: 'វិស័យសេវាកម្មទាំង ៥ (វិធីសាស្ត្រអនុវត្ត)' },
          items: [
            { en: '1. Relationship Guidance & Life Coaching (non-clinical professional support)', km: '១. ការណែនាំទំនាក់ទំនង និងការបង្វឹកជីវិត' },
            { en: '2. Professional Education & Capacity-Building Workshops', km: '២. ការអប់រំវិជ្ជាជីវៈ និងសិក្ខាសាលាពង្រឹងសមត្ថភាព' },
            { en: '3. Career Readiness & Talent Development Programmes', km: '៣. កម្មវិធីអភិវឌ្ឍសមត្ថភាពអាជីព និងធនធានមនុស្ស' },
            { en: '4. Ethical Relationship Preparation & Family-Development Retreats', km: '៤. ការត្រៀមជីវិតគូ និងកម្មវិធីសម្រាកលំហែអភិវឌ្ឍគ្រួសារ' },
            { en: '5. Community Networking, Seminars & Recognition Forums', km: '៥. បណ្តាញសហគមន៍ សិក្ខាសាលា និងវេទិកាលើកទឹកចិត្ត' },
          ],
        },
        {
          step: '03',
          label: { en: 'Strategic Outcomes (Long-Term Impact)', km: 'លទ្ធផលយុទ្ធសាស្ត្រ (ផលប៉ះពាល់រយៈពេលវែង)' },
          items: [
            { en: 'Practical communication and parenting tools participants apply daily', km: 'ជំនាញទំនាក់ទំនង និងអប់រំកូនជាក់ស្តែងដែលអ្នកចូលរួមអនុវត្តប្រចាំថ្ងៃ' },
            { en: 'Stronger family resilience and thriving workplaces across Cambodia', km: 'គ្រួសារកាន់តែរឹងមាំ និងបរិយាកាសការងារកាន់តែរីកចម្រើន' },
            { en: 'Preservation of positive Khmer family values for future generations', km: 'ការថែរក្សាតម្លៃគ្រួសារខ្មែរដ៏ល្អប្រសើរសម្រាប់មនុស្សជំនាន់ក្រោយ' },
          ],
        },
      ],
    },
    services: [
      {
        title: { en: 'Couple Education & Relationship Guidance', km: 'ការអប់រំ និងណែនាំជីវិតគូ' },
        benefit: {
          en: 'Premarital preparation, empathetic communication, conflict navigation and couple retreats.',
          km: 'ការត្រៀមមុនរៀបការ ការទំនាក់ទំនងប្រកបដោយការយល់ចិត្ត និងកម្មវិធីសម្រាកលំហែគូស្នេហ៍។',
        },
      },
      {
        title: { en: 'Career Coaching & Leadership Training', km: 'ការបង្វឹកអាជីព និងភាពជាអ្នកដឹកនាំ' },
        benefit: {
          en: 'Practical workshops on ethical leadership, workplace communication and career-life balance.',
          km: 'សិក្ខាសាលាជាក់ស្តែងអំពីភាពជាអ្នកដឹកនាំ ការទំនាក់ទំនងការងារ និងតុល្យភាពជីវិត។',
        },
      },
      {
        title: { en: 'Family-Development Programmes', km: 'កម្មវិធីអភិវឌ្ឍន៍គ្រួសារ' },
        benefit: {
          en: 'Positive parenting seminars, family retreats and household wellbeing guidance.',
          km: 'សិក្ខាសាលាអប់រំកូនដោយវិជ្ជមាន និងការពង្រឹងសុខុមាលភាពគ្រួសារ។',
        },
      },
      {
        title: { en: 'Community Forums & Organisational Seminars', km: 'វេទិកាសហគមន៍ និងសិក្ខាសាលាស្ថាប័ន' },
        benefit: {
          en: 'Hosted at Koh Slaket’s Harmony Hall and partner venues for associations, enterprises and communities.',
          km: 'រៀបចំនៅសាលសុខដុមរមនា កោះស្លាកែត និងទីតាំងដៃគូសម្រាប់ស្ថាប័ន និងសហគមន៍។',
        },
      },
    ],
    featuredExperiences: [
      { title: { en: 'Visit KouPrenGPret.com (Specialist Platform)', km: 'ចូលទៅកាន់ KouPrenGPret.com' }, externalUrl: 'https://www.kouprengpret.com/' },
      { title: { en: 'Couples & Family Retreats at Koh Slaket', km: 'កម្មវិធីសម្រាកលំហែគូស្នេហ៍ និងគ្រួសារ' }, path: '/experiences/retreats' },
      { title: { en: 'Weddings & Marriage-Support Experiences', km: 'ពិធីមង្គលការ និងការគាំទ្រជីវិតគូ' }, path: '/events/weddings' },
    ],
    proof: {
      metrics: [
        { value: '3 Pillars', label: { en: 'Couple · Career · Family', km: 'គូជីវិត · អាជីព · គ្រួសារ' } },
        { value: '5 Areas', label: { en: 'Integrated Service Delivery', km: 'វិស័យសេវាកម្មទាំង ៥' } },
        { value: 'HDC', label: { en: 'Member Division of Koh Slaket Group', km: 'សមាជិក កោះស្លាកែត គ្រុប' } },
        { value: 'Dedicated', label: { en: 'Specialist Portal at KouPrenGPret.com', km: 'វេបសាយឯកទេស KouPrenGPret.com' } },
      ],
      testimonial: {
        quote: {
          en: 'Our couple workshop gave us practical listening habits and clear shared goals we continue to use every week at home.',
          km: 'សិក្ខាសាលាជីវិតគូបានផ្តល់ទម្លាប់ស្តាប់គ្នាជាក់ស្តែង និងគោលដៅរួមដែលយើងអនុវត្តរាល់សប្តាហ៍ក្នុងគ្រួសារ។',
        },
        author: { en: 'Programme Participants, Phnom Penh', km: 'អ្នកចូលរួមកម្មវិធី ភ្នំពេញ' },
      },
      partners: [
        { en: 'KouPrenGPret Specialist Platform (KouPrenGPret.com)', km: 'វេបសាយឯកទេស KouPrenGPret.com' },
        { en: 'Community & Family Wellbeing Associations', km: 'សមាគមសុខុមាលភាពគ្រួសារ និងសហគមន៍' },
      ],
    },
    gallery: [
      { src: '/images/pillar-harmony.jpg', caption: { en: 'Harmony Development Center workshops & retreats', km: 'សិក្ខាសាលា និងកម្មវិធីមជ្ឈមណ្ឌលសុខដុមរមនា' } },
      { src: '/images/hero-koh-slaket.jpg', caption: { en: 'Koh Slaket retreat campus for couples & families', km: 'ទីធ្លាកោះស្លាកែតសម្រាប់កម្មវិធីគូស្នេហ៍ និងគ្រួសារ' } },
    ],
    relatedDivisions: ['lifestyle-resort', 'wellness', 'davitra-institute'],
    enquiryType: 'visit',
  },
]

export function getDivisionBySlug(slug) {
  return divisions.find((d) => d.slug === slug) || null
}
