import davitraHeroPhoto from '@/assets/images/davitra insitute photo/10.webp'
import davitraHeroLogo from '@/assets/images/davitra-institute/davitra-institute-hero-logo.webp'

const davitraPhotoModules = import.meta.glob(
  '../../assets/images/davitra insitute photo/*.webp',
  {
    eager: true,
    import: 'default',
  },
)

function naturalCompare(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
}

export const davitraPhotos = Object.entries(davitraPhotoModules)
  .sort(([a], [b]) => naturalCompare(a, b))
  .map(([path, src], idx) => ({
    id: `davitra-photo-${idx}-${path.split('/').pop()}`,
    src,
    frame: 'photo',
    label: {
      en: `Davitra Institute #${idx + 1}`,
      km: `វិទ្យាស្ថានដាវីត្រា #${idx + 1}`,
    },
  }))

export const davitraPhotoCategories = [
  {
    id: 'davitra-gallery',
    label: { en: 'Davitra Institute Photos', km: 'រូបភាពវិទ្យាស្ថានដាវីត្រា' },
    items: davitraPhotos,
  },
]

export const davitraInstituteContent = {
  logo: davitraHeroLogo,
  heroImage: davitraHeroPhoto,
  name: {
    en: 'Davitra Institute',
    km: 'វិទ្យាស្ថានដាវីត្រា',
  },
  motto: {
    en: '“Nurturing Skills and Talent”',
    km: '“បណ្តុះបណ្តាលជំនាញ និងទេពកោសល្យ”',
  },
  profileSectionTitle: {
    en: '1. Institution Profile',
    km: '១. អត្តសញ្ញាណវិទ្យាស្ថាន',
  },
  vision: {
    title: { en: '1. Vision', km: '១. ចក្ខុវិស័យ' },
    text: {
      en: 'Davitra Institute envisions training students and entrepreneurs to develop clear skills and talent so they can compete effectively in the job market and in business. Students and entrepreneurs trained at Davitra Institute will become wise leaders equipped with talent, clear practical skills, and high capability.',
      km: 'វិទ្យាស្ថានដាវីត្រា មានចក្ខុវិស័យក្នុងការបណ្តុះបណ្តាលសិស្សានុសិស្ស និស្សិត និងសហគ្រិន ឱ្យមានទេពកោសល្យ និងមានជំនាញច្បាស់លាស់ ហើយអាចប្រកួតប្រជែងក្នុងទីផ្សារការងារ និងមុខជំនួញបាន។ សិស្សានុសិស្ស និស្សិត និងសហគ្រិនដែលទទួលបានការបណ្តុះបណ្តាលពីវិទ្យាស្ថានដាវីត្រា នឹងក្លាយទៅជាអ្នកដឹកនាំវៃឆ្លាតដែលប្រកបដោយទេពកោសល្យ មានជំនាញច្បាស់លាស់ និងសមត្ថភាពខ្ពស់។',
    },
  },
  mission: {
    title: { en: '2. Mission', km: '២. បេសកកម្ម' },
    items: [
      {
        en: 'Provide dedicated training to students and entrepreneurs led by experienced lecturers who are experts in the fields they teach.',
        km: 'ផ្តល់ការបណ្តុះបណ្តាលដល់សិស្សានុសិស្ស និស្សិត និងសហគ្រិនដោយមានការយកចិត្តទុកដាក់ពីគ្រូឧទ្ទេសដែលមានបទពិសោធន៍ និងជាអ្នកមានជំនាញក្នុងវិស័យដែលខ្លួនបង្រៀន។',
      },
      {
        en: 'Nurture talent and leadership among students and entrepreneurs by integrating arts clubs, sports, public speaking, and performing arts.',
        km: 'បណ្តុះនូវទេពកោសល្យ និងភាពជាអ្នកដឹកនាំរបស់សិស្សានុសិស្ស និស្សិត និងសហគ្រិនតាមរយៈការបញ្ចូលនូវក្លឹបសិក្សាសិល្បៈ កីឡា ការនិយាយជាសាធារណៈ និងការសម្តែង។',
      },
      {
        en: 'Create opportunities to practice and sharpen practical skills through internships directly related to the fields of study.',
        km: 'ការបង្កើតឱ្យមាននូវឱកាសហ្វឹកហាត់ និងដុះខាត់នូវជំនាញតាមរយៈការហាត់ការពាក់ព័ន្ធនឹងជំនាញដែលបានបណ្តុះបណ្តាល។',
      },
      {
        en: 'Strengthen and cultivate strong discipline among students in both academic studies and daily life.',
        km: 'វិទ្យាស្ថានដាវីត្រា ធ្វើការពង្រឹង និងបង្ហាត់បង្រៀនឱ្យសិស្សានុសិស្ស និងនិស្សិតមានវិន័យល្អទាំងក្នុងការសិក្សា និងការរស់នៅប្រចាំថ្ងៃ។',
      },
      {
        en: 'Teach students virtue, ethics, and high professionalism so they succeed in their careers and become well-rounded citizens with knowledge, skills, talent, virtue, compassion, and kindness.',
        km: 'វិទ្យាស្ថានដាវីត្រា ធ្វើការបង្ហាត់បង្រៀនឱ្យសិស្សានុសិស្ស និស្សិតស្វែងយល់ពីគុណធម៌ សីលធម៌ និងមានវិជ្ជាជីវៈខ្ពស់ ដើម្បីធានាថាសិស្ស និស្សិត នឹងទទួលបាននូវភាពជោគជ័យទាំងក្នុងវិស័យការងារ ព្រមទាំងក្លាយជាពលរដ្ឋមួយរូបមានទាំងចំណេះ ជំនាញ ទេពកោសល្យ គុណធម៌ ព្រហ្មវិហារធម៌ និងមេត្តាធម៌។',
      },
    ],
  },
  coreValues: {
    title: { en: '3. Core Values', km: '៣. គុណតម្លៃស្នូល' },
    items: [
      {
        name: { en: 'Discipline', km: 'វិន័យ' },
        desc: {
          en: 'Teachers, students, and staff of the Institute must maintain and uphold discipline both within the Institute and in society.',
          km: 'គ្រូ សិស្សានុសិស្ស និស្សិត និងបុគ្គលិករបស់វិទ្យាស្ថាន ត្រូវមានវិន័យ និងប្រកាន់ខ្ជាប់នូវការគោរពវិន័យទាំងក្នុងវិទ្យាស្ថាន និងនៅក្នុងសង្គម។',
        },
      },
      {
        name: { en: 'Quality', km: 'គុណភាព' },
        desc: {
          en: 'To ensure quality, Davitra Institute places high priority on curriculum design. All curricula at Davitra Institute are developed by experienced subject-matter specialists.',
          km: 'ដើម្បីធានាបាននូវគុណភាព វិទ្យាស្ថានដាវីត្រាយកចិត្តទុកដាក់ខ្ពស់ក្នុងការរៀបចំនូវកម្មវិធីសិក្សា។ កម្មវិធីសិក្សានៃវិទ្យាស្ថានដាវីត្រា ត្រូវបានរៀបចំឡើងដោយគ្រូដែលសុទ្ធតែជាអ្នកជំនាញ និងបទពិសោធន៍ច្រើនឆ្នាំ។',
        },
      },
      {
        name: { en: 'Virtue', km: 'គុណធម៌' },
        desc: {
          en: 'Students, teachers, and staff working at the Institute must embody knowledge, skills, talent, virtue, compassion, and kindness.',
          km: 'ទាំងសិស្សានុសិស្ស និស្សិត គ្រូ និងបុគ្គលិក ដែលបំពេញការងារនៅវិទ្យាស្ថាន ត្រូវមានទាំងចំណេះ ជំនាញ ទេពកោសល្យ គុណធម៌ ព្រហ្មវិហារធម៌ និងមេត្តាធម៌។',
        },
      },
      {
        name: { en: 'Skills & Professionalism', km: 'ជំនាញ និងវិជ្ជាជីវៈ' },
        desc: {
          en: 'Lecturers teaching at Davitra Institute must hold real knowledge and practical skills gained through formal training and real-world experience in their field.',
          km: 'គ្រូដែលធ្វើការបង្ហាត់បង្រៀននៅវិទ្យាស្ថានដាវីត្រា គឺត្រូវតែជាបុគ្គលដែលមានចំណេះ ជំនាញ ដែលបានមកពីការបណ្តុះបណ្តាល និងការបំពេញការងារក្នុងវិស័យដែលខ្លួនធ្វើការបង្ហាត់បង្រៀន។',
        },
      },
      {
        name: { en: 'Talent & Creativity', km: 'ទេពកោសល្យ និងគំនិតច្នៃប្រឌិត' },
        desc: {
          en: 'Alongside real knowledge and practical skills, Davitra Institute encourages students to refine their talents and creativity through dedicated talent classes including modeling, acting & performing arts, singing, and public speaking.',
          km: 'ស្របពេលដែលទទួលបាននូវចំណេះ និងជំនាញពិតប្រាកដ វិទ្យាស្ថានដាវីត្រា ក៏លើកទឹកចិត្ត និងផ្តល់ឱកាសឱ្យសិស្សានុសិស្ស និងនិស្សិតធ្វើការដុះខាត់នូវទេពកោសល្យ និងគំនិតច្នៃប្រឌិតរបស់ខ្លួន តាមរយៈការបង្កើតឱ្យមាននូវកម្មវិធីបណ្តុះនូវទេពកោសល្យនានា។ សិស្សានុសិស្ស និងនិស្សិតអាចជ្រើសរើសចូលរៀនក្នុងថ្នាក់ដែលស្របទៅតាមចំណង់ចំណូលចិត្ត និងទេពកោសល្យរបស់ខ្លួនដែលមានដូចជា៖ ថ្នាក់ដើរបង្ហាញម៉ូត ថ្នាក់សំដែងសិល្បៈ ថ្នាក់ហាត់ច្រៀង ថ្នាក់ហាត់និយាយជាសាធារណៈ។',
        },
      },
      {
        name: { en: 'Diligence & Perseverance', km: 'ឧស្សាហ៍ព្យាយាមតស៊ូអត់ធ្មត់' },
        desc: {
          en: 'To succeed in a profession, career, or business, Davitra Institute students cultivate patience, diligence, and perseverance in both study and work.',
          km: 'ដើម្បីជោគជ័យក្នុងការប្រកបអាជីព ការងារ ឬអាជីវកម្ម សិស្សានុសិស្ស និងនិស្សិតនៃវិទ្យាស្ថានដាវីត្រា ត្រូវបណ្តុះនូវភាពអត់ធ្មត់ និងមានភាពឧស្សាហ៍ព្យាយាមទាំងក្នុងការសិក្សា និងការបំពេញការងារ។',
        },
      },
      {
        name: { en: 'Sports', km: 'កីឡា' },
        desc: {
          en: 'Sports promote good health, sharpen intellect, build spirit, discipline, and communication. Davitra Institute encourages students to participate in swimming, cycling, running, kayaking, volleyball, and table tennis.',
          km: 'កីឡាជួយឱ្យសិស្សានុសិស្ស និងនិស្សិតមានសុខភាពល្អ និងជួយបណ្តុះនូវប្រាជ្ញា ពង្រឹងនូវស្មារតី ការគោរពវិន័យ និងពង្រឹងនូវសមត្ថភាពក្នុងការប្រាស្រ័យទាក់ទងគ្នា។ វិទ្យាស្ថានដាវីត្រា លើកទឹកចិត្ត និងជំរុញឱ្យសិស្សានុសិស្ស និងនិស្សិតមានឱកាសចូលរួមក្នុងសកម្មភាពកីឡាសំបូរបែបដូចជា៖ ការហែលទឹក ជិះកង់ រត់ ចែវទូកកាយ៉ាក់ លេងបាល់ទះ និងលេងប៉េងប៉ុង។',
        },
      },
      {
        name: { en: 'Arts', km: 'សិល្បៈ' },
        desc: {
          en: 'Davitra Institute recognizes the importance and value of arts in daily life. Studying arts fosters creativity, brings joy to learning, reduces stress, enhances memory, and connects students with national culture, traditions, and heritage.',
          km: 'វិទ្យាស្ថានដាវីត្រា ទទួលស្គាល់នូវសារៈសំខាន់ និងតម្លៃនៃសិល្បៈក្នុងជីវិតរស់នៅប្រចាំថ្ងៃ។ ការសិក្សាពីសិល្បៈនឹងជួយឱ្យសិស្សានុសិស្សមានភាពច្នៃប្រឌិត។ ថែមលើនេះ សិល្បៈក៏ជួយបង្កើតឱ្យមាននូវភាពសប្បាយរីករាយក្នុងពេលសិក្សា ជួយកាត់បន្ថយនូវភាពតានតឹង ជួយបង្កើននូវការចងចាំ ព្រមទាំងផ្សារភ្ជាប់សិស្សានុសិស្សទៅនឹងវប្បធម៌ ប្រពៃណី និងទំនៀមទម្លាប់របស់ជាតិផងដែរ។',
        },
      },
    ],
  },
  programsSectionTitle: {
    en: '2. Academic & Training Programs (4 Levels)',
    km: '២. ព័ត៌មានលម្អិតនៃកម្រិតសិក្សាទាំង ៤',
  },
  academyGroup: {
    heading: { en: 'Davitra International Academy', km: 'Davitra International Academy' },
    levels: [
      {
        level: { en: 'Level 1: Kindergarten', km: 'កម្រិតទី ១៖ Kindergarten' },
        status: { en: 'Opening Soon', km: 'ត្រៀមបើកនាពេលខាងមុខ' },
        details: [
          {
            label: { en: 'Admission Age', km: 'អាយុទទួលចូលរៀន' },
            value: { en: 'Ages 3 to under 6 years old', km: '៣ – ក្រោម ៦ ឆ្នាំ' },
          },
          {
            label: { en: 'Program Highlight', km: 'ចំណុចពិសេសនៃកម្មវិធីសិក្សា' },
            value: { en: 'Montessori approach', km: 'បែប Montessori' },
          },
        ],
      },
      {
        level: { en: 'Level 2: General Education (Grades 1 – 12)', km: 'កម្រិតទី ២៖ ចំណេះទូទៅ ថ្នាក់ទី ១ ដល់ទី ១២' },
        status: { en: 'Opening Soon', km: 'ត្រៀមបើកនាពេលខាងមុខ' },
        details: [
          {
            label: { en: 'Curriculum', km: 'កម្មវិធីសិក្សា' },
            value: { en: 'National and International', km: 'ជាតិ និងអន្តរជាតិ' },
          },
          {
            label: { en: 'Program Highlights', km: 'ចំណុចពិសេសនៃកម្មវិធីសិក្សា' },
            value: {
              en: 'Bilingual curriculum supplemented with Science, Life Skills, Sports, and Arts',
              km: 'កម្មវិធីសិក្សាពីរភាសា និងមានបន្ថែមថ្នាក់វិទ្យាសាស្ត្រ បំនិនអប់រំជីវិត កីឡា និងសិល្បៈ',
            },
          },
        ],
      },
    ],
  },
  instituteGroup: {
    heading: { en: 'Davitra Institute', km: 'Davitra Institute' },
    associateDegree: {
      level: { en: 'Level 3: Associate Degree', km: 'កម្រិតទី ៣៖ Associate Degree (បរិញ្ញាបត្ររង)' },
      duration: { en: 'Duration: 2 Years', km: 'រយៈពេលសិក្សា៖ ២ ឆ្នាំ' },
      status: { en: 'Opening Soon', km: 'ត្រៀមបើកនាពេលខាងមុខ' },
      majorsTitle: { en: 'Core Majors Offered', km: 'មុខជំនាញសំខាន់ៗដែលបង្រៀន' },
      majors: [
        { en: 'Computer Science', km: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ (Computer Science)' },
        { en: 'Software Engineering', km: 'វិស្វកម្ម កម្មវិធីកុំព្យូទ័រផ្នែកទន់ (Software Engineering)' },
        { en: 'Media and Communication', km: 'សារគមនាគមន៍ (Media and Communication)' },
        { en: 'Entrepreneurship', km: 'សហគ្រិនភាព (Entrepreneurship)' },
        { en: 'Financial Management', km: 'គ្រប់គ្រងហិរញ្ញវត្ថុ (Financial Management)' },
        { en: 'Hospitality Management', km: 'បដិសណ្ឋារកិច្ច និងគ្រប់គ្រងសណ្ឋាគារ (Hospitality Management)' },
        {
          en: 'English and Chinese for Communication and Translation',
          km: 'ភាសាអង់គ្លេស និងភាសាចិន (English and Chinese for Communication and Translation)',
        },
      ],
    },
    skillsTraining: {
      level: { en: 'Level 4: Skills Training Programs', km: 'កម្រិតទី ៤៖ ថ្នាក់បណ្តុះបណ្តាលជំនាញ' },
      status: { en: 'Opening Soon', km: 'ត្រៀមបើកនាពេលខាងមុខ' },
      tracks: [
        {
          title: {
            en: 'Certificate Program (30 Credits / 450 Hours)',
            km: 'កម្មវិធីសិក្សាថ្នាក់វិញ្ញាបនបត្រ (៣០ ក្រេឌីត / ៤៥០ ម៉ោង)',
          },
          courses: [
            { en: 'Certificate in Media and Communication', km: 'វិញ្ញាបនបត្រជំនាញសារគមនាគមន៍' },
            { en: 'Certificate in English and Translation', km: 'វិញ្ញាបនបត្រជំនាញភាសាអង់គ្លេស និងបកប្រែ' },
            { en: 'Certificate in Financial Management', km: 'វិញ្ញាបនបត្រជំនាញគ្រប់គ្រងហិរញ្ញវត្ថុ' },
            { en: 'Certificate in Entrepreneurship', km: 'វិញ្ញាបនបត្រជំនាញសហគ្រិនភាព' },
            { en: 'Certificate in Hospitality and Hotel Management', km: 'វិញ្ញាបនបត្រជំនាញបដិសណ្ឋារកិច្ច និងគ្រប់គ្រងសណ្ឋាគារ' },
            { en: 'Certificate in Computer Science', km: 'វិញ្ញាបនបត្រជំនាញវិទ្យាសាស្ត្រកុំព្យូទ័រ' },
            { en: 'Certificate in Software Engineering', km: 'វិញ្ញាបនបត្រជំនាញវិស្វកម្ម កម្មវិធីកុំព្យូទ័រផ្នែកទន់' },
          ],
        },
        {
          title: {
            en: 'Higher Certificate Program (15 Credits / 225 Hours)',
            km: 'កម្មវិធីសិក្សាថ្នាក់វិញ្ញាបនបត្រកម្រិតខ្ពស់ (១៥ ក្រេឌីត / ២២៥ ម៉ោង)',
          },
          courses: [
            { en: 'Higher Certificate in Media and Communication', km: 'វិញ្ញាបនបត្រកម្រិតខ្ពស់ជំនាញសារគមនាគមន៍' },
            { en: 'Higher Certificate in English and Translation', km: 'វិញ្ញាបនបត្រកម្រិតខ្ពស់ជំនាញភាសាអង់គ្លេស និងបកប្រែ' },
            { en: 'Higher Certificate in Financial Management', km: 'វិញ្ញាបនបត្រកម្រិតខ្ពស់ជំនាញគ្រប់គ្រងហិរញ្ញវត្ថុ' },
            { en: 'Higher Certificate in Entrepreneurship', km: 'វិញ្ញាបនបត្រកម្រិតខ្ពស់ជំនាញសហគ្រិនភាព' },
            { en: 'Higher Certificate in Hospitality and Hotel Management', km: 'វិញ្ញាបនបត្រកម្រិតខ្ពស់បដិសណ្ឋារកិច្ច និងគ្រប់គ្រងសណ្ឋាគារ' },
            { en: 'Higher Certificate in Computer Science', km: 'វិញ្ញាបនបត្រកម្រិតខ្ពស់ជំនាញវិទ្យាសាស្ត្រកុំព្យូទ័រ' },
            { en: 'Higher Certificate in Software Engineering', km: 'វិញ្ញាបនបត្រកម្រិតខ្ពស់ជំនាញវិស្វកម្ម កម្មវិធីកុំព្យូទ័រផ្នែកទន់' },
          ],
        },
        {
          title: {
            en: 'Short Certificate / Refresher Courses (3 Credits / 45 Hours)',
            km: 'កម្មវិធីសិក្សាថ្នាក់វិញ្ញាបនបត្រ / កម្មវិធីបំប៉ន (៣ ក្រេឌីត / ៤៥ ម៉ោង)',
          },
          courses: [
            { en: 'Certificate in Creative Thinking and Problem Solving', km: 'វិញ្ញាបនបត្រជំនាញការគិតច្នៃប្រឌិត និងការដោះស្រាយបញ្ហា' },
            { en: 'Certificate in English Communication', km: 'វិញ្ញាបនបត្រជំនាញទំនាក់ទំនងភាសាអង់គ្លេស' },
            { en: 'Certificate in English for Hospitality and Hotel Management', km: 'វិញ្ញាបនបត្រជំនាញភាសាអង់គ្លេសសម្រាប់បដិសណ្ឋារកិច្ច និងគ្រប់គ្រងសណ្ឋាគារ' },
            { en: 'Certificate in Corporate Communication Management', km: 'វិញ្ញាបនបត្រជំនាញគ្រប់គ្រងសារគមនាគមន៍ក្នុងក្រុមហ៊ុនឯកជន' },
            { en: 'Certificate in Business English', km: 'វិញ្ញាបនបត្រជំនាញការប្រើប្រាស់ភាសាអង់គ្លេសក្នុងវិស័យជំនួញ' },
            { en: 'Certificate in Program / Event Management', km: 'វិញ្ញាបនបត្រជំនាញគ្រប់គ្រងកម្មវិធី' },
          ],
        },
      ],
    },
  },
}
