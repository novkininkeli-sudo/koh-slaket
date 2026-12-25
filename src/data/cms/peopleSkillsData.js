const peopleSkillsModules = import.meta.glob('../../assets/images/impact/people-skills/*.webp', {
  eager: true,
  import: 'default',
})

function naturalCompare(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
}

export const peopleSkillsPhotos = Object.entries(peopleSkillsModules)
  .sort(([a], [b]) => naturalCompare(a, b))
  .map(([path, src], idx) => ({
    id: `people-skills-${idx + 1}-${path.split('/').pop()}`,
    src,
    alt: {
      en: `Koh Slaket Hospitality & F&B Service Training — Photo ${idx + 1}`,
      km: `វគ្គបណ្ដុះបណ្ដាលជំនាញបដិសណ្ឋារកិច្ច និងសេវាកម្មម្ហូបអាហារ កោះស្លាកែត — រូបភាពទី ${idx + 1}`,
    },
    caption: {
      en: `Hospitality & F&B Service Training (${idx + 1})`,
      km: `វគ្គបណ្ដុះបណ្ដាលបុគ្គលិកកោះស្លាកែត (${idx + 1})`,
    },
  }))

export const peopleSkillsHeroImage =
  peopleSkillsPhotos[3]?.src || peopleSkillsPhotos[0]?.src || ''

