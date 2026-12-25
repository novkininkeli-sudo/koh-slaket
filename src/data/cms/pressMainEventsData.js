/**
 * News & Media — Press & Main Events Showcase
 * Sourced from https://www.kouprengpret.com/events/main-events
 */

import { khmerCulturePhotos } from './khmerCultureData'

const pressPhotoModules = import.meta.glob(
  '../../assets/images/press/*/*.webp',
  { eager: true, import: 'default' },
)

const photosByEventId = {}
for (const [pathKey, src] of Object.entries(pressPhotoModules)) {
  const parts = pathKey.split('/')
  const file = parts.pop()
  const eventId = parts.pop()
  if (!photosByEventId[eventId]) photosByEventId[eventId] = []
  photosByEventId[eventId].push({ file, src })
}

for (const list of Object.values(photosByEventId)) {
  list.sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }))
}

const rawPressEvents = [
  {
    "id": "24-dec-2026",
    "dateLabel": {
      "en": "24 December 2026 (Latest)",
      "km": "២៤ ធ្នូ ២០២៦ (ថ្មី)"
    },
    "tabLabel": {
      "en": "24 Dec 2026",
      "km": "២៤ ធ្នូ ២០២៦"
    },
    "badge": {
      "en": "CWEA MOU",
      "km": "អនុស្សរណៈ CWEA"
    },
    "title": {
      "en": "CWEA and KouPrenGPret Partner to Promote Women’s Entrepreneurship and Strengthen Family Harmony",
      "km": "CWEA និង KouPrenGPret រួមគ្នាលើកកម្ពស់សហគ្រិនភាពស្ត្រី និងពង្រឹងសុខដុមរមនាក្នុងគ្រួសារ"
    },
    "paragraphs": {
      "en": [
        "A 3-year strategic partnership connecting women’s economic growth and leadership with human development, family relationships, and sustainable quality of life.",
        "📅 Date: December 24, 2026",
        "Koh Slaket Studios – The Cambodia Women Entrepreneurs Association (CWEA) and KouPrenGPret, a Harmony Development Center, have established a 3-year strategic partnership to promote women’s entrepreneurship, leadership, and professional capacity, while fostering personal development, healthy family relationships, and a sustainable balance between business, work, and personal life.",
        "This partnership combines the core strengths and expertise of both institutions. CWEA brings its network of women entrepreneurs, experience, and business development opportunities, while KouPrenGPret contributes its expertise and experience in human development, marital relationships, family well-being, and building harmony in life.",
        "By integrating the resources, knowledge, experience, and networks of both organizations, this collaboration will provide members with broader development opportunities through training courses, workshops, counseling, mentorship, business networking, and experience-sharing forums.",
        "More importantly, this partnership introduces a fresh perspective on women’s development by not separating professional success from personal quality of life. Women’s economic and professional growth should go hand in hand with physical and mental well-being, healthy spousal relationships, and family stability.",
        "Accordingly, the joint programs will focus on practical business skills—such as leadership, management, innovation, and market linkage—alongside strengthening communication, mutual understanding, ethics, virtues, well-being, and overall quality of life.",
        "Mrs. Chan Davy, Co-founder and President of KouPrenGPret, stated:",
        "“We believe that meaningful success for women should not be measured solely by business or career growth, but must also encompass personal well-being, spousal relationships, and a harmonious family.",
        "Through this partnership, KouPrenGPret aims to complement the development of women’s entrepreneurship and leadership by integrating human development and life harmony, enabling women to thrive in their careers, build strong relationships, and cultivate resilient, harmonious families.”",
        "Lok Chumteav Chan Pheary, President of the Cambodia Women Entrepreneurs Association (CWEA), stated:",
        "“CWEA is committed to expanding knowledge, networks, and opportunities to help Cambodian women entrepreneurs strengthen their capacity, lead, and grow their businesses. Collaborating with KouPrenGPret will broaden the scope of our member support to be more holistic—focusing not only on business success, but also on personal growth, well-being, and family life.",
        "We expect this partnership to become a platform for learning, sharing, and creating new opportunities that deliver tangible benefits to our members and contribute to the sustainable growth of Cambodian women entrepreneurs.”",
        "Key Deliverables of the Collaboration",
        "- Training courses and workshops on entrepreneurship, leadership, business management, and professional development.\n- Programs on personal development, marital relationships, family well-being, and work-life-business balance.\n- Counseling, mentorship, and experience-sharing sessions led by experts and seasoned practitioners.\n- Business networking, partner matching, market exploration, and fostering collaboration among women entrepreneurs.\n- Joint programs connecting career and business success with building healthy, harmonious families.\n- Participation opportunities and special mutually agreed benefits for CWEA members in eligible programs and services.",
        "The partnership between CWEA and KouPrenGPret is not merely about co-implementing activities; it is about uniting strengths and visions to create shared value and positive change in the lives of women, families, and society.",
        "Through this shared commitment, both institutions aim to help build capable, confident, and thriving women who can continue to grow both professionally and personally in harmony and sustainability."
      ],
      "km": [
        "ភាពជាដៃគូយុទ្ធសាស្ត្ររយៈពេល ៣ ឆ្នាំ ដើម្បីភ្ជាប់ការរីកចម្រើនផ្នែកសេដ្ឋកិច្ច និងភាពជាអ្នកដឹកនាំរបស់ស្ត្រី ជាមួយការអភិវឌ្ឍមនុស្ស ទំនាក់ទំនងគ្រួសារ និងគុណភាពជីវិតប្រកបដោយចីរភាព។",
        "📅 កាលបរិច្ឆេទ៖ ថ្ងៃទី២៤ ខែធ្នូ ឆ្នាំ២០២៦",
        "កោះស្លាកែត ស្ទូឌីយោ – សមាគមសហគ្រិនស្ត្រីកម្ពុជា (CWEA) និង KouPrenGPret មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា បានបង្កើតភាពជាដៃគូសហប្រតិបត្តិការរយៈពេល ៣ ឆ្នាំ ដើម្បីរួមចំណែកលើកកម្ពស់សហគ្រិនភាព ភាពជាអ្នកដឹកនាំ និងសមត្ថភាពវិជ្ជាជីវៈរបស់ស្ត្រី ព្រមទាំងជំរុញការអភិវឌ្ឍខ្លួន ទំនាក់ទំនងល្អក្នុងគ្រួសារ និងតុល្យភាពប្រកបដោយចីរភាពរវាងអាជីវកម្ម ការងារ និងជីវិតផ្ទាល់ខ្លួន។",
        "ភាពជាដៃគូនេះ គឺជាការរួមបញ្ចូលចំណុចខ្លាំង និងជំនាញស្នូលរបស់ស្ថាប័នទាំងពីរ ដោយ CWEA នាំមកនូវបណ្តាញសហគ្រិនស្ត្រី បទពិសោធន៍ និងឱកាសក្នុងការអភិវឌ្ឍអាជីវកម្ម ខណៈដែល KouPrenGPret រួមចំណែកតាមរយៈជំនាញ និងបទពិសោធន៍លើការអភិវឌ្ឍមនុស្ស ទំនាក់ទំនងគូស្វាមីភរិយា សុខុមាលភាពគ្រួសារ និងការកសាងសុខដុមរមនាក្នុងជីវិត។",
        "តាមរយៈការរួមបញ្ចូលធនធាន ចំណេះដឹង បទពិសោធន៍ និងបណ្តាញរបស់ស្ថាប័នទាំងពីរ កិច្ចសហប្រតិបត្តិការនេះនឹងបង្កើតឱកាសឱ្យសមាជិកទទួលបានការអភិវឌ្ឍកាន់តែទូលំទូលាយ តាមរយៈវគ្គបណ្តុះបណ្តាល សិក្ខាសាលា ការប្រឹក្សា ការណែនាំ ការតភ្ជាប់បណ្តាញអាជីវកម្ម និងវេទិកាចែករំលែកបទពិសោធន៍។",
        "អ្វីដែលសំខាន់ជាងនេះ គឺភាពជាដៃគូនេះផ្តល់នូវទស្សនៈថ្មីមួយចំពោះការអភិវឌ្ឍស្ត្រី ដោយមិនបែងចែកភាពជោគជ័យក្នុងអាជីពចេញពីគុណភាពជីវិតផ្ទាល់ខ្លួនឡើយ។ ពោលគឺ ការរីកចម្រើនផ្នែកសេដ្ឋកិច្ច និងវិជ្ជាជីវៈរបស់ស្ត្រី គួរតែដើរទន្ទឹមនឹងសុខុមាលភាពផ្លូវកាយ ផ្លូវចិត្ត ទំនាក់ទំនងគូស្វាមីភរិយា និងស្ថិរភាពគ្រួសារ។",
        "ដូច្នេះ កម្មវិធីរួមនឹងផ្តោតលើជំនាញអាជីវកម្មជាក់ស្តែង ដូចជា ភាពជាអ្នកដឹកនាំ ការគ្រប់គ្រង នវានុវត្តន៍ និងការតភ្ជាប់ទីផ្សារ ព្រមជាមួយការពង្រឹងការប្រាស្រ័យទាក់ទង ការយោគយល់គ្នា សីលធម៌ គុណធម៌ សុខុមាលភាព និងគុណភាពជីវិត។",
        "លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងអគ្គនាយិកា KouPrenGPret បានមានប្រសាសន៍ថា៖",
        "«យើងជឿជាក់ថា ភាពជោគជ័យដ៏មានតម្លៃរបស់ស្ត្រី មិនគួរត្រូវបានវាស់វែងត្រឹមតែការរីកចម្រើនក្នុងអាជីវកម្ម ឬអាជីពប៉ុណ្ណោះទេ ប៉ុន្តែត្រូវរួមបញ្ចូលទាំងសុខុមាលភាពផ្ទាល់ខ្លួន ទំនាក់ទំនងគូស្វាមីភរិយា និងគ្រួសារដែលមានសុខដុមរមនាផងដែរ។",
        "តាមរយៈភាពជាដៃគូនេះ KouPrenGPret មានបំណងចូលរួមបំពេញបន្ថែមលើការអភិវឌ្ឍសហគ្រិនភាព និងភាពជាអ្នកដឹកនាំរបស់ស្ត្រី ដោយនាំយកទស្សនៈនៃការអភិវឌ្ឍមនុស្ស និងសុខដុមរមនាក្នុងជីវិតមកភ្ជាប់ជាមួយគ្នា ដើម្បីឱ្យស្ត្រីអាចរីកចម្រើនក្នុងអាជីព មានទំនាក់ទំនងល្អ និងកសាងគ្រួសារដែលមានភាពរឹងមាំ និងសុខដុមរមនា»។",
        "លោកជំទាវ ចាន់ ភារី ប្រធានសមាគមសហគ្រិនស្ត្រីកម្ពុជា (CWEA) បានមានប្រសាសន៍ថា៖",
        "«CWEA ប្តេជ្ញាពង្រីកចំណេះដឹង បណ្តាញ និងឱកាស ដើម្បីជួយឱ្យសហគ្រិនស្ត្រីកម្ពុជាអាចពង្រឹងសមត្ថភាព ដឹកនាំ និងពង្រីកអាជីវកម្មរបស់ខ្លួន។ កិច្ចសហប្រតិបត្តិការជាមួយ KouPrenGPret នឹងជួយពង្រីកវិសាលភាពនៃការគាំទ្រសមាជិកឱ្យកាន់តែគ្រប់ជ្រុងជ្រោយ ដោយមិនត្រឹមតែផ្តោតលើភាពជោគជ័យក្នុងអាជីវកម្មទេ ប៉ុន្តែថែមទាំងលើការអភិវឌ្ឍខ្លួន សុខុមាលភាព និងជីវិតគ្រួសារផងដែរ។",
        "យើងរំពឹងថា ភាពជាដៃគូនេះនឹងក្លាយជាវេទិកានៃការរៀនសូត្រ ការចែករំលែក និងការបង្កើតឱកាសថ្មីៗ ដែលផ្តល់អត្ថប្រយោជន៍ជាក់ស្តែងដល់សមាជិក និងចូលរួមចំណែកដល់ការរីកចម្រើនរបស់សហគ្រិនស្ត្រីកម្ពុជាប្រកបដោយចីរភាព»។",
        "លទ្ធផលសំខាន់ៗដែលកិច្ចសហប្រតិបត្តិការនឹងផ្តល់ជូន",
        "- វគ្គបណ្តុះបណ្តាល និងសិក្ខាសាលាស្តីពីសហគ្រិនភាព ភាពជាអ្នកដឹកនាំ ការគ្រប់គ្រងអាជីវកម្ម និងការអភិវឌ្ឍវិជ្ជាជីវៈ។\n- កម្មវិធីអភិវឌ្ឍខ្លួន ទំនាក់ទំនងគូស្វាមីភរិយា សុខុមាលភាពគ្រួសារ និងតុល្យភាពរវាងការងារ អាជីវកម្ម និងជីវិតផ្ទាល់ខ្លួន។\n- ការប្រឹក្សា ការណែនាំ និងការចែករំលែកបទពិសោធន៍ពីអ្នកជំនាញ និងអ្នកមានបទពិសោធន៍។\n- ការតភ្ជាប់បណ្តាញអាជីវកម្ម ការផ្គូផ្គងដៃគូ ការស្វែងរកទីផ្សារ និងការជំរុញកិច្ចសហការរវាងសហគ្រិនស្ត្រី។\n- កម្មវិធីរួមដែលភ្ជាប់ភាពជោគជ័យក្នុងអាជីព និងអាជីវកម្ម ជាមួយការកសាងគ្រួសារដែលមានសុខុមាលភាព និងសុខដុមរមនា។\n- ឱកាសចូលរួម និងអត្ថប្រយោជន៍ពិសេសតាមការព្រមព្រៀង សម្រាប់សមាជិក CWEA ក្នុងកម្មវិធី និងសេវាកម្មដែលមានលក្ខណៈសម្បត្តិគ្រប់គ្រាន់។",
        "ភាពជាដៃគូរវាង CWEA និង KouPrenGPret មិនមែនគ្រាន់តែជាការរួមគ្នាអនុវត្តសកម្មភាពនោះទេ ប៉ុន្តែជាការភ្ជាប់កម្លាំង និងចក្ខុវិស័យ ដើម្បីបង្កើតគុណតម្លៃរួម និងការផ្លាស់ប្តូរជាវិជ្ជមានក្នុងជីវិតស្ត្រី គ្រួសារ និងសង្គម។",
        "តាមរយៈការប្តេជ្ញាចិត្តរួមនេះ ស្ថាប័នទាំងពីររំពឹងថានឹងចូលរួមកសាងស្ត្រីដែលមានសមត្ថភាព មានភាពជឿជាក់ មានសុខុមាលភាព និងអាចបន្តរីកចម្រើនទាំងក្នុងអាជីព និងជីវិតគ្រួសារ ប្រកបដោយសុខដុមរមនា និងនិរន្តរភាព។"
      ]
    },
    "facebookUrl": "",
    "tiktokUrl": "",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "21-dec-2026",
    "dateLabel": {
      "en": "21 December 2026",
      "km": "២១ ធ្នូ ២០២៦"
    },
    "tabLabel": {
      "en": "21 Dec 2026",
      "km": "២១ ធ្នូ ២០២៦"
    },
    "badge": {
      "en": "Women Leaders",
      "km": "សហគ្រិនស្ត្រីកម្ពុជា"
    },
    "title": {
      "en": "KouPrenGPret Participates in a Gathering with Female Business Leaders and Women Entrepreneurs of Cambodia, Presided Over by Samdech Akka Moha Sena Padei Techo Hun Sen",
      "km": "គូព្រេងព្រឹទ្ធ ចូលរួមក្នុងពិធីសំណេះសំណាលជាមួយស្ត្រីជាថ្នាក់ដឹកនាំក្នុងវិស័យធុរកិច្ច និងសហគ្រិនស្ត្រីកម្ពុជា ក្រោមអធិបតីភាពដ៏ខ្ពង់ខ្ពស់របស់ សម្តេចអគ្គមហាសេនាបតីតេជោ ហ៊ុន សែន"
    },
    "paragraphs": {
      "en": [
        "On the morning of Monday, December 21, 2026, Mrs. Chan Davy, Co-Founder and President of KouPrenGPret – Harmony Development Center, along with board members and numerous KouPrenGPret members, attended a gathering with female business leaders and women entrepreneurs of Cambodia. The event was held under the high presidency of Samdech Akka Moha Sena Padei Techo Hun Sen, President of the Senate of the Kingdom of Cambodia, at the Solidarity Palace in Phnom Penh.",
        "This participation reflects KouPrenGPret’s spirit of solidarity and active engagement in social affairs, as well as its commitment to supporting and promoting the role of women in leadership, business, and national social development.",
        "KouPrenGPret always values the participation of every member in contributing to social activities and building collaborative networks. We firmly believe that the power of solidarity, mutual support, and the sharing of women's capabilities are key factors in strengthening Cambodian women and driving greater social development.",
        "KouPrenGPret – Harmony in Life"
      ],
      "km": [
        "នាព្រឹកថ្ងៃចន្ទ ទី២១ ខែធ្នូ ឆ្នាំ២០២៦ លោកស្រី ច័ន្ទ ដាវី អគ្គនាយិកា គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា ព្រមទាំងសមាជិកក្រុមប្រឹក្សាភិបាល និងសមាជិក គូព្រេងព្រឹទ្ធ ជាច្រើនរូប បានអញ្ជើញចូលរួមក្នុងពិធីសំណេះសំណាលជាមួយស្ត្រីជាថ្នាក់ដឹកនាំក្នុងវិស័យធុរកិច្ច និងសហគ្រិនស្ត្រីកម្ពុជា ក្រោមអធិបតីភាពដ៏ខ្ពង់ខ្ពស់របស់ សម្តេចអគ្គមហាសេនាបតីតេជោ ហ៊ុន សែន ប្រធានព្រឹទ្ធសភានៃព្រះរាជាណាចក្រកម្ពុជា នៅវិមានសាមគ្គីភាព រាជធានីភ្នំពេញ។",
        "ការចូលរួមនេះ ឆ្លុះបញ្ចាំងពីស្មារតីសាមគ្គីភាព និងការចូលរួមយ៉ាងសកម្មរបស់ គូព្រេងព្រឹទ្ធ ក្នុងកិច្ចការសង្គម ព្រមទាំងការគាំទ្រ និងលើកកម្ពស់តួនាទីស្ត្រីក្នុងភាពជាអ្នកដឹកនាំ វិស័យធុរកិច្ច និងការអភិវឌ្ឍសង្គមជាតិ។",
        "គូព្រេងព្រឹទ្ធ តែងតែផ្តល់តម្លៃដល់ការចូលរួមរបស់សមាជិកគ្រប់រូប ក្នុងការរួមចំណែកដល់សកម្មភាពសង្គម និងការកសាងបណ្តាញសហការគ្នា ដោយជឿជាក់ថា កម្លាំងសាមគ្គីភាព ការគាំទ្រគ្នាទៅវិញទៅមក និងការចែករំលែកសមត្ថភាពរបស់ស្ត្រី គឺជាកត្តាសំខាន់ក្នុងការពង្រឹងភាពរឹងមាំរបស់ស្ត្រីកម្ពុជា និងជំរុញការអភិវឌ្ឍសង្គមឱ្យកាន់តែប្រសើរឡើង។",
        "KouPrenGPret – Harmony in Life\nគូព្រេងព្រឹទ្ធ  សុខដុមរមនាក្នុងជីវិត"
      ]
    },
    "facebookUrl": "",
    "tiktokUrl": "",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "17-dec-2026",
    "dateLabel": {
      "en": "17 December 2026",
      "km": "១៧ ធ្នូ ២០២៦"
    },
    "tabLabel": {
      "en": "17 Dec 2026",
      "km": "១៧ ធ្នូ ២០២៦"
    },
    "badge": {
      "en": "KouPrenGPret Wedding",
      "km": "អាពាហ៍ពិពាហ៍គូព្រេងព្រឹទ្ធ"
    },
    "title": {
      "en": "💍 KouPrenGPret Wedding Services — A Timeless Khmer Wedding. A Lifetime of Family Happiness.",
      "km": "💍 អាពាហ៍ពិពាហ៍គូព្រេងព្រឹទ្ធ — អាពាហ៍ពិពាហ៍ខ្មែរ ថែសុភមង្គលគ្រួសារអស់មួយជីវិត!"
    },
    "paragraphs": {
      "en": [
        "💍 KouPrenGPret Wedding Services",
        "A Timeless Khmer Wedding. A Lifetime of Family Happiness.",
        "Enjoy a seamless and stress-free wedding experience with our comprehensive and professional traditional Khmer wedding planning and coordination services, from the initial preparations through to the successful completion of your celebration.",
        "Celebrate your special day at Koh Slaket Studios, a leading cultural and nature resort in Cambodia, where traditional charm meets natural beauty, elegance, and comfort.",
        "Beyond your wedding day, you will become a valued member of the KouPrenGPret community, where meaningful connections and lasting relationships continue to grow.",
        "✨ Comprehensive Traditional Khmer Wedding Packages starting from USD 9,999.",
        "📞 099 656 566\n📩 Contact us today for package details and reservations."
      ],
      "km": [
        "💍 អាពាហ៍ពិពាហ៍គូព្រេងព្រឹទ្ធ",
        "អាពាហ៍ពិពាហ៍ខ្មែរ ថែសុភមង្គលគ្រួសារអស់មួយជីវិត!",
        "ធូរចិត្ត សន្សំថវិកា តែទទួលបានសេវារៀបចំពិធីអាពាហ៍ពិពាហ៍ខ្មែរ ដ៏ពេញលេញ និងប្រកបដោយវិជ្ជាជីវៈ ចាប់ពីការត្រៀមរៀបចំរហូតដល់បញ្ចប់កម្មវិធី។",
        "រួមជាមួយទីតាំងដ៏វិសេសនៅ កោះស្លាកែត ស្ទូឌីយោ រមណីយដ្ឋានវប្បធម៌ និងធម្មជាតិដ៏ស្រស់ស្អាត មានបរិយាកាសបៃតង ស្រស់ស្រាយ និងផាសុកភាព ជាទីតាំងរៀបចំពិធីអាពាហ៍ពិពាហ៍ខ្មែរឈានមុខគេប្រចាំប្រទេសកម្ពុជា។",
        "លើសពីការផ្តល់សេវាកម្មក្នុងថ្ងៃមង្គលការ អ្នកក៏នឹងក្លាយជាសមាជិកដ៏មានតម្លៃនៃសហគមន៍គូព្រេងព្រឹទ្ធ ដែលបន្តបង្កើតទំនាក់ទំនងល្អ និងចំណងមិត្តភាពយូរអង្វែង។",
        "✨ កញ្ចប់រៀបចំពិធីអាពាហ៍ពិពាហ៍គ្រប់ជ្រុងជ្រោយ តម្លៃចាប់ពី $9,999 ឡើងទៅ។",
        "📞 099 656 566\n📩 ផ្ញើសារឥឡូវនេះ សម្រាប់ព័ត៌មានលម្អិត និងការកក់កញ្ចប់។"
      ]
    },
    "facebookUrl": "",
    "tiktokUrl": "",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "05-dec-2026",
    "dateLabel": {
      "en": "05 December 2026",
      "km": "០៥ ធ្នូ ២០២៦"
    },
    "tabLabel": {
      "en": "05 Dec 2026",
      "km": "០៥ ធ្នូ ២០២៦"
    },
    "badge": {
      "en": "UNESCO Meba Procession",
      "km": "ក្បួនដង្ហែផែនមេបា UNESCO"
    },
    "title": {
      "en": "Khmer National Pride, the Honor of Participation, and a Commitment to Preserving Our Cultural Heritage.",
      "km": "មោទនភាពជាតិខ្មែរ កិត្តិយសនៃការចូលរួម និងស្មារតីអភិរក្សមរតកវប្បធម៌ជាតិ។"
    },
    "paragraphs": {
      "en": [
        "Khmer National Pride, the Honor of Participation, and a Commitment to Preserving Our Cultural Heritage.",
        "On 5 December 2026, KouPrenGPret Harmony Development Center was honored to participate in the grand celebration of the “Khmer Wedding,” recognized on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity, following a distinguished invitation from the Ministry of Culture and Fine Arts to take part in the Meba ceremonial procession.",
        "This participation reflects KouPrenGPret’s mission and ongoing commitment through its traditional Khmer wedding packages, initiated to promote, preserve, and carry forward the beautiful customs, traditions, and cultural values of Khmer weddings. These treasured traditions have been passed down from ancient times to the present and deserve to remain a valuable legacy for generations to come.",
        "Furthermore, KouPrenGPret is committed to connecting the richness of Khmer traditions with the development of loving, understanding, and harmonious relationships and families.",
        "Preserving Our Ancestral Heritage. Honoring Our Traditions. Passing Our Cultural Legacy to Future Generations.",
        "KouPrenGPret\nHarmony in Life"
      ],
      "km": [
        "មោទនភាពជាតិខ្មែរ កិត្តិយសនៃការចូលរួម និងស្មារតីអភិរក្សមរតកវប្បធម៌ជាតិ។",
        "នាថ្ងៃទី៥ ខែធ្នូ ឆ្នាំ២០២៦ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា មានកិត្តិយសចូលរួមក្នុងមហាព្រឹត្តិការណ៍អបអរសាទរ «អាពាហ៍ពិពាហ៍ខ្មែរ» ដែលត្រូវបានចុះក្នុងបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិរបស់ UNESCO តាមរយៈការអញ្ជើញដ៏ខ្ពង់ខ្ពស់ពីក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ ដើម្បីចូលរួមក្នុងក្បួនដង្ហែផែនមេបា។",
        "ការចូលរួមនេះ ស្របនឹងបេសកកម្ម និងសកម្មភាពរបស់គូព្រេងព្រឹទ្ធ ដែលបានផ្តួចផ្តើមរៀបចំកញ្ចប់អាពាហ៍ពិពាហ៍ខ្មែរបែបប្រពៃណី ដោយផ្តោតលើការលើកតម្កើង អភិរក្ស និងបន្តនូវទំនៀមទម្លាប់ ប្រពៃណី និងគុណតម្លៃដ៏ល្អផូរផង់នៃអាពាហ៍ពិពាហ៍ខ្មែរ ដែលបានបន្សល់ទុកពីបុរាណកាល រហូតដល់បច្ចុប្បន្ន និងបន្តជាកេរដំណែលដ៏មានតម្លៃសម្រាប់មនុស្សជំនាន់ក្រោយ។",
        "ជាមួយគ្នានេះ គូព្រេងព្រឹទ្ធប្តេជ្ញាចិត្តក្នុងការភ្ជាប់តម្លៃប្រពៃណីខ្មែរទៅនឹងការកសាងជីវិតគូ និងគ្រួសារប្រកបដោយសេចក្តីស្រឡាញ់ ការយោគយល់ និងសុខដុមរមនា។",
        "ថែរក្សាមរតកដូនតា លើកតម្កើងតម្លៃប្រពៃណី និងបន្តកេរដំណែលវប្បធម៌ខ្មែរទៅអនាគត។",
        "គូព្រេងព្រឹទ្ធ\nសុខដុមរមនាក្នុងជីវិត"
      ]
    },
    "facebookUrl": "https://www.facebook.com/share/v/1ELm5Y4qUu/",
    "tiktokUrl": "https://vt.tiktok.com/ZSs3GHJPf/",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "03-dec-2026",
    "dateLabel": {
      "en": "03 December 2026",
      "km": "០៣ ធ្នូ ២០២៦"
    },
    "tabLabel": {
      "en": "03 Dec 2026",
      "km": "០៣ ធ្នូ ២០២៦"
    },
    "badge": {
      "en": "Profile Frame UNESCO",
      "km": "ប្តូរប្រូហ្វាល់ UNESCO"
    },
    "title": {
      "en": "Let’s all join together in changing our profile pictures to celebrate the inscription of “Khmer Traditional Wedding” on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity, announced in Xiamen, People’s Republic of China, on December 2, 2026.",
      "km": "តស់ៗ! នាំគ្នាប្តូរប្រូហ្វាល់ទាំងអស់គ្នាដើម្បីអបអរសាទរ ការដាក់បញ្ចូល “អាពាហ៍ពិពាហ៍ខ្មែរ” ជាសម្បត្តិបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិ របស់អង្គការយូណេស្កូ នៅទីក្រុងXiamen សាធារណរដ្ឋប្រជាមានិតចិន នៅថ្ងៃទី២ ខែធ្នូ ឆ្នាំ២០២៦"
    },
    "paragraphs": {
      "en": [
        "Let’s all join together in changing our profile pictures to celebrate the inscription of “Khmer Traditional Wedding” on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity, announced in Xiamen, People’s Republic of China, on December 2, 2026.",
        "Upload your photo via the link below to generate your commemorative profile frame and show your support for Khmer Traditional Wedding!"
      ],
      "km": [
        "តស់ៗ! នាំគ្នាប្តូរប្រូហ្វាល់ទាំងអស់គ្នាដើម្បីអបអរសាទរ ការដាក់បញ្ចូល “អាពាហ៍ពិពាហ៍ខ្មែរ” ជាសម្បត្តិបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិ របស់អង្គការយូណេស្កូ នៅទីក្រុង Xiamen សាធារណរដ្ឋប្រជាមានិតចិន នៅថ្ងៃទី២ ខែធ្នូ ឆ្នាំ២០២៦។",
        "សូមចូលរួមបង្ហោះរូបភាពរបស់អ្នកតាមរយៈតំណភ្ជាប់ខាងក្រោម ដើម្បីបង្កើតស៊ុមប្រូហ្វាល់អបអរសាទរ និងគាំទ្រ “អាពាហ៍ពិពាហ៍ខ្មែរ” ទាំងអស់គ្នា!"
      ]
    },
    "facebookUrl": "",
    "tiktokUrl": "",
    "externalLinkUrl": "",
    "externalLinkLabel": {
      "en": "Upload Photo & Add Frame",
      "km": "បង្ហោះរូបភាព (Upload Photo)"
    }
  },
  {
    "id": "02-dec-2026",
    "dateLabel": {
      "en": "02 December 2026",
      "km": "០២ ធ្នូ ២០២៦"
    },
    "tabLabel": {
      "en": "02 Dec 2026",
      "km": "០២ ធ្នូ ២០២៦"
    },
    "badge": {
      "en": "UNESCO Khmer Wedding",
      "km": "UNESCO អាពាហ៍ពិពាហ៍ខ្មែរ"
    },
    "title": {
      "en": "Congratulations on the Recognition of “Khmer Wedding” as an Intangible Cultural Heritage of Humanity by UNESCO!",
      "km": "អបអរសាទរ «អាពាហ៍ពិពាហ៍ខ្មែរ» ដែលត្រូវបានចុះក្នុងបញ្ជីសម្បត្តិបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិរបស់អង្គការយូណេស្កូ (UNESCO)✨"
    },
    "paragraphs": {
      "en": [
        "KouPrenGPret – Harmony Development Center proudly joins the Cambodian people in celebrating this remarkable achievement, which represents a great source of national pride and international recognition of Cambodia’s rich cultural heritage, beautiful traditions, customs, and unique national identity.",
        "As a center dedicated to promoting harmony in couples and family life, we take great pride in supporting the preservation, promotion, and continuation of the beautiful values of Khmer marriage traditions, ensuring that this precious cultural heritage will be passed down from generation to generation.",
        "Khmer Wedding is more than just a ceremony marking the beginning of a new family; it symbolizes love, respect, family unity, commitment, and the precious cultural identity of the Khmer people.",
        "❤️ KouPrenGPret promoting Love, Family Harmony, and Khmer Cultural Heritage."
      ],
      "km": [
        "មជ្ឈមណ្ឌលសុខដុមរមនា គូព្រេងព្រឹទ្ធ សូមចូលរួមអបអរសាទរយ៉ាងក្លៀវក្លាចំពោះសមិទ្ធផលដ៏មានតម្លៃនេះ ដែលជាមោទនភាពដ៏ធំធេងរបស់ប្រជាជនកម្ពុជា និងជាការទទួលស្គាល់នូវតម្លៃដ៏វិសេសវិសាលនៃប្រពៃណី ទំនៀមទម្លាប់ ពិធីការដ៏ល្អផូរផង់ ព្រមទាំងអត្តសញ្ញាណវប្បធម៌ខ្មែរដែលបានបន្សល់ទុកពីដូនតា។",
        "ក្នុងនាមជាមជ្ឈមណ្ឌលដែលលើកកម្ពស់សុខដុមរមនាក្នុងជីវិតគូ និងគ្រួសារ យើងខ្ញុំមានមោទនភាព និងប្តេជ្ញាចូលរួមថែរក្សា លើកតម្កើង និងបន្តផ្សព្វផ្សាយតម្លៃនៃអាពាហ៍ពិពាហ៍ខ្មែរ ដើម្បីឱ្យប្រពៃណីដ៏ផូរផង់នេះបន្តស្ថិតស្ថេរ និងត្រូវបានបន្តពីមួយជំនាន់ទៅមួយជំនាន់។",
        "អាពាហ៍ពិពាហ៍ខ្មែរ មិនត្រឹមតែជាពិធីបង្កើតគ្រួសារថ្មីប៉ុណ្ណោះទេ ប៉ុន្តែជាការបង្ហាញពីសេចក្តីស្រឡាញ់ ការគោរព ការផ្សារភ្ជាប់រវាងគ្រួសារ និងតម្លៃវប្បធម៌ជាតិខ្មែរ។",
        "❤️ គូព្រេងព្រឹទ្ធ – រួមគ្នាថែរក្សាតម្លៃស្នេហា គ្រួសារ និងវប្បធម៌ខ្មែរ។"
      ]
    },
    "facebookUrl": "https://www.facebook.com/share/v/1A5MP1Nm5x/",
    "tiktokUrl": "",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "28-nov-2026",
    "dateLabel": {
      "en": "28 November 2026",
      "km": "២៨ វិច្ឆិកា ២០២៦"
    },
    "tabLabel": {
      "en": "28 Nov 2026",
      "km": "២៨ វិច្ឆិកា ២០២៦"
    },
    "badge": {
      "en": "Grand Wedding",
      "km": "មង្គលការធំ"
    },
    "title": {
      "en": "Congratulations and Participation in the Grand Wedding Ceremony at KouPrenGPret Harmony Development Center – Koh Slaket Studios",
      "km": "អបអរសាទរ និងចូលរួមក្នុងពិធីមង្គលការដ៏មហោឡារិក នៅគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា កោះស្លាកែតស្ទូឌីយោ"
    },
    "paragraphs": {
      "en": [
        "On November 28, 2026, Mrs. Chan Davy, Co-Founder and Executive Director of KouPrenGPret Harmony Development Center, together with the Board of Directors (BOD), working team, and beloved members of KouPrenGPret, had the honor of attending and celebrating the grand Cambodian wedding under the high presidency of H.E. Kittisethabandit Cham Prasidh, Supreme Privy Counselor to His Majesty the King, encompassing all sacred Khmer traditions: Buddhist Blessing (Soat Mon), Kroung Pealy, Golden & Elephant Gate Opening, Phka Sla, Hair-Styling ceremonies, and the symbolic tradition of “Preah Thong Holding Neang Neak’s Sbai” held at Koh Slaket Studios in an atmosphere of warmth and joyful celebration.",
        "“Preah Thong Holding Neang Neak’s Sbai” symbolizes love, loyalty, unity, mutual respect, and the sacred bond of marriage rooted in ancient Khmer origin legend—reflecting KouPrenGPret’s enduring commitment to preserving and passing down Khmer cultural heritage and national identity to future generations.",
        "On this special and memorable occasion, we extend our heartfelt congratulations and best wishes to the newlyweds for everlasting love, faithfulness, mutual respect, happiness, prosperity, and lifelong harmony."
      ],
      "km": [
        "នាថ្ងៃទី២៨ ខែវិច្ឆិកា ឆ្នាំ២០២៦ លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងអគ្គនាយិកា នៃមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា គូព្រេងព្រឹទ្ធ (KouPrenGPret Harmony Development Center) រួមជាមួយក្រុមប្រឹក្សាភិបាល (BOD) ក្រុមការងារ និងសមាជិកជាទីស្រឡាញ់នៃគូព្រេងព្រឹទ្ធ បានអញ្ជើញចូលរួមអបអរសាទរក្នុងពិធីមង្គលការដ៏មហោឡារិក ក្រោមអធិបតីភាពដ៏ខ្ពង់ខ្ពស់របស់ ឯកឧត្តមកិត្តិសេដ្ឋាបណ្ឌិត ចម ប្រសិទ្ធ ឧត្តមប្រឹក្សាផ្ទាល់ព្រះមហាក្សត្រ ព្រមទាំងគ្រប់ពិធីប្រពៃណីខ្មែរដ៏មានអត្ថន័យ រួមមាន៖ ពិធីសូត្រមន្ត ពិធីប្រុងពាលី ពិធីបើករបងមាសរបងដំរី ពិធីកាត់ផ្កាស្លា ពិធីសម្អាងកេសា និងប្រពៃណី «ព្រះថោងតោងស្បៃ» ដែលបានប្រារព្ធឡើងនៅកោះស្លាកែតស្ទូឌីយោ ក្នុងបរិយាកាសប្រកបដោយភាពស្និទ្ធស្នាល កក់ក្តៅ និងពោរពេញដោយក្តីសោមនស្សរីករាយ។",
        "«ព្រះថោងតោងស្បៃ» គឺជានិមិត្តរូបដ៏មានអត្ថន័យជ្រាលជ្រៅ ដែលផ្សារភ្ជាប់ទៅនឹងដំណាលរឿងព្រេងអំពីដើមកំណើតនគរខ្មែរ តំណាងឱ្យសេចក្តីស្រឡាញ់ ភាពស្មោះត្រង់ ការរួមរស់ជាធ្លុងមួយ និងចំណងអាពាហ៍ពិពាហ៍។ ពិធីដ៏មានអត្ថន័យនេះ ក៏ជាការរួមចំណែកថែរក្សា លើកតម្កើង និងបន្តផ្សព្វផ្សាយមរតកវប្បធម៌ និងអត្តសញ្ញាណជាតិខ្មែរ ដល់កូនចៅជំនាន់ក្រោយ។",
        "ក្នុងឱកាសដ៏វិសេសវិសាលនេះ យើងខ្ញុំសូមចូលរួមអបអរសាទរ និងប្រសិទ្ធពរជ័យជូនដល់គូស្វាមីភរិយាថ្មី សូមឱ្យមានសេចក្តីស្រឡាញ់ដ៏ជ្រាលជ្រៅ ភាពស្មោះត្រង់ ការគោរព និងការយោគយល់គ្នាទៅវិញទៅមក ព្រមទាំងទទួលបានសុភមង្គល សុខភាពល្អ ភាពរុងរឿង និងសុខដុមរមនាក្នុងជីវិតគូជារៀងរហូត។"
      ]
    },
    "facebookUrl": "https://www.facebook.com/share/v/19wCUns8yi/",
    "tiktokUrl": "",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "24-nov-2026",
    "dateLabel": {
      "en": "24 November 2026",
      "km": "២៤ វិច្ឆិកា ២០២៦"
    },
    "tabLabel": {
      "en": "24 Nov 2026",
      "km": "២៤ វិច្ឆិកា ២០២៦"
    },
    "badge": {
      "en": "Lord Vishnu",
      "km": "ព្រះវិស្ណុ"
    },
    "title": {
      "en": "Participation in the Groundbreaking Ceremony for the Construction of the Monumental Statue of Lord Vishnu",
      "km": "ការចូលរួមអបអរសាទរ ក្នុងពិធីបញ្ចុះបឋមសិលា សាងសង់រូបសំណាកព្រះបរមរូបព្រះវិស្ណុ"
    },
    "paragraphs": {
      "en": [
        "Participation in the Groundbreaking Ceremony for the Construction of the Monumental Statue of Lord Vishnu",
        "On the morning of Tuesday, 24 November 2026, Mrs. Chan Davy, Co-Founder and President of KouPrenGPret Harmony Development Center, together with members of the Board of Directors and approximately 20 KouPrenGPret members, attended the groundbreaking ceremony for the construction of the monumental statue of Lord Vishnu, held under the distinguished presidency of Samdech Kittisangahabandit Men Sam An, Supreme Advisor to His Majesty the King.",
        "The meaningful ceremony took place at Techo Samadhi Ditthi Pagoda, also known as Wat Ou Soche, located in the 9NG Development Zone, Vihear Suork Cheung Village, Vihear Suork Commune, Ksach Kandal District, Kandal Province. The event was attended by senior leaders, government officials, Oknhas, Lok Chumteavs, and numerous distinguished guests from Cambodia and abroad.",
        "Lord Vishnu: A Symbol of Preservation, Protection, and Cosmic Harmony",
        "In Hinduism, Lord Vishnu, also known as Narayana, is one of the principal deities of the Trimurti. He is revered as the preserver and protector of the universe, symbolizing the maintenance of cosmic balance, order, and harmony.",
        "The worship of Lord Vishnu is deeply rooted in Cambodia's history and civilization. From the pre-Angkorian period through the Angkorian era, Vishnu has been represented in ancient sculptures, religious art, and Khmer temple architecture. Most notably, Angkor Wat, constructed during the reign of King Suryavarman II, has a significant historical and religious association with the worship of Lord Vishnu.",
        "These cultural and religious legacies reflect not only the spiritual beliefs of our Khmer ancestors but also their wisdom, artistic excellence, architectural achievements, and national civilizational identity, passed down through generations. Although Buddhism is the predominant religion in present-day Cambodia, the influence of Hindu traditions remains deeply embedded in Khmer culture, customs, and civilizational heritage.",
        "The 15-metre-tall bronze statue of Lord Vishnu represents a meaningful achievement of Cambodia–India cooperation. The initiative aims to promote religious values, preserve national identity, and contribute to the conservation of Khmer cultural heritage, ensuring that this legacy remains vibrant and meaningful for future generations.",
        "For KouPrenGPret, participation in this significant ceremony represents more than an expression of respect and support for the preservation of national cultural heritage. It also reflects our appreciation of the historical roots, beliefs, traditions, and civilizational legacy of our Khmer ancestors.",
        "We firmly believe that preserving the heritage of the past is essential to safeguarding our identity in the present and laying a strong foundation for the future. Respect for beliefs, appreciation of cultural values, solidarity, and mutual understanding are vital forces in contributing to a society founded on harmony, peace, and respect for human dignity.",
        "Building Harmony. Preserving Cultural Heritage. Contributing to Better Lives and a Better Society.",
        "Harmony in Life"
      ],
      "km": [
        "នាព្រឹកថ្ងៃអង្គារ ទី២៤ ខែវិច្ឆិកា ឆ្នាំ២០២៦ លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងអគ្គនាយិកាគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា រួមជាមួយសមាជិកក្រុមប្រឹក្សាភិបាល និងសមាជិកគូព្រេងព្រឹទ្ធប្រមាណ ២០ រូប បានអញ្ជើញចូលរួមក្នុងពិធីបញ្ចុះបឋមសិលា សាងសង់រូបសំណាកព្រះបរមរូបព្រះវិស្ណុ ក្រោមអធិបតីភាពដ៏ខ្ពង់ខ្ពស់របស់ សម្ដេចកិត្តិសង្គហបណ្ឌិត ម៉ែន សំអន ឧត្តមប្រឹក្សាផ្ទាល់ព្រះមហាក្សត្រ។",
        "ពិធីដ៏មានអត្ថន័យនេះ បានប្រារព្ធឡើងនៅវត្តតេជោសម្មាទិដ្ឋិ ហៅវត្តឳសុច ស្ថិតក្នុងតំបន់អភិវឌ្ឍន៍ ៩អិនជី ភូមិវិហារសួគ៌ជើង ឃុំវិហារសួគ៌ ស្រុកខ្សាច់កណ្តាល ខេត្តកណ្តាល ដោយមានការអញ្ជើញចូលរួមពីសំណាក់ថ្នាក់ដឹកនាំជាន់ខ្ពស់ មន្ត្រីរាជការ ឧកញ៉ា លោកជំទាវ ព្រមទាំងភ្ញៀវកិត្តិយសជាតិ និងអន្តរជាតិជាច្រើនរូប។",
        "ព្រះវិស្ណុ៖ និមិត្តរូបនៃការថែរក្សា ការការពារ និងសុខដុមរមនានៃលោក",
        "ក្នុងជំនឿព្រហ្មញ្ញសាសនា ព្រះវិស្ណុ ឬព្រះនារាយណ៍ គឺជាទេពសំខាន់មួយអង្គក្នុងចំណោមព្រះត្រៃមូរតិ ដែលត្រូវបានគោរពក្នុងនាមជាទេពថែរក្សា និងការពារលោក ព្រមទាំងជានិមិត្តរូបនៃការរក្សាលំនឹង សណ្តាប់ធ្នាប់ និងសុខដុមរមនានៃចក្រវាល។",
        "ជំនឿលើព្រះវិស្ណុមានឫសគល់យ៉ាងជ្រាលជ្រៅក្នុងប្រវត្តិសាស្ត្រ និងអរិយធម៌ខ្មែរ។ ចាប់តាំងពីសម័យមុនអង្គរ រហូតដល់សម័យអង្គរ ព្រះវិស្ណុត្រូវបានបង្ហាញតាមរយៈចម្លាក់បុរាណ សិល្បៈសាសនា និងស្ថាបត្យកម្មប្រាសាទខ្មែរ។ ជាពិសេស ប្រាសាទអង្គរវត្ត ដែលត្រូវបានកសាងឡើងក្នុងរាជ្យព្រះបាទសូរ្យវរ្ម័នទី២ ក៏មានទំនាក់ទំនងយ៉ាងសំខាន់ជាមួយជំនឿលើព្រះវិស្ណុផងដែរ។",
        "មរតកទាំងនេះមិនត្រឹមតែបង្ហាញពីជំនឿសាសនារបស់បុព្វបុរសខ្មែរប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងឆ្លុះបញ្ចាំងពីប្រាជ្ញា សិល្បៈ ស្នាដៃស្ថាបត្យកម្ម និងអត្តសញ្ញាណអរិយធម៌ជាតិ ដែលបានបន្តបន្សល់ទុកពីមួយជំនាន់ទៅមួយជំនាន់។ ទោះបីជាកម្ពុជាបច្ចុប្បន្នជាប្រទេសដែលប្រជាជនភាគច្រើនកាន់ព្រះពុទ្ធសាសនាក៏ដោយ ក៏ស្រទាប់ជំនឿព្រហ្មញ្ញសាសនាបានបន្សល់នូវឥទ្ធិពលយ៉ាងសំខាន់ក្នុងវប្បធម៌ ប្រពៃណី និងស្មារតីអរិយធម៌ខ្មែរ។",
        "រូបសំណាកព្រះបរមរូបព្រះវិស្ណុ ដែលសាងសង់ឡើងពីស្ពាន់ មានកម្ពស់ ១៥ ម៉ែត្រ គឺជាសមិទ្ធផលដ៏មានអត្ថន័យនៃកិច្ចសហប្រតិបត្តិការកម្ពុជា-ឥណ្ឌា ដែលមានគោលបំណងលើកតម្កើងតម្លៃជំនឿសាសនា ថែរក្សាអត្តសញ្ញាណជាតិ និងរួមចំណែកអភិរក្សបេតិកភណ្ឌវប្បធម៌ខ្មែរ ឱ្យបន្តរស់រវើក និងមានតម្លៃសម្រាប់កូនចៅជំនាន់ក្រោយ។",
        "សម្រាប់គូព្រេងព្រឹទ្ធ ការចូលរួមក្នុងពិធីដ៏មានអត្ថន័យនេះ មិនត្រឹមតែជាការបង្ហាញនូវការគោរព និងការគាំទ្រចំពោះសកម្មភាពអភិរក្សបេតិកភណ្ឌវប្បធម៌ជាតិប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងជាការបង្ហាញពីការយល់ដឹង និងការឱ្យតម្លៃចំពោះឫសគល់ប្រវត្តិសាស្ត្រ ជំនឿ ប្រពៃណី និងមរតកអរិយធម៌របស់ដូនតាខ្មែរ។",
        "យើងជឿជាក់ថា ការថែរក្សាមរតកអតីតកាល គឺជាការរក្សាអត្តសញ្ញាណបច្ចុប្បន្ន និងជាការបណ្តុះគ្រឹះដ៏រឹងមាំសម្រាប់អនាគត។ ការគោរពជំនឿ ការផ្តល់តម្លៃដល់វប្បធម៌ និងការរស់នៅដោយសាមគ្គីភាព និងការយោគយល់គ្នា គឺជាកម្លាំងសំខាន់ក្នុងការរួមចំណែកកសាងសង្គមមួយប្រកបដោយសុខដុមរមនា សន្តិភាព និងការគោរពតម្លៃមនុស្សជាតិ។",
        "កសាងភាពសុខដុមរមនា ថែរក្សាមរតកវប្បធម៌ និងរួមចំណែកផ្លាស់ប្តូរជីវិត និងសង្គមឱ្យកាន់តែប្រសើរ។",
        "សុខដុមរមនាក្នុងជីវិត\nHarmony in Life"
      ]
    },
    "facebookUrl": "https://www.facebook.com/share/v/1ELm5Y4qUu/",
    "tiktokUrl": "https://vt.tiktok.com/ZSs3GHJPf/",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "23-nov-2026",
    "dateLabel": {
      "en": "23 November 2026",
      "km": "២៣ វិច្ឆិកា ២០២៦"
    },
    "tabLabel": {
      "en": "23 Nov 2026",
      "km": "២៣ វិច្ឆិកា ២០២៦"
    },
    "badge": {
      "en": "LerTeuk",
      "km": "LerTeuk"
    },
    "title": {
      "en": "Official Grand Opening of LerTeuk Restaurant",
      "km": "អបអរសាទរ ពិធីបើកសម្ពោធជាផ្លូវការភោជនីយដ្ឋាន លឺទឹក (LerTeuk Restaurant)"
    },
    "paragraphs": {
      "en": [
        "Congratulations on the Official Grand Opening of LerTeuk Restaurant",
        "November 23, 2026",
        "Today marks another meaningful milestone for the KouPrenGPret Harmony Development Center in creating a space that offers delicious flavors, a warm atmosphere, and opportunities for harmonious gatherings.",
        "LerTeuk Restaurant is not only a place to dine, but also a space to:",
        "- Gather with family and loved ones.\n- Build friendships and strengthen relationships.\n- Share ideas, experiences, and business opportunities.\n- Enjoy delicious food and warm, welcoming service.",
        "We believe that creating a great gathering place is part of building harmonious families, communities, and society.",
        "We extend our deepest gratitude to the leadership, team members, partners, and all distinguished guests who participated, supported, and made this event a great success.",
        "Welcome to LerTeuk Restaurant!",
        "LerTeuk — Where flavor, warmth, and friendship come together in harmony."
      ],
      "km": [
        "អបអរសាទរ ពិធីបើកសម្ពោធជាផ្លូវការភោជនីយដ្ឋាន លឺទឹក (LerTeuk Restaurant)",
        "ថ្ងៃទី២៣ ខែវិច្ឆិកា ឆ្នាំ២០២៦",
        "ថ្ងៃនេះ គឺជាព្រឹត្តិការណ៍ដ៏មានអត្ថន័យមួយទៀតរបស់ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍ គូព្រេងព្រឹទ្ធ (KouPrenGPret Harmony Development Center) ក្នុងការបង្កើតទីតាំងមួយដែលផ្តល់ជូននូវរសជាតិអាហារ បរិយាកាសកក់ក្តៅ និងឱកាសនៃការជួបជុំប្រកបដោយភាពសុខដុមរមនា។",
        "LerTeuk Restaurant មិនត្រឹមតែជាកន្លែងទទួលទានអាហារប៉ុណ្ណោះទេ ប៉ុន្តែជាកន្លែងសម្រាប់៖",
        "- ជួបជុំគ្រួសារ និងមនុស្សជាទីស្រឡាញ់។\n- បង្កើតមិត្តភាព និងពង្រឹងទំនាក់ទំនង។\n- ចែករំលែកគំនិត បទពិសោធន៍ និងឱកាសអាជីវកម្ម។",
        "រីករាយជាមួយម្ហូបអាហារ និងសេវាកម្មប្រកបដោយភាពកក់ក្តៅ។",
        "យើងជឿជាក់ថា ការបង្កើតកន្លែងជួបជុំដ៏ល្អមួយ គឺជាផ្នែកមួយនៃការកសាងគ្រួសារ សហគមន៍ និងសង្គមប្រកបដោយសុខដុមរមនា។",
        "សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះថ្នាក់ដឹកនាំ ក្រុមការងារ ដៃគូសហការ និងភ្ញៀវកិត្តិយសទាំងអស់ ដែលបានចូលរួមគាំទ្រ និងធ្វើឱ្យព្រឹត្តិការណ៍នេះប្រព្រឹត្តទៅដោយជោគជ័យ。",
        "សូមស្វាគមន៍មកកាន់ LerTeuk Restaurant!\nLerTeuk — ទីកន្លែងដែលរសជាតិ ភាពកក់ក្តៅ និងមិត្តភាព ជួបគ្នាក្នុងភាពសុខដុមរមនា។"
      ]
    },
    "facebookUrl": "https://www.facebook.com/share/v/1ELm5Y4qUu/",
    "tiktokUrl": "https://vt.tiktok.com/ZSs3GHJPf/",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "22-nov-2026",
    "dateLabel": {
      "en": "22 November 2026",
      "km": "២២ វិច្ឆិកា ២០២៦"
    },
    "tabLabel": {
      "en": "22 Nov 2026",
      "km": "២២ វិច្ឆិកា ២០២៦"
    },
    "badge": {
      "en": "CEO Visit",
      "km": "CEO Visit"
    },
    "title": {
      "en": "A Visit and Knowledge Exchange at KouPrenGPret Harmony Development Center",
      "km": "ដំណើរទស្សនកិច្ច និងការផ្លាស់ប្តូរចំណេះដឹងនៅ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា"
    },
    "paragraphs": {
      "en": [
        "On the 22nd November 2026",
        "A Visit and Knowledge Exchange at KouPrenGPret Harmony Development Center",
        "KouPrenGPret Harmony Development Center is honored and delighted to have welcomed the leadership team of CEO Institute for a visit to our Center.",
        "This visit provided a valuable opportunity to exchange knowledge, experiences, and perspectives, while exploring potential areas of future collaboration in leadership development, institutional management, human resource development, and creating shared value for society.",
        "We firmly believe that knowledge sharing, the exchange of experiences, and building partnerships based on mutual trust are essential foundations for fostering development and achieving sustainable growth.",
        "KouPrenGPret would like to express its sincere appreciation to the leadership team of CEO Institute for their valuable time and for honoring our Center with their visit. We hope that this meaningful engagement will mark the beginning of a positive relationship and fruitful collaboration in the future.",
        "Harmony in Life\nសុខដុមរមនាក្នុងជីវិត"
      ],
      "km": [
        "ថ្ងៃទី២២ ខែវិច្ឆិកា ឆ្នាំ២០២៦",
        "ដំណើរទស្សនកិច្ច និងការផ្លាស់ប្តូរចំណេះដឹងនៅ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា",
        "គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា មានកិត្តិយស និងសេចក្តីសោមនស្សរីករាយ ដែលបានទទួលស្វាគមន៍ដំណើរទស្សនកិច្ចរបស់ថ្នាក់ដឹកនាំ នៃវិទ្យាស្ថានស៊ីអ៊ីអូ។",
        "ដំណើរទស្សនកិច្ចនេះ គឺជាឱកាសដ៏មានតម្លៃសម្រាប់ការផ្លាស់ប្តូរចំណេះដឹង បទពិសោធន៍ និងទស្សនវិស័យ ព្រមទាំងការពិភាក្សាស្វែងរកលទ្ធភាពនៃកិច្ចសហប្រតិបត្តិការនាពេលអនាគត ក្នុងវិស័យអភិវឌ្ឍភាពជាអ្នកដឹកនាំ ការគ្រប់គ្រងស្ថាប័ន ការអភិវឌ្ឍធនធានមនុស្ស និងការរួមចំណែកបង្កើតតម្លៃជាវិជ្ជមានសម្រាប់សង្គម។",
        "យើងខ្ញុំជឿជាក់ថា ការចែករំលែកចំណេះដឹង ការផ្លាស់ប្តូរបទពិសោធន៍ និងការកសាងភាពជាដៃគូប្រកបដោយទំនុកចិត្ត គឺជាមូលដ្ឋានដ៏សំខាន់ក្នុងការជំរុញការអភិវឌ្ឍ និងបង្កើតភាពរីកចម្រើនប្រកបដោយចីរភាព។",
        "គូព្រេងព្រឹទ្ធ សូមសម្តែងនូវការថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះថ្នាក់ដឹកនាំ នៃវិទ្យាស្ថានស៊ីអ៊ីអូ ដែលបានចំណាយពេលវេលាដ៏មានតម្លៃ និងផ្តល់កិត្តិយសមកកាន់មជ្ឈមណ្ឌលរបស់យើង។ យើងខ្ញុំសង្ឃឹមថា ជំនួបដ៏មានអត្ថន័យនេះ នឹងក្លាយជាចំណុចចាប់ផ្តើមនៃទំនាក់ទំនងល្អ និងកិច្ចសហប្រតិបត្តិការប្រកបដោយផ្លែផ្កានាពេលអនាគត។",
        "Harmony in Life\nសុខដុមរមនាក្នុងជីវិត"
      ]
    },
    "facebookUrl": "https://www.facebook.com/share/r/1FUSR4VBsr/",
    "tiktokUrl": "",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "17-nov-2026",
    "dateLabel": {
      "en": "17 November 2026 (Latest)",
      "km": "១៧ វិច្ឆិកា ២០២៦ (ថ្មី)"
    },
    "tabLabel": {
      "en": "17 Nov 2026",
      "km": "១៧ វិច្ឆិកា ២០២៦"
    },
    "badge": {
      "en": "Latest",
      "km": "ថ្មី"
    },
    "title": {
      "en": "Participation in the Francophonie Event in Cambodia",
      "km": "ការចូលរួមក្នុងព្រឹត្តិការណ៍ Francophonie នៅកម្ពុជា"
    },
    "paragraphs": {
      "en": [
        "Mrs. Duch Linda, Secretary General and Spokesperson of KouPrenGPret – Harmony Development Center, attended both the Opening and Closing Ceremonies of the Francophonie event, representing Mrs. Chan Davy, Co-Founder and President of KouPrenGPret – Harmony Development Center.",
        "The Francophonie event marked a historically significant occasion for Cambodia as the host country, welcoming numerous French-speaking nations to participate. This distinguished event provided Cambodia with a valuable opportunity to showcase its rich traditions, culture, civilization, and national identity to both local and international guests, while highlighting the country's potential for peaceful coexistence and international cooperation.",
        "In addition, Koh Slaket Studios contributed to promoting Cambodia's culinary heritage by presenting and offering a variety of traditional Khmer dishes, including the delicious and distinctive Cambodian rice noodle dish, Nom Banh Chok, to local and international guests. This participation provided an opportunity to share the authentic flavors of Cambodian cuisine and introduce the richness of Khmer culinary culture to visitors from different countries.",
        "Furthermore, the event served as a valuable platform for countries to exchange experiences, knowledge, and perspectives, while strengthening friendship, mutual understanding, and international cooperation.",
        "KouPrenGPret\nHarmony in Life"
      ],
      "km": [
        "លោកស្រី ឌុច លីនដា អគ្គលេខា និងជាអ្នកនាំពាក្យ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា បានអញ្ជើញចូលរួមទាំងក្នុងពិធីបើក និងពិធីបិទព្រឹត្តិការណ៍ Francophonie ក្នុងនាមជាតំណាងលោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងអគ្គនាយិកា គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា។",
        "ព្រឹត្តិការណ៍ Francophonie នេះ គឺជាព្រឹត្តិការណ៍ដ៏មានសារៈសំខាន់ជាប្រវត្តិសាស្ត្រមួយសម្រាប់កម្ពុជា ក្នុងនាមជាប្រទេសម្ចាស់ផ្ទះ ដែលបានទទួលស្វាគមន៍បណ្តាប្រទេសនិយាយភាសាបារាំងជាច្រើនមកចូលរួម។ ក្នុងឱកាសដ៏វិសេសវិសាលនេះ កម្ពុជាបានបង្ហាញជូនភ្ញៀវជាតិ និងអន្តរជាតិនូវភាពសម្បូរបែបនៃប្រពៃណី វប្បធម៌ អរិយធម៌ និងអត្តសញ្ញាណជាតិខ្មែរ ព្រមទាំងសក្តានុពលនៃការរួមរស់ និងកិច្ចសហប្រតិបត្តិការជាមួយសហគមន៍អន្តរជាតិ។",
        "ជាមួយគ្នានេះ កោះស្លាកែតស្ទូឌីយោ ក៏បានចូលរួមចំណែកក្នុងការផ្សព្វផ្សាយអត្តសញ្ញាណម្ហូបអាហារខ្មែរ ដោយបាននាំយកមុខម្ហូបខ្មែរជាច្រើនមុខ រួមមាននំបញ្ចុកដ៏មានឱជារសឈ្ងុយឆ្ងាញ់ ទៅដាក់តាំងបង្ហាញ និងដាក់លក់ជូនភ្ញៀវជាតិ និងអន្តរជាតិ ដែលជាឱកាសមួយក្នុងការបង្ហាញពីរសជាតិ និងវប្បធម៌ម្ហូបអាហារខ្មែរទៅកាន់ភ្ញៀវមកពីបណ្តាប្រទេសនានា។",
        "លើសពីនេះ ព្រឹត្តិការណ៍នេះក៏បានក្លាយជាវេទិកាដ៏មានតម្លៃសម្រាប់ការផ្លាស់ប្តូរបទពិសោធន៍ ចំណេះដឹង និងទស្សនៈរវាងប្រទេសនានា ការពង្រឹងចំណងមិត្តភាព ការយោគយល់គ្នាទៅវិញទៅមក និងការពង្រីកកិច្ចសហប្រតិបត្តិការអន្តរជាតិ។",
        "គូព្រេងព្រឹទ្ធ\nសុខដុមរមនាក្នុងជីវិត"
      ]
    },
    "facebookUrl": "https://www.facebook.com/share/v/1ELm5Y4qUu/",
    "tiktokUrl": "https://vt.tiktok.com/ZSs3GHJPf/",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "16-nov-2026",
    "dateLabel": {
      "en": "16 November 2026",
      "km": "១៦ វិច្ឆិកា ២០២៦"
    },
    "tabLabel": {
      "en": "16 Nov 2026",
      "km": "១៦ វិច្ឆិកា ២០២៦"
    },
    "badge": {
      "en": "FrancoTech",
      "km": "FrancoTech"
    },
    "title": {
      "en": "Participation in FrancoTech 2026",
      "km": "ការចូលរួមក្នុងព្រឹត្តិការណ៍ FrancoTech 2026"
    },
    "paragraphs": {
      "en": [
        "On November 16, 2026, several members of the Board of Directors and members of KouPrenGPret attended FrancoTech 2026, held at the Koh Pich Exhibition and Convention Centre in Phnom Penh, Cambodia.",
        "The event provided a valuable opportunity to explore technological advancements, innovation, and emerging development trends, while fostering meaningful connections and expanding networks for potential collaboration with relevant institutions, organizations, and partners.",
        "KouPrenGPret remains committed to promoting continuous learning, meaningful connections, and capacity development, contributing to the advancement of harmony in life and society.",
        "Harmony in Life."
      ],
      "km": [
        "នាថ្ងៃទី១៦ ខែវិច្ឆិកា ឆ្នាំ២០២៦ លោកស្រី ឌុច លីនដា អគ្គលេខាធិការ និងជាអ្នកនាំពាក្យ គូព្រេងព្រឹទ្ធមជ្ឈមណ្ឌលសុខដុមរមនា តំណាងលោកស្រី ច័ន្ទ ដាវី អគ្គនាយិកា បានដឹកនាំសមាជិកក្រុមប្រឹក្សាភិបាល និងសមាជិកគូព្រេងព្រឹទ្ធជាច្រើនរូប ចូលរួមក្នុងព្រឹត្តិការណ៍ FrancoTech 2026 ដែលប្រារព្ធឡើងនៅមជ្ឈមណ្ឌលពិព័រណ៍ និងសន្និបាតកោះពេជ្រ រាជធានីភ្នំពេញ។",
        "ការចូលរួមនេះ គឺជាឱកាសដ៏មានតម្លៃក្នុងការស្វែងយល់ពីបច្ចេកវិទ្យា នវានុវត្តន៍ និងនិន្នាការអភិវឌ្ឍថ្មីៗ ព្រមទាំងបង្កើតទំនាក់ទំនង និងពង្រីកបណ្តាញកិច្ចសហប្រតិបត្តិការជាមួយស្ថាប័ន អង្គភាព និងដៃគូពាក់ព័ន្ធ។",
        "គូព្រេងព្រឹទ្ធ បន្តប្តេជ្ញាចិត្តលើកកម្ពស់ការសិក្សាស្វែងយល់ ការតភ្ជាប់ និងការអភិវឌ្ឍសមត្ថភាព ដើម្បីរួមចំណែកកសាងសុខដុមរមនាក្នុងជីវិត និងសង្គម។",
        "សុខដុមរមនាក្នុងជីវិត"
      ]
    },
    "facebookUrl": "https://www.facebook.com/share/v/1ELm5Y4qUu/",
    "tiktokUrl": "https://vt.tiktok.com/ZSs3GHJPf/",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "15-nov-2026",
    "dateLabel": {
      "en": "15 November 2026",
      "km": "១៥ វិច្ឆិកា ២០២៦"
    },
    "tabLabel": {
      "en": "15 Nov 2026",
      "km": "១៥ វិច្ឆិកា ២០២៦"
    },
    "badge": {
      "en": "Meeting",
      "km": "កិច្ចប្រជុំ"
    },
    "title": {
      "en": "Board of Directors Meeting: Strategic Alignment of the Nine-Level Strategic Plan, 2027 Annual Plan, and Quarterly Projects",
      "km": "កិច្ចប្រជុំក្រុមប្រឹក្សាភិបាល៖ ការតម្រង់ទិសផែនការយុទ្ធសាស្ត្រ ៩ កម្រិត ផែនការឆ្នាំ២០២៧ និងគម្រោងប្រចាំត្រីមាស"
    },
    "paragraphs": {
      "en": [
        "On November 15, 2026, KouPrenGPret – Harmony Development Center convened a Board of Directors Meeting, led & chaired by Mrs. Chan Davy, Co-Founder and President of the Kou PrenGPret Development Center, with in-depth discussions and active participation from the Board members.",
        "The meeting focused on reviewing, aligning, and approving three key strategic priorities:",
        "1. Strengthening the Nine-Level Strategic Plan\nEstablishing a solid foundation for professional leadership and management systems to ensure operational effectiveness, quality, and long-term sustainability.",
        "2. Aligning the 2027 Annual Plan\nDefining the vision and strategic priorities to expand the reach of harmony development initiatives and respond effectively to the evolving needs of society.",
        "3. Developing Quarterly Projects\nTranslating the master plan into concrete, actionable projects with clear and measurable performance indicators to facilitate effective monitoring and evaluation of outcomes.",
        "Through this meeting, the Board of Directors reaffirmed its shared commitment to advancing KouPrenGPret as a model center, making meaningful contributions to psychological well-being and the promotion of harmony within society.",
        "Harmony in life."
      ],
      "km": [
        "នៅថ្ងៃទី១៥ ខែវិច្ឆិកា ឆ្នាំ២០២៦ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា បានរៀបចំកិច្ចប្រជុំក្រុមប្រឹក្សាភិបាល ក្រោមការដឹកនាំកិច្ចប្រជុំដោយ លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងជាអគ្គនាយិកាមជ្ឈមណ្ឌល ដោយមានការចូលរួមពិភាក្សាយ៉ាងស៊ីជម្រៅពីសំណាក់សមាជិកក្រុមប្រឹក្សាភិបាល។",
        "កិច្ចប្រជុំនេះបានផ្តោតសំខាន់លើការត្រួសត្រាយ និងអនុម័តលើចំណុចយុទ្ធសាស្ត្រស្នូលចំនួន ៣៖",
        "១. ពង្រឹងផែនការយុទ្ធសាស្ត្រ ៩ កម្រិត៖ ចាក់គ្រឹះប្រព័ន្ធដឹកនាំ និងគ្រប់គ្រងប្រកបដោយវិជ្ជាជីវៈ ដើម្បីធានាបាននូវប្រសិទ្ធភាពការងារ គុណភាព និងនិរន្តរភាពយូរអង្វែង។",
        "២. តម្រង់ទិសផែនការឆ្នាំ២០២៧៖ កំណត់ចក្ខុវិស័យ និងគោលដៅអាទិភាព ដើម្បីពង្រីកវិសាលភាពនៃការអភិវឌ្ឍសុខដុមរមនាឱ្យកាន់តែទូលំទូលាយ និងឆ្លើយតបទៅនឹងតម្រូវការសង្គម។",
        "៣. រៀបចំគម្រោងប្រចាំត្រីមាស៖ បំបែកផែនការមេឱ្យទៅជាសកម្មភាពជាក់ស្តែង មានសូចនាករវាស់វែងច្បាស់លាស់ ដើម្បីងាយស្រួលតាមដាន និងវាយតម្លៃលទ្ធផល។",
        "តាមរយៈកិច្ចប្រជុំនេះ ក្រុមប្រឹក្សាភិបាលបានបង្ហាញពីឆន្ទៈរួមគ្នា ក្នុងការជំរុញឱ្យមជ្ឈមណ្ឌលក្លាយជាស្ថាប័នគំរូ ដែលរួមចំណែកយ៉ាងសកម្មក្នុងការកសាងសុខុមាលភាពផ្លូវចិត្ត និងភាពសុខដុមរមនាក្នុងសង្គម。",
        "សុខដុមរមនាក្នុងជីវិត\nHarmony in life."
      ]
    },
    "facebookUrl": "https://www.facebook.com/share/v/1ELm5Y4qUu/",
    "tiktokUrl": "https://vt.tiktok.com/ZSs3GHJPf/",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "14-nov-2026",
    "dateLabel": {
      "en": "14 November 2026",
      "km": "១៤ វិច្ឆិកា ២០២៦"
    },
    "tabLabel": {
      "en": "14 Nov 2026",
      "km": "១៤ វិច្ឆិកា ២០២៦"
    },
    "badge": {
      "en": "Festival",
      "km": "មហោស្រព"
    },
    "title": {
      "en": "Participation in the Opening Ceremony of the “Khmer Journey Arts Festival”",
      "km": "ការចូលរួមក្នុងពិធីបើក «មហោស្រពសិល្បៈដំណើរខ្មែរ»"
    },
    "paragraphs": {
      "en": [
        "With the support of Mrs. Chan Davy, Co-Founder and President of Kou Pren Gpret Harmony Development Center, members of the Board of Directors were deeply honored and delighted to attend the opening ceremony of the “Khmer Journey Arts Festival,” held at the Khemara Vitou Building of the Royal Academy of Cambodia in Phnom Penh on November 14, 2026.",
        "This participation reflects our strong commitment and support toward preserving, promoting, and showcasing Khmer arts, culture, civilization, and national identity, while contributing to the sustainable growth and enduring value of Cambodia’s cultural heritage.",
        "Kou Pren Gpret Harmony Development Center firmly believes that sustainable social development must go hand in hand with the preservation of cultural values, traditions, and national identity.",
        "We extend our warmest congratulations and best wishes for the resounding success of this meaningful arts festival!"
      ],
      "km": [
        "ដោយមានការគាំទ្រពី លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងជាអគ្គនាយិកានៃ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា សមាជិកក្រុមប្រឹក្សាភិបាល មានសេចក្តីសោមនស្សរីករាយ និងមោទនភាពយ៉ាងក្រៃលែង ដែលបានចូលរួមជាកិត្តិយសក្នុងពិធីបើក «មហោស្រពសិល្បៈដំណើរខ្មែរ» ដែលបានប្រព្រឹត្តទៅនៅអគារខេមរវិទូ នៃរាជបណ្ឌិត្យសភាកម្ពុជា រាជធានីភ្នំពេញ កាលពីថ្ងៃទី១៤ ខែវិច្ឆិកា ឆ្នាំ២០២៦។",
        "វត្តមានក្នុងកម្មវិធីដ៏មានសារៈសំខាន់នេះ បានឆ្លុះបញ្ចាំងយ៉ាងច្បាស់ពីការយកចិត្តទុកដាក់ខ្ពស់ និងការគាំទ្រយ៉ាងពេញទំហឹងចំពោះបេសកកម្មអភិរក្ស លើកតម្កើង និងផ្សព្វផ្សាយនូវសិល្បៈ វប្បធម៌ អរិយធម៌ និងអត្តសញ្ញាណជាតិខ្មែរ ព្រមទាំងជាការរួមចំណែកលើកកម្ពស់តម្លៃមរតកវប្បធម៌ជាតិឱ្យកាន់តែរីកចម្រើន និងមាននិរន្តរភាពតទៅអនាគត។",
        "គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា ប្រកាន់ខ្ជាប់នូវទស្សនវិស័យថា ការអភិវឌ្ឍសង្គមប្រកបដោយចីរភាព គឺត្រូវដើរទន្ទឹមគ្នាជាមួយនឹងការអភិរក្សតម្លៃវប្បធម៌ ប្រពៃណី និងអត្តសញ្ញាណជាតិ។",
        "សូមចូលរួមអបអរសាទរ និងជូនពរឱ្យមហោស្រពសិល្បៈដ៏មានអត្ថន័យនេះ ទទួលបានជោគជ័យយ៉ាងត្រចះត្រចង់!"
      ]
    },
    "facebookUrl": "https://www.facebook.com/share/v/1ELm5Y4qUu/",
    "tiktokUrl": "https://vt.tiktok.com/ZSs3GHJPf/",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "12-nov-2026",
    "dateLabel": {
      "en": "12 November 2026",
      "km": "១២ វិច្ឆិកា ២០២៦"
    },
    "tabLabel": {
      "en": "12 Nov 2026",
      "km": "១២ វិច្ឆិកា ២០២៦"
    },
    "badge": {
      "en": "Visit",
      "km": "ទស្សនកិច្ច"
    },
    "title": {
      "en": "Official Visit of Oknha Srey Chanthorn & Delegation to KouPrenGPret HDC",
      "km": "ដំណើរទស្សនកិច្ចរបស់ ឧកញ៉ា ស្រី ចាន់ថន និងសហការី នៅគូព្រេងព្រិទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខុមរមនា"
    },
    "paragraphs": {
      "en": [
        "KouPrenGPret Harmony Development Center was delighted and deeply honored to welcome Oknha Srey Chanthorn and his delegation on an official visit, graciously hosted by Mr. Pich Cheatra, Founder & Chairman of the Board of Directors of “KouPrenGPret Harmony Development Center,” on November 12, 2026.",
        "On this meaningful occasion, Oknha Srey Chanthorn expressed his appreciation for the scenery, aesthetic appeal, overall arrangements, and development potential of KouPrenGPret Harmony Development Center.",
        "During the visit, Oknha Srey Chanthorn and Mr. Pich Cheatra also held a warm and productive discussion, exploring potential opportunities for future collaboration. The discussions focused on contributing to the advancement of the arts and film industry, preserving and promoting Cambodian national culture, and supporting development in other related sectors.",
        "The smiles, positive impressions, and valuable exchange of ideas and perspectives during this visit have provided great encouragement and motivation to our Team. They inspire us to continue developing KouPrenGPret Harmony Development Center into an increasingly dynamic and meaningful destination for arts, culture, and creativity.",
        "We would like to express our sincere gratitude to Oknha Srey Chanthorn and his delegation for taking the time to visit KouPrenGPret Harmony Development Center and for sharing their valuable ideas, perspectives, and inspiring vision.",
        "We sincerely hope that this visit will mark the beginning of a strong, meaningful, and fruitful partnership in the near future."
      ],
      "km": [
        "គូព្រេងព្រិទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខុមរមនា មានសេចក្តីសោមនស្សរីករាយ និងកិត្តិយសយ៉ាងក្រៃលែង ដែលបានទទួលស្វាគមន៍ដំណើរទស្សនកិច្ចរបស់ ឧកញ៉ា ស្រី ចាន់ថន និងសហការី ដោយមានការទទួលបដិសណ្ឋារកិច្ចផ្ទាល់ពី លោក ពេជ្រ ចិត្រា ស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល «គូព្រេងព្រិទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខុមរមនា ” កាលពីថ្ងៃទី១២ ខែវិច្ឆិកា ឆ្នាំ២០២៦។",
        "ក្នុងឱកាសដ៏មានអត្ថន័យនេះ ឧកញ៉ា ស្រី ចាន់ថន បានសម្តែងនូវការពេញចិត្តចំពោះទិដ្ឋភាព សោភ័ណភាព ការរៀបចំ និងសក្តានុពលរបស់គូព្រេងព្រិទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខុមរមនា។ ជាមួយគ្នានេះ លោកឧកញ៉ា និងលោក ពេជ្រ ចិត្រា ក៏បានជួបពិភាក្សាគ្នាប្រកបដោយភាពស្និទ្ធស្នាល និងផ្លែផ្កា ដោយផ្តោតលើឱកាសនៃកិច្ចសហប្រតិបត្តិការនាពេលអនាគត ក្នុងគោលបំណងរួមចំណែកលើកកម្ពស់វិស័យសិល្បៈ និងភាពយន្ត ការអភិរក្ស និងផ្សព្វផ្សាយវប្បធម៌ជាតិ ព្រមទាំងជំរុញការអភិវឌ្ឍលើវិស័យពាក់ព័ន្ធផ្សេងៗទៀត។",
        "ស្នាមញញឹម ការពេញចិត្ត និងការចែករំលែកទស្សនៈដ៏មានតម្លៃក្នុងដំណើរទស្សនកិច្ចនេះ គឺជាកម្លាំងចិត្ត និងជាការលើកទឹកចិត្តដ៏មានអត្ថន័យសម្រាប់ក្រុមការងាររបស់យើងខ្ញុំ ក្នុងការបន្តអភិវឌ្ឍន៍ គូព្រេងព្រិទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខុមរមនា ឱ្យកាន់តែមានសក្តានុពល និងក្លាយជាទីកន្លែងដ៏មានតម្លៃសម្រាប់សិល្បៈ វប្បធម៌ និងការច្នៃប្រឌិត។",
        "សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះឧកញ៉ា និងសហការី ដែលបានចំណាយពេលវេលាដ៏មានតម្លៃក្នុងការអញ្ជើញមកទស្សនា និងចែករំលែកនូវគំនិត ទស្សនៈ និងចក្ខុវិស័យល្អៗ។",
        "យើងខ្ញុំសង្ឃឹមយ៉ាងមុតមាំថា ដំណើរទស្សនកិច្ចនេះនឹងក្លាយជាចំណុចចាប់ផ្តើមនៃកិច្ចសហប្រតិបត្តិការដ៏ល្អប្រសើរ និងប្រកបដោយផ្លែផ្កានាពេលអនាគត។"
      ]
    },
    "facebookUrl": "",
    "tiktokUrl": "",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "07-nov-2026",
    "dateLabel": {
      "en": "07 November 2026",
      "km": "០៧ វិច្ឆិកា ២០២៦"
    },
    "tabLabel": {
      "en": "07 Nov 2026",
      "km": "០៧ វិច្ឆិកា ២០២៦"
    },
    "badge": {
      "en": "Charity",
      "km": "កម្មវិធីមនុស្សធម៌"
    },
    "title": {
      "en": "Participation in \"Run for the Future\" for Cambodian Children",
      "km": "ព្រឹត្តិការណ៍ «Run for the Future» ដើម្បីកុមារកម្ពុជា"
    },
    "paragraphs": {
      "en": [
        "KouPrenGPret Harmony Development Center (HDC) is honored and delighted to participate in the \"Run for the Future\" event, contributing to a brighter future for Cambodian children.",
        "Running today is not merely a sporting activity for health, but a demonstration of solidarity, humanity, love, and sharing hope with the children of Cambodia.",
        "We firmly believe that investing in children today builds a bright future for our society tomorrow. KouPrenGPret Harmony Development Center is committed to continuing our involvement in social activities and humanitarian work to jointly build a community filled with harmony, opportunity, and love.",
        "Run for health, run for hope, run for the future of Cambodian children! 07-11-2026"
      ],
      "km": [
        "គូព្រេងព្រឹទ្ធ – មជ្ឈមណ្ឌលអភិវឌ្ឍសុខដុមរមនា (KouPrenGPret – HDC) មានកិត្តិយស និងសេចក្តីសោមនស្សរីករាយ ដែលបានចូលរួមក្នុងព្រឹត្តិការណ៍ «Run for the Future» ដើម្បីរួមចំណែកជួយដល់កុមារកម្ពុជាឱ្យមានអនាគតកាន់តែប្រសើរ។",
        "ការចូលរួមរត់នៅថ្ងៃនេះ មិនមែនគ្រាន់តែជាសកម្មភាពកីឡាដើម្បីសុខភាពប៉ុណ្ណោះទេ ប៉ុន្តែជាការបង្ហាញពីស្មារតីសាមគ្គីភាព មនុស្សធម៌ សេចក្តីស្រឡាញ់ និងការចែករំលែកក្តីសង្ឃឹមដល់កុមារកម្ពុជា។",
        "យើងជឿជាក់ថា ការវិនិយោគលើកុមារនៅថ្ងៃនេះ គឺជាការកសាងអនាគតដ៏ភ្លឺស្វាងសម្រាប់សង្គមជាតិនៅថ្ងៃស្អែក។ គូព្រេងព្រឹទ្ធ – មជ្ឈមណ្ឌលអភិវឌ្ឍសុខដុមរមនា ប្តេជ្ញាចិត្តបន្តចូលរួមក្នុងសកម្មភាពសង្គម និងការងារមនុស្សធម៌ ដើម្បីរួមគ្នាកសាងសហគមន៍មួយដែលពោរពេញដោយសុខដុមរមនា ឱកាស និងសេចក្តីស្រឡាញ់។",
        "រត់ដើម្បីសុខភាព រត់ដើម្បីក្តីសង្ឃឹម រត់ដើម្បីអនាគតកុមារកម្ពុជា! ០៧-១១-២០២៦"
      ]
    },
    "facebookUrl": "",
    "tiktokUrl": "",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "03-nov-2026",
    "dateLabel": {
      "en": "03 November 2026",
      "km": "០៣ វិច្ឆិកា ២០២៦"
    },
    "tabLabel": {
      "en": "03 Nov 2026",
      "km": "០៣ វិច្ឆិកា ២០២៦"
    },
    "badge": {
      "en": "Summit",
      "km": "កិច្ចប្រជុំ"
    },
    "title": {
      "en": "Board of Directors & Department Heads Meeting of KouPrenGPret Harmony Development Center",
      "km": "កិច្ចប្រជុំក្រុមប្រឹក្សា និងនាយកផ្នែកទទួលបន្ទុក នៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា"
    },
    "paragraphs": {
      "en": [
        "On November 3, 2026, Mrs. Chan Davy, Co-Founder and President of KouPrenGPret Harmony Development Center, led a strategic meeting with the members of the Board and respective department directors.",
        "Together strengthening partnership, accountability, and collaboration to advance the mission across three key pillars: Couples • Career • Family towards a harmonious community."
      ],
      "km": [
        "ថ្ងៃទី៣ ខែវិច្ឆិកា ឆ្នាំ២០២៦ លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងអគ្គនាយិកា គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា បានអញ្ជើញដឹកនាំកិច្ចប្រជុំជាមួយសមាជិកក្រុមប្រឹក្សា ដែលជានាយកផ្នែកទទួលបន្ទុកនីមួយៗ។",
        "រួមគ្នាពង្រឹងភាពជាដៃគូ ការទទួលខុសត្រូវ និងកិច្ចសហការ ដើម្បីជំរុញបេសកកម្មលើសសរស្តម្ភទាំងបី៖ គូស្វាមីភរិយា • អាជីព • គ្រួសារ ឆ្ពោះទៅកាន់សហគមន៍ប្រកបដោយសុខដុមរមនា។"
      ]
    },
    "facebookUrl": "https://www.facebook.com/share/v/1ELm5Y4qUu/",
    "tiktokUrl": "https://vt.tiktok.com/ZSs3GHJPf/",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  },
  {
    "id": "01-nov-2026",
    "dateLabel": {
      "en": "01 November 2026",
      "km": "០១ វិច្ឆិកា ២០២៦"
    },
    "tabLabel": {
      "en": "01 Nov 2026",
      "km": "០១ វិច្ឆិកា ២០២៦"
    },
    "badge": {
      "en": "Investors",
      "km": "ជំនួបវិនិយោគិន"
    },
    "title": {
      "en": "US & Japan Investors Business Partnership Meeting",
      "km": "ជំនួបពិភាក្សាការងារជាមួយវិនិយោគិនមកពីសហរដ្ឋអាមេរិក និងជប៉ុន"
    },
    "paragraphs": {
      "en": [
        "On November 1, 2026, Mrs. Chan Davy, Co-Founder and President of KouPrenGPret Harmony Development Center, welcomed US and Japanese investors Mr. Akinori Dono (Managing Director of LONGEVITY JAPAN FOOD Co., Ltd.) and Mr. Jun Kuroda (Sales at VOLONTE Real Estate Co., Ltd.). The productive meeting focused on future partnerships in music video and film production at Cambodia's Koh Slaket Studios, alongside broader collaborations in arts, culture, and business, marking a key milestone for international growth and elevated production quality."
      ],
      "km": [
        "កាលពីថ្ងៃទី០១ ខែវិច្ឆិកា ឆ្នាំ២០២៦ លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងជាអគ្គនាយិកា នៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា បានទទួលស្វាគមន៍ និងជួបពិភាក្សាការងារជាមួយវិនិយោគិនមកពីសហរដ្ឋអាមេរិក និងជប៉ុន គឺលោក AKINORI DONO (នាយកគ្រប់គ្រងក្រុមហ៊ុន LONGEVITY JAPAN FOOD Co., Ltd) និងលោក JUN KURODA (មន្ត្រីផ្នែកលក់នៃក្រុមហ៊ុន VOLONTE Real Estate CO., LTD)។ ជំនួបនេះបានផ្តោតសំខាន់លើកិច្ចសហប្រតិបត្តិការផលិតបទចម្រៀង និងខ្សែភាពយន្តនៅកោះស្លាកែតស្ទូឌីយោ ព្រមទាំងការពង្រីកវិស័យសិល្បៈ វប្បធម៌ និងអាជីវកម្មផ្សេងៗ ដើម្បីលើកកម្ពស់គុណភាពផលិតកម្ម និងពង្រីកវិសាលភាពការងារកម្រិតអន្តរជាតិ។"
      ]
    },
    "facebookUrl": "https://www.facebook.com/kouprengpret/videos/2375841119822345/",
    "tiktokUrl": "",
    "externalLinkUrl": "",
    "externalLinkLabel": null
  }
]

export const pressMainEvents = rawPressEvents.map((ev) => {
  const photos =
    ev.id === '02-dec-2026'
      ? khmerCulturePhotos.map((p, idx) => ({
          id: `${ev.id}-${idx + 1}`,
          src: p.src,
        }))
      : (photosByEventId[ev.id] || []).map((p, idx) => ({
          id: `${ev.id}-${idx + 1}`,
          src: p.src,
        }))

  return {
    ...ev,
    cover: photos[0]?.src || '',
    photos,
  }
})