export const peopleSkillsTraining = {
  eyebrow: {
    en: 'People & Skills · Staff Training',
    km: 'ធនធានមនុស្ស និងជំនាញ · វគ្គបណ្ដុះបណ្ដាលបុគ្គលិក',
  },
  title: {
    en: 'Mr. Pich Chetra Conducts Hospitality and Food & Beverage Service Training for Koh Slaket Staff',
    km: 'លោក ពេជ្រ ចិត្រា បើកវគ្គបណ្ដុះបណ្ដាលជំនាញបដិសណ្ឋារកិច្ច និងសេវាកម្មម្ហូបអាហារ ជូនដល់បុគ្គលិកកោះស្លាកែត',
  },
  introParagraphs: [
    {
      en: 'Mr. Pich Chetra, a former national airline cabin crew member with experience in the five-star hotel industry and Founder of Koh Slaket Studio, personally conducted a training program for the staff currently serving at Koh Slaket Resort.',
      km: 'លោក ពេជ្រ ចិត្រា អតីតបុគ្គលិកបម្រើការលើយន្តហោះជាតិ និងមានបទពិសោធន៍ការងារក្នុងវិស័យសណ្ឋាគារលំដាប់ផ្កាយប្រាំ ព្រមទាំងជាស្ថាបនិកកោះស្លាកែតស្ទូឌីយោ បានរៀបចំវគ្គបណ្ដុះបណ្ដាលដោយផ្ទាល់ជូនដល់បុគ្គលិកដែលកំពុងបម្រើការងារនៅរមណីយដ្ឋានកោះស្លាកែត។',
    },
    {
      en: 'The training aims to strengthen the staff’s capacity, knowledge, skills, and professional mindset to elevate the quality of hospitality and food and beverage services in alignment with high service standards and guest expectations.',
      km: 'វគ្គបណ្ដុះបណ្ដាលនេះមានគោលបំណងពង្រឹងសមត្ថភាព ចំណេះដឹង ជំនាញ និងផ្នត់គំនិតវិជ្ជាជីវៈរបស់បុគ្គលិក ដើម្បីលើកកម្ពស់គុណភាពបដិសណ្ឋារកិច្ច និងសេវាកម្មម្ហូបអាហារ ស្របតាមស្តង់ដារសេវាកម្មដែលមានគុណភាព និងការរំពឹងទុករបស់ភ្ញៀវ។',
    },
  ],
  pillarsHeading: {
    en: 'Six Core Training Pillars',
    km: 'ខ្លឹមសារបណ្ដុះបណ្ដាលផ្ដោតលើសសរស្ដម្ភសំខាន់ៗទាំង ៦',
  },
  pillars: [
    {
      id: 'grooming',
      title: {
        en: 'Grooming & Personal Hygiene',
        km: 'ការរៀបចំខ្លួន និងអនាម័យផ្ទាល់ខ្លួន (Grooming & Personal Hygiene)',
      },
      description: {
        en: 'Maintaining a neat appearance, appropriate attire, cleanliness, personal hygiene, and a professional image in the workplace.',
        km: 'ការថែរក្សារូបរាង ការស្លៀកពាក់ឱ្យបានសមរម្យ ភាពស្អាតបាត អនាម័យផ្ទាល់ខ្លួន និងការរក្សារូបភាពវិជ្ជាជីវៈនៅកន្លែងធ្វើការ។',
      },
    },
    {
      id: 'customer-service',
      title: {
        en: 'Excellent Customer Service',
        km: 'សេវាកម្មអតិថិជនដ៏ឆ្នើម (Excellent Customer Service)',
      },
      description: {
        en: 'Welcoming guests warmly, communicating courteously, actively listening to guest needs, resolving issues effectively, and creating memorable guest experiences.',
        km: 'ការស្វាគមន៍ភ្ញៀវ ការប្រាស្រ័យទាក់ទងដោយសុភាពរាបសា ការស្តាប់តម្រូវការភ្ញៀវ ការដោះស្រាយបញ្ហា និងការបង្កើតបទពិសោធន៍ល្អៗជូនភ្ញៀវ។',
      },
    },
    {
      id: 'discipline',
      title: {
        en: 'Discipline & Work Ethics',
        km: 'វិន័យ និងក្រមសីលធម៌ការងារ (Discipline & Work Ethics)',
      },
      description: {
        en: 'Practicing punctuality, adhering to internal regulations, demonstrating honesty and courtesy, and upholding professional ethics.',
        km: 'ការគោរពពេលវេលា គោរពបទបញ្ជាផ្ទៃក្នុង មានភាពស្មោះត្រង់ សុជីវធម៌ និងការប្រកាន់ខ្ជាប់នូវក្រមសីលធម៌វិជ្ជាជីវៈ។',
      },
    },
    {
      id: 'responsibility',
      title: {
        en: 'Responsibility',
        km: 'ការទទួលខុសត្រូវ (Responsibility)',
      },
      description: {
        en: 'Showing dedication to one’s duties, executing tasks with attention to detail, taking accountability for mistakes, and proactively seeking solutions.',
        km: 'ការយកចិត្តទុកដាក់លើតួនាទីភារកិច្ច ការបំពេញការងារឱ្យបានល្អិតល្អន់ ការទទួលស្គាល់កំហុស និងការស្វែងរកដំណោះស្រាយដោយមានការទទួលខុសត្រូវ។',
      },
    },
    {
      id: 'positive-thinking',
      title: {
        en: 'Positive Thinking',
        km: 'ផ្នត់គំនិតវិជ្ជមាន (Positive Thinking)',
      },
      description: {
        en: 'Cultivating a positive attitude and optimism, committing to continuous learning, approaching problem-solving constructively, and turning challenges into opportunities for personal growth.',
        km: 'ការមានអាកប្បកិរិយាវិជ្ជមាន សុទិដ្ឋិនិយម ការតាំងចិត្តរៀនសូត្រ ការចេះដោះស្រាយបញ្ហា និងការប្រែក្លាយបញ្ហាប្រឈមទៅជាឱកាសអភិវឌ្ឍខ្លួន។',
      },
    },
    {
      id: 'teamwork',
      title: {
        en: 'Teamwork',
        km: 'ការងារជាក្រុម (Teamwork)',
      },
      description: {
        en: 'Collaborating effectively, supporting one another, sharing information, respecting colleagues, and working together toward common goals.',
        km: 'ការសហការគ្នា ការជួយគ្នាទៅវិញទៅមក ការចែករំលែកព័ត៌មាន ការគោរពមិត្តរួមការងារ និងការធ្វើការដើម្បីសម្រេចគោលដៅរួម។',
      },
    },
  ],
  philosophyIntro: {
    en: 'Highlighting the importance of human resource development, Mr. Pich Chetra emphasized that delivering exceptional service does not rely solely on buildings, facilities, or a picturesque location, but primarily on the people who deliver the service directly.',
    km: 'លោក ពេជ្រ ចិត្រា បានលើកឡើងពីសារៈសំខាន់នៃការអភិវឌ្ឍធនធានមនុស្សថា ការផ្ដល់សេវាកម្មល្អមិនមែនអាស្រ័យតែលើអគារ សម្ភារៈ ឬទីតាំងស្អាតស្អំប៉ុណ្ណោះទេ ប៉ុន្តែអាស្រ័យជាចម្បងលើមនុស្សដែលជាអ្នកផ្ដល់សេវាកម្មផ្ទាល់។',
  },
  quote: {
    en: 'Great staff create great service. Great service creates great experiences. And great experiences build guest trust and loyalty.',
    km: 'បុគ្គលិកល្អ បង្កើតសេវាកម្មល្អ។ សេវាកម្មល្អ បង្កើតបទពិសោធន៍ល្អ។ ហើយបទពិសោធន៍ល្អ បង្កើតទំនុកចិត្ត និងភាពស្មោះត្រង់របស់ភ្ញៀវ។',
  },
  quoteAuthor: {
    en: 'Mr. Pich Chetra — Founder, Koh Slaket Studios',
    km: 'លោក ពេជ្រ ចិត្រា — ស្ថាបនិក កោះស្លាកែតស្ទូឌីយោ',
  },
  closingCommitment: {
    en: 'This training initiative reflects Koh Slaket Studio’s ongoing commitment to developing capable, disciplined, ethical, and professional human resources dedicated to providing guests with warm, high-quality hospitality experiences.',
    km: 'ការបណ្ដុះបណ្ដាលនេះ គឺជាផ្នែកមួយនៃការប្ដេជ្ញាចិត្តរបស់កោះស្លាកែតស្ទូឌីយោ ក្នុងការកសាងធនធានមនុស្សប្រកបដោយសមត្ថភាព វិន័យ សីលធម៌ និងវិជ្ជាជីវៈ ដើម្បីផ្ដល់ជូនភ្ញៀវនូវបទពិសោធន៍បដិសណ្ឋារកិច្ចដ៏កក់ក្ដៅ និងមានគុណភាព។',
  },
  closingStatement: {
    label: { en: 'Koh Slaket:', km: 'កោះស្លាកែត៖' },
    text: {
      en: 'Not only creating a beautiful tourist destination, but also empowering people to deliver truly valuable service.',
      km: 'មិនត្រឹមតែបង្កើតទីតាំងទេសចរណ៍ដ៏ស្រស់ស្អាតទេ ប៉ុន្តែថែមទាំងបណ្ដុះបណ្ដាលមនុស្សឱ្យមានសមត្ថភាពក្នុងការផ្ដល់សេវាកម្មដ៏មានតម្លៃ។',
    },
  },
}
