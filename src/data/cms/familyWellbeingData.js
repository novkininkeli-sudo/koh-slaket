/**
 * Impact — Family Wellbeing: KouPrenGPret Role Model Couples
 * Sourced from https://www.kouprengpret.com/kou-prengpret/activities
 */

const coupleModules = import.meta.glob(
  '../../assets/images/impact/family-wellbeing/*.webp',
  { eager: true, import: 'default' },
)

const coupleSrcByFile = Object.fromEntries(
  Object.entries(coupleModules).map(([pathKey, src]) => [
    pathKey.split('/').pop(),
    src,
  ]),
)

export const familyWellbeingHeroImage =
  coupleSrcByFile['couple-02.webp'] || coupleSrcByFile['couple-01.webp'] || ''

const rawCouples = [
  {
    "id": 0,
    "file": "couple-00.webp",
    "isFounder": true,
    "husband": {
      "en": "Mr. Pich Chetra",
      "km": "លោក ពេជ្រ ចិត្រា"
    },
    "wife": {
      "en": "Mrs. Chan Davy",
      "km": "អ្នកស្រី ច័ន្ទ ដាវី"
    },
    "husbandProfession": {
      "en": "Founder & CEO, HDC Center",
      "km": "ស្ថាបនិក និងអគ្គនាយក មជ្ឈមណ្ឌល HDC"
    },
    "wifeProfession": {
      "en": "Founder & CEO, HDC Center",
      "km": "ស្ថាបនិក និងអគ្គនាយិកា មជ្ឈមណ្ឌល HDC"
    },
    "date": {
      "en": "Co-Founder & President",
      "km": "សហស្ថាបនិក និងអគ្គនាយិកា"
    },
    "highlight": {
      "en": "Visionary founders pioneering family harmony, couple leadership, and enduring companionship.",
      "km": "គូស្វាមីភរិយាស្ថាបនិកដែលដឹកនាំ និងបង្កើតចក្ខុវិស័យសុភមង្គល និងសុខដុមរមនាគ្រួសារគូព្រេងព្រឹទ្ធ"
    }
  },
  {
    "id": 1,
    "file": "couple-01.webp",
    "isFounder": false,
    "husband": {
      "en": "Brigadier General Khiev Virak",
      "km": "ឧត្តមសេនីយត្រី ខៀវ វីរៈ"
    },
    "wife": {
      "en": "Mrs. Sum Sineth",
      "km": "លោកស្រី ស៊ុំ ស៊ីណែត"
    },
    "husbandProfession": {
      "en": "Deputy Director of Gendarmerie Training Center",
      "km": "នាយករង មជ្ឈមណ្ឌលហ្វឹកហ្វឺន កងរាជអាវុធហត្ថ"
    },
    "wifeProfession": {
      "en": "Business Development Consultant at DFC",
      "km": "អ្នកប្រឹក្សា ការអភិវឌ្ឍន៍អាជីវកម្ម នៅក្រុមហ៊ុន DFC"
    },
    "date": {
      "en": "January 27, 2023",
      "km": "ថ្ងៃទី 27 ខែមករា ឆ្នាំ 2023"
    },
    "highlight": {
      "en": "Distinguished couple embodying leadership, mutual honor, and enduring family devotion.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយកិត្តិយស ភាពជោគជ័យ និងការរួមចំណែកដ៏ថ្លៃថ្លាដល់សង្គម"
    }
  },
  {
    "id": 2,
    "file": "couple-02.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Oung Senghout",
      "km": "លោក អ៊ុង សេងហួត"
    },
    "wife": {
      "en": "Mrs. Tang Sokhly",
      "km": "លោកស្រី តាំង សុខលី"
    },
    "husbandProfession": {
      "en": "Former Logistics Managing Director",
      "km": "អតីតអគ្គនាយកក្រុមហ៊ុនដឹកជញ្ជូន"
    },
    "wifeProfession": {
      "en": "Homemaker",
      "km": "មេផ្ទះ"
    },
    "date": {
      "en": "January 27, 2023",
      "km": "ថ្ងៃទី 27 ខែមករា ឆ្នាំ 2023"
    },
    "highlight": {
      "en": "Exemplary couple embodying serene companionship, shared values, and joyful harmony.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយសុភមង្គល ការយោគយល់ និងការកសាងគ្រួសាររឹងមាំ"
    }
  },
  {
    "id": 3,
    "file": "couple-03.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Anthony George Blignaut (Tony)",
      "km": "Mr. Anthony George Blignaut (Tony)"
    },
    "wife": {
      "en": "Mrs. Irada Bama-Blignaut",
      "km": "Mrs. Irada Bama-Blignaut"
    },
    "husbandProfession": {
      "en": "Regional Director Asia - Dukes Education UK",
      "km": "Regional Director Asia - Dukes Education UK"
    },
    "wifeProfession": {
      "en": "Managing Director - Irada Medical Group",
      "km": "Managing Director - Irada Medical Group"
    },
    "date": {
      "en": "January 27, 2023",
      "km": "ថ្ងៃទី 27 ខែមករា ឆ្នាំ 2023"
    },
    "highlight": {
      "en": "Distinguished cross-cultural couple embodying mutual devotion, respect, and marital vitality.",
      "km": "គូស្វាមីភរិយាគំរូអន្តរជាតិប្រកបដោយការយោគយល់ សុភមង្គល និងក្តីស្រឡាញ់ឆ្លងវប្បធម៌"
    }
  },
  {
    "id": 4,
    "file": "couple-04.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Khut Chanrith",
      "km": "លោក ឃុត ចាន់រិទ្ធ"
    },
    "wife": {
      "en": "Mrs. Ly Sopha",
      "km": "លោកស្រី លី សុផា"
    },
    "husbandProfession": {
      "en": "Owner of KC Solar",
      "km": "ម្ចាស់ក្រុមហ៊ុន KC សូឡា"
    },
    "wifeProfession": {
      "en": "Business Entrepreneur",
      "km": "សហគ្រិន និងអាជីវករ"
    },
    "date": {
      "en": "January 27, 2023",
      "km": "ថ្ងៃទី 27 ខែមករា ឆ្នាំ 2023"
    },
    "highlight": {
      "en": "Exemplary couple celebrating lifelong partnership, family warmth, and philanthropic spirit.",
      "km": "គូស្វាមីភរិយាគំរូដែលលះបង់ដើម្បីការងារសង្គម មនុស្សធម៌ និងភាពសុខដុមក្នុងជីវិតគូ"
    }
  },
  {
    "id": 5,
    "file": "couple-05.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Savin Phillip",
      "km": "លោក សាវិន ហ្វីលីព"
    },
    "wife": {
      "en": "Mrs. Sem Chhavy",
      "km": "លោកស្រី សែម ឆវី"
    },
    "husbandProfession": {
      "en": "Film Artist & Philanthropist",
      "km": "សិល្បករភាពយន្ត និងស្ថាបនិកអង្គការមនុស្សធម៌"
    },
    "wifeProfession": {
      "en": "Deputy Director of Int. Cultural Cooperation & ASEAN Affairs, Ministry of Culture",
      "km": "អនុប្រធាននាយកដ្ឋានសហប្រតិបត្តិការវប្បធម៌អន្តរជាតិ និងកិច្ចការអាស៊ាន នៃក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ"
    },
    "date": {
      "en": "February 25, 2023",
      "km": "ថ្ងៃទី 25 ខែកុម្ភៈ ឆ្នាំ 2023"
    },
    "highlight": {
      "en": "Celebrated philanthropic couple devoted to arts, culture, community impact, and family happiness.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយសេចក្តីស្រឡាញ់ដ៏បរិសុទ្ធ មនុស្សធម៌ និងភាពសុខដុមរមនាក្នុងគ្រួសារ"
    }
  },
  {
    "id": 6,
    "file": "couple-06.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Chuy Sam Ol",
      "km": "លោក ជុយ សំអុល"
    },
    "wife": {
      "en": "Mrs. Dyphon Phirom",
      "km": "លោកស្រី ឌីផន ភិរម្យ"
    },
    "husbandProfession": {
      "en": "Professional Engineer",
      "km": "វិស្វករ"
    },
    "wifeProfession": {
      "en": "Founder & CEO of Mach Mobile Healthcare",
      "km": "ស្ថាបនិក និងនាយកប្រតិបត្តិក្រុមហ៊ុនថែទាំសុខភាពចល័ត ម៉ាច់"
    },
    "date": {
      "en": "February 25, 2023",
      "km": "ថ្ងៃទី 25 ខែកុម្ភៈ ឆ្នាំ 2023"
    },
    "highlight": {
      "en": "Exemplary couple celebrated for devotion, healthcare innovation, and mutual support.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពស្មោះត្រង់ ភាពផ្អែមល្ហែម និងការមើលថែគ្នាទៅវិញទៅមក"
    }
  },
  {
    "id": 7,
    "file": "couple-07.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. On Sotheary",
      "km": "លោក អន សុធារី"
    },
    "wife": {
      "en": "Mrs. Chea Sothey",
      "km": "លោកស្រី ជា សុធី"
    },
    "husbandProfession": {
      "en": "Executive Entrepreneur & Business Leader",
      "km": "សហគ្រិន និងអ្នកដឹកនាំធុរកិច្ច"
    },
    "wifeProfession": {
      "en": "Executive Manager & Business Partner",
      "km": "អ្នកគ្រប់គ្រង និងដៃគូអាជីវកម្មគ្រួសារ"
    },
    "date": {
      "en": "May 06, 2023",
      "km": "ថ្ងៃទី 06 ខែឧសភា ឆ្នាំ 2023"
    },
    "highlight": {
      "en": "Inspiring entrepreneurial couple celebrated for professional vitality and family harmony.",
      "km": "គូស្វាមីភរិយាគំរូវ័យវៃ ជោគជ័យក្នុងអាជីពវិជ្ជាជីវៈ និងការកសាងសុភមង្គលគ្រួសារ"
    }
  },
  {
    "id": 8,
    "file": "couple-08.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Soy Tintiva",
      "km": "លោក សយ ទិនទិវា"
    },
    "wife": {
      "en": "Dr. Kosal Kanika",
      "km": "លោកស្រីវេជ្ជបណ្ឌិត កុសល កណិការ"
    },
    "husbandProfession": {
      "en": "Executive Director & Entrepreneur",
      "km": "អ្នកគ្រប់គ្រង និងសហគ្រិន"
    },
    "wifeProfession": {
      "en": "Medical Specialist",
      "km": "វេជ្ជបណ្ឌិតឯកទេស"
    },
    "date": {
      "en": "May 06, 2023",
      "km": "ថ្ងៃទី 06 ខែឧសភា ឆ្នាំ 2023"
    },
    "highlight": {
      "en": "Exemplary couple demonstrating executive leadership and clinical excellence.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយសេចក្តីស្រឡាញ់ដ៏ជ្រាលជ្រៅ និងការគោរពគ្នាទៅវិញទៅមក"
    }
  },
  {
    "id": 9,
    "file": "couple-09.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Walter Bock",
      "km": "Mr. Walter Bock"
    },
    "wife": {
      "en": "Mrs. Kong Saly",
      "km": "Mrs. Kong Saly"
    },
    "husbandProfession": {
      "en": "International Composer & Musician",
      "km": "តន្ត្រីករ និងអ្នកនិពន្ធអន្តរជាតិ"
    },
    "wifeProfession": {
      "en": "Entrepreneur & Manager",
      "km": "សហគ្រិន និងអ្នកគ្រប់គ្រង"
    },
    "date": {
      "en": "May 06, 2023",
      "km": "ថ្ងៃទី 06 ខែឧសភា ឆ្នាំ 2023"
    },
    "highlight": {
      "en": "Distinguished artistic couple harmonizing music, cultural passion, and mutual devotion.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយមនោសញ្ចេតនាជ្រាលជ្រៅ សិល្បៈតន្ត្រី និងសេចក្តីសុខក្នុងជីវិត"
    }
  },
  {
    "id": 10,
    "file": "couple-10.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Phat Panhasochat",
      "km": "លោក ផាត់ បញ្ញាសុជាតក៍"
    },
    "wife": {
      "en": "Mrs. Ros Kolkesey",
      "km": "លោកស្រី រស់ កុលកេសី"
    },
    "husbandProfession": {
      "en": "Business Leader & Institutional Director",
      "km": "អ្នកដឹកនាំធុរកិច្ច និងអ្នកគ្រប់គ្រងស្ថាប័ន"
    },
    "wifeProfession": {
      "en": "Entrepreneur & Financial Director",
      "km": "អាជីវករ និងអ្នកគ្រប់គ្រងហិរញ្ញវត្ថុ"
    },
    "date": {
      "en": "December 24, 2023",
      "km": "ថ្ងៃទី 24 ខែធ្នូ ឆ្នាំ 2023"
    },
    "highlight": {
      "en": "Exemplary couple embodying intellectual leadership, generosity, and warmth.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយបញ្ញាញាណ ចិត្តសប្បុរស និងគ្រួសារដ៏កក់ក្តៅ"
    }
  },
  {
    "id": 11,
    "file": "couple-11.webp",
    "isFounder": false,
    "husband": {
      "en": "Dr. Kheng Kimsrun",
      "km": "លោកវេជ្ជបណ្ឌិត ខេង គឹមស្រ៊ុន"
    },
    "wife": {
      "en": "Mrs. Chou Neousophea",
      "km": "លោកស្រី ជូ នៅសោភា"
    },
    "husbandProfession": {
      "en": "Medical Specialist",
      "km": "វេជ្ជបណ្ឌិតឯកទេស"
    },
    "wifeProfession": {
      "en": "Pharmacist & Healthcare Manager",
      "km": "ឱសថការី និងអ្នកគ្រប់គ្រងសុខាភិបាល"
    },
    "date": {
      "en": "December 24, 2023",
      "km": "ថ្ងៃទី 24 ខែធ្នូ ឆ្នាំ 2023"
    },
    "highlight": {
      "en": "Distinguished medical couple dedicated to healthcare service and harmonious family living.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពផ្អែមល្ហែម ក្តីស្រឡាញ់ជ្រាលជ្រៅ និងកិត្តិយសថ្លៃថ្នូរ"
    }
  },
  {
    "id": 12,
    "file": "couple-12.webp",
    "isFounder": false,
    "husband": {
      "en": "Dr. Yim Sobotra",
      "km": "លោកវេជ្ជបណ្ឌិត យឹម សុបុត្រា"
    },
    "wife": {
      "en": "Lok Chumteav Seng Teng Chanmaly",
      "km": "លោកជំទាវ សេងតេង ច័ន្ទមាលី"
    },
    "husbandProfession": {
      "en": "Mental Health Specialist & Founder of Sunrise Clinic",
      "km": "វេជ្ជបណ្ឌិតឯកទេសសុខភាពផ្លូវចិត្ត និងស្ថាបនិក Sunrise Clinic"
    },
    "wifeProfession": {
      "en": "CEO of Sunrise Clinic & Pharmacy",
      "km": "អគ្គនាយិកា Sunrise Clinic & Pharmacy"
    },
    "date": {
      "en": "December 24, 2023",
      "km": "ថ្ងៃទី 24 ខែធ្នូ ឆ្នាំ 2023"
    },
    "highlight": {
      "en": "Distinguished clinical pioneers advancing mental wellness and exemplary couple harmony.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពម៉ឺងម៉ាត់ ក្តីស្រឡាញ់ និងការកសាងគ្រួសាររឹងមាំ"
    }
  },
  {
    "id": 13,
    "file": "couple-13.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Kien Sangkosal",
      "km": "លោក គៀន សាងកុសល"
    },
    "wife": {
      "en": "Mrs. Duch Linda",
      "km": "លោកស្រី ឌុច លីនដា"
    },
    "husbandProfession": {
      "en": "Business Leader & Entrepreneur",
      "km": "អ្នកដឹកនាំអាជីវកម្ម និងសហគ្រិន"
    },
    "wifeProfession": {
      "en": "Executive Manager & Strategic Family Partner",
      "km": "អ្នកគ្រប់គ្រង និងដៃគូយុទ្ធសាស្ត្រគ្រួសារ"
    },
    "date": {
      "en": "February 13, 2024",
      "km": "ថ្ងៃទី 13 ខែកុម្ភៈ ឆ្នាំ 2024"
    },
    "highlight": {
      "en": "Exemplary couple celebrated for enduring devotion, mutual understanding, and family harmony.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពផ្អែមល្ហែម សុភមង្គល និងការយល់ចិត្តគ្នាទៅវិញទៅមក"
    }
  },
  {
    "id": 14,
    "file": "couple-14.webp",
    "isFounder": false,
    "husband": {
      "en": "Dr. Peter Ly",
      "km": "លោកបណ្ឌិត ភីតថឺ លី"
    },
    "wife": {
      "en": "Mrs. Chhay Lina",
      "km": "លោកស្រី ឆាយ លីណា"
    },
    "husbandProfession": {
      "en": "Strategic Consultant & Scholar",
      "km": "បណ្ឌិត អ្នកប្រឹក្សាយោបល់យុទ្ធសាស្ត្រ"
    },
    "wifeProfession": {
      "en": "Educator & Program Director",
      "km": "អ្នកអប់រំ និងអ្នកគ្រប់គ្រងកម្មវិធី"
    },
    "date": {
      "en": "February 13, 2024",
      "km": "ថ្ងៃទី 13 ខែកុម្ភៈ ឆ្នាំ 2024"
    },
    "highlight": {
      "en": "Inspiring scholarly couple embodying wisdom, gentle warmth, and family alignment.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពស៊ីចង្វាក់គ្នា ក្តីស្រឡាញ់បរិសុទ្ធ និងសុភមង្គលដ៏ស្រស់បំព្រង"
    }
  },
  {
    "id": 15,
    "file": "couple-15.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Mong Bora",
      "km": "លោក ម៉ុង បូរ៉ា"
    },
    "wife": {
      "en": "Mrs. Puth Morakot",
      "km": "លោកស្រី ពុធ មរកត"
    },
    "husbandProfession": {
      "en": "Senior Executive & Community Leader",
      "km": "មន្ត្រីជាន់ខ្ពស់ និងអ្នកដឹកនាំសហគមន៍"
    },
    "wifeProfession": {
      "en": "Secretary of State, Ministry of Women’s Affairs",
      "km": "រដ្ឋលេខាធិការ ក្រសួងកិច្ចការនារី"
    },
    "date": {
      "en": "April 06, 2024",
      "km": "ថ្ងៃទី 06 ខែមេសា ឆ្នាំ 2024"
    },
    "highlight": {
      "en": "Exemplary couple celebrated for public service, cultural grace, and timeless family devotion.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពថ្លៃថ្នូរ ស្រឡាញ់ទំនៀមទម្លាប់ប្រពៃណីជាតិ និងសុភមង្គលពេញលេញ"
    }
  },
  {
    "id": 16,
    "file": "couple-16.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Hamelet Valery",
      "km": "Mr. Hamelet Valery"
    },
    "wife": {
      "en": "Mrs. Rath Sreyna",
      "km": "Mrs. Rath Sreyna"
    },
    "husbandProfession": {
      "en": "International Project Consultant",
      "km": "អ្នកជំនាញអន្តរជាតិ និងអ្នកគ្រប់គ្រងគម្រោង"
    },
    "wifeProfession": {
      "en": "Business Entrepreneur & Manager",
      "km": "សហគ្រិន និងអ្នកគ្រប់គ្រងពាណិជ្ជកម្ម"
    },
    "date": {
      "en": "April 06, 2024",
      "km": "ថ្ងៃទី 06 ខែមេសា ឆ្នាំ 2024"
    },
    "highlight": {
      "en": "Distinguished multicultural couple embracing shared adventures, respect, and mutual joy.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពកក់ក្តៅ សាមគ្គីភាព និងការយល់ចិត្តគ្នាគ្រប់កាលៈទេសៈ"
    }
  },
  {
    "id": 17,
    "file": "couple-17.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Meas Vuth",
      "km": "លោក មាស វុធ"
    },
    "wife": {
      "en": "Mrs. Pen Pichchinda",
      "km": "លោកស្រី ប៉ែន ពេជ្រចិន្តា"
    },
    "husbandProfession": {
      "en": "Architect & Design Director",
      "km": "ស្ថាបត្យករ និងអ្នករចនាប្លង់"
    },
    "wifeProfession": {
      "en": "Managing Director of Construction & Decor",
      "km": "អ្នកគ្រប់គ្រងក្រុមហ៊ុនសំណង់ និងតុបតែងលម្អ"
    },
    "date": {
      "en": "May 17, 2024",
      "km": "ថ្ងៃទី 17 ខែឧសភា ឆ្នាំ 2024"
    },
    "highlight": {
      "en": "Creative couple blending architectural beauty, traditional values, and family resilience.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពថ្លៃថ្នូរ ស្រឡាញ់ទំនៀមទម្លាប់ និងការរួមសុខរួមទុក្ខ"
    }
  },
  {
    "id": 18,
    "file": "couple-18.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Chuob Samnang",
      "km": "លោក ជួប សំណាង"
    },
    "wife": {
      "en": "Mrs. Sey Sophy",
      "km": "លោកស្រី សី សុភី"
    },
    "husbandProfession": {
      "en": "Managing Director of Driving School & Member of Kampot City Council",
      "km": "អគ្គនាយកសាលាបើកបរយានយន្ត (ជួប សំណាង) និងសមាជិកក្រុមប្រឹក្សាក្រុងកំពត"
    },
    "wifeProfession": {
      "en": "Owner of NaNo Sound Kampot",
      "km": "ម្ចាស់ក្រុមហ៊ុន NaNo Sound Kampot"
    },
    "date": {
      "en": "May 17, 2024",
      "km": "ថ្ងៃទី 17 ខែឧសភា ឆ្នាំ 2024"
    },
    "highlight": {
      "en": "Prominent regional leaders fostering community growth and lasting marital devotion.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពរុងរឿង សុភមង្គលពេញបរិបូរណ៍ និងសេចក្តីស្រឡាញ់យូរអង្វែង"
    }
  },
  {
    "id": 19,
    "file": "couple-19.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Khut Sophorn",
      "km": "លោក ឃុត សោភ័ណ្ឌ"
    },
    "wife": {
      "en": "Mrs. Doungchan Bormey",
      "km": "លោកស្រី ដួងចន្ទ បូណ៌មី"
    },
    "husbandProfession": {
      "en": "Owner of Sophorn Fashion & Founder of GOLD Eagle",
      "km": "ម្ចាស់ហាងសម្លៀកបំពាក់ សោភ័ណ្ឌ និងស្ថាបនិកម៉ាកសញ្ញា GOLD Eagle (ឥន្ទ្រីមាស)"
    },
    "wifeProfession": {
      "en": "Business Entrepreneur & Fashion Manager",
      "km": "អាជីវករ និងអ្នកគ្រប់គ្រងហាង"
    },
    "date": {
      "en": "December 28, 2024",
      "km": "ថ្ងៃទី 28 ខែធ្នូ ឆ្នាំ 2024"
    },
    "highlight": {
      "en": "Inspiring entrepreneurial couple building modern Cambodian brands with family harmony.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពស្រស់បំព្រង សុខដុមរមនា និងក្តីស្រឡាញ់ដ៏រឹងមាំ"
    }
  },
  {
    "id": 20,
    "file": "couple-20.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Hen Channavuth",
      "km": "លោក ហែន ចាន់ណាវុធ"
    },
    "wife": {
      "en": "Mrs. Yav Kannika",
      "km": "លោកស្រី យ៉ាវ កន្និកា"
    },
    "husbandProfession": {
      "en": "Head of Internal Audit, Cambodia Rubber Research Institute",
      "km": "ប្រធានសវនកម្មផ្ទៃក្នុង នៃវិទ្យាស្ថានស្រាវជ្រាវកៅស៊ូកម្ពុជា"
    },
    "wifeProfession": {
      "en": "Owner of Tela Kannika Service Station",
      "km": "ម្ចាស់ស្ថានីយ៍ប្រេង តេលា កន្និកា"
    },
    "date": {
      "en": "December 28, 2024",
      "km": "ថ្ងៃទី 28 ខែធ្នូ ឆ្នាំ 2024"
    },
    "highlight": {
      "en": "Exemplary professional couple embodying integrity, diligence, and family unity.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពជាអ្នកដឹកនាំ កិត្តិយស និងសុភមង្គលគ្រួសារដ៏ខ្ពង់ខ្ពស់"
    }
  },
  {
    "id": 21,
    "file": "couple-21.webp",
    "isFounder": false,
    "husband": {
      "en": "H.E. Dr. Ros Parady",
      "km": "ឯកឧត្តមបណ្ឌិត រស់ ប៉ារ៉ាឌី"
    },
    "wife": {
      "en": "Lok Chumteav Dy Ratha",
      "km": "លោកជំទាវ ឌី រដ្ឋា"
    },
    "husbandProfession": {
      "en": "Advisor to Council of Ministers & Vice Rector of BELTEI Int. University",
      "km": "ទីប្រឹក្សាទីស្តីការគណៈរដ្ឋមន្ត្រី និងសាកលវិទ្យាធិការរង នៃសាកលវិទ្យាល័យ ប៊ែលធីអន្តរជាតិ"
    },
    "wifeProfession": {
      "en": "Entrepreneur & Corporate Director",
      "km": "សហគ្រិន និងអ្នកគ្រប់គ្រងធុរកិច្ច"
    },
    "date": {
      "en": "December 28, 2024",
      "km": "ថ្ងៃទី 28 ខែធ្នូ ឆ្នាំ 2024"
    },
    "highlight": {
      "en": "Distinguished educational leaders celebrated for academic excellence and inspiring couple love.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពរុងរឿង សុខដុមរមនា និងក្តីស្រឡាញ់ដ៏រឹងមាំយូរអង្វែង"
    }
  },
  {
    "id": 22,
    "file": "couple-22.webp",
    "isFounder": false,
    "husband": {
      "en": "H.E. Yim Sinorn",
      "km": "ឯកឧត្តម យឹម ស៊ីណន"
    },
    "wife": {
      "en": "Lok Chumteav Sophat Makara",
      "km": "លោកជំទាវ សុផាត មករា"
    },
    "husbandProfession": {
      "en": "Secretary of State, Ministry of Labour & Vocational Training",
      "km": "រដ្ឋលេខាធិការ ក្រសួងការងារ និងបណ្តុះបណ្តាលវិជ្ជាជីវៈ"
    },
    "wifeProfession": {
      "en": "Advisor to Ministry of Commerce",
      "km": "ទីប្រឹក្សា ក្រសួងពាណិជ្ជកម្ម"
    },
    "date": {
      "en": "December 28, 2024",
      "km": "ថ្ងៃទី 28 ខែធ្នូ ឆ្នាំ 2024"
    },
    "highlight": {
      "en": "Distinguished public servants leading with dedication, honor, and enduring partnership.",
      "km": "គូស្វាមីភរិយាគំរូជោគជ័យក្នុងវិជ្ជាជីវៈ និងការកសាងគ្រួសារគំរូប្រកបដោយភាពរុងរឿង"
    }
  },
  {
    "id": 23,
    "file": "couple-23.webp",
    "isFounder": false,
    "husband": {
      "en": "Oknha Dr. Kim Heang",
      "km": "ឧកញ៉ាបណ្ឌិត គីម ហ៊ាង"
    },
    "wife": {
      "en": "Lok Chumteav Oknha Kong Samnang",
      "km": "លោកជំទាវឧកញ៉ា គង់ សំណាង"
    },
    "husbandProfession": {
      "en": "Chairman of Borey Vimean Samnang",
      "km": "ប្រធានក្រុមប្រឹក្សាភិបាល បុរី វិមានសំណាង"
    },
    "wifeProfession": {
      "en": "CEO of Borey Vimean Samnang",
      "km": "អគ្គនាយិកា បុរី វិមានសំណាង"
    },
    "date": {
      "en": "June 27, 2025",
      "km": "ថ្ងៃទី 27 មិថុនា ឆ្នាំ 2025"
    },
    "highlight": {
      "en": "Iconic business visionaries shaping real estate excellence while demonstrating enduring couple love.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពថ្លៃថ្នូរ សេចក្តីស្រឡាញ់ និងការលះបង់ដើម្បីគ្រួសារ"
    }
  },
  {
    "id": 24,
    "file": "couple-24.webp",
    "isFounder": false,
    "husband": {
      "en": "Major General Prak Sophat",
      "km": "ឧត្តមសេនីយ៍ទោ ប្រាក់ សុផាត"
    },
    "wife": {
      "en": "Mrs. Pon Thenawath",
      "km": "លោកស្រី ប៉ុន ធនាវឌ្ឍន៍"
    },
    "husbandProfession": {
      "en": "Deputy Director of National Police Department",
      "km": "អនុប្រធាននាយកដ្ឋាននគរបាល"
    },
    "wifeProfession": {
      "en": "Civil Official & Executive Manager",
      "km": "មន្ត្រីរាជការ និងអ្នកគ្រប់គ្រង"
    },
    "date": {
      "en": "June 27, 2025",
      "km": "ថ្ងៃទី 27 មិថុនា ឆ្នាំ 2025"
    },
    "highlight": {
      "en": "Exemplary public security leader and devoted spouse exemplifying duty, honor, and warmth.",
      "km": "ចង់ឱ្យកូនកើតមក ស្អាត ឆ្លាត ត្រូវញញឹមឱ្យបានច្រើន"
    }
  },
  {
    "id": 25,
    "file": "couple-25.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Jean Karona",
      "km": "លោក ជាន ករុណា"
    },
    "wife": {
      "en": "Mrs. Kong Sreymon",
      "km": "លោកស្រី កង ស្រីម៉ុន"
    },
    "husbandProfession": {
      "en": "Director of HomeCare School",
      "km": "នាយកសាលារៀន ហូមឃែរ (HomeCare School)"
    },
    "wifeProfession": {
      "en": "Co-Director of HomeCare School",
      "km": "នាយិកាសាលារៀន ហូមឃែរ (HomeCare School)"
    },
    "date": {
      "en": "June 27, 2025",
      "km": "ថ្ងៃទី 27 មិថុនា ឆ្នាំ 2025"
    },
    "highlight": {
      "en": "Dedicated education leaders shaping future generations while nurturing family harmony.",
      "km": "ភាពត្រដាបត្រដួស ការគេរើសអើង ជាកម្លាំងចិត្តស្វែងរកការផ្លាស់ប្តូរ"
    }
  },
  {
    "id": 26,
    "file": "couple-26.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Loch Vannak",
      "km": "លោក ឡុច វណ្ណៈ"
    },
    "wife": {
      "en": "Mrs. Kadour Sokuntheary",
      "km": "លោកស្រី កាដូរ សុគន្ធារី"
    },
    "husbandProfession": {
      "en": "Civil Construction Engineer",
      "km": "វិស្វករសំណង់"
    },
    "wifeProfession": {
      "en": "Wholesale Business Owner of May May Brand",
      "km": "ម្ចាស់ហាងបោះដុំមួក ម៉ាយ ម៉ាយ"
    },
    "date": {
      "en": "June 27, 2025",
      "km": "ថ្ងៃទី 27 មិថុនា ឆ្នាំ 2025"
    },
    "highlight": {
      "en": "Hardworking enterprise couple building enduring family warmth and business growth.",
      "km": "ប្ដីប្រពន្ធស្រឡាញ់គ្នាស្មោះស្ម័គ្រ ធ្វើការងារអ្វីក៏រលូនទៅមុខ"
    }
  },
  {
    "id": 27,
    "file": "couple-27.webp",
    "isFounder": false,
    "husband": {
      "en": "H.E. Dim Sidat",
      "km": "ឯកឧត្តម ឌីម ស៊ីដាត"
    },
    "wife": {
      "en": "Lok Chumteav Thong Sokdapheara",
      "km": "លោកជំទាវ ថោង សុខដាភារ៉ា"
    },
    "husbandProfession": {
      "en": "Assistant to Senior Minister H.E. Preap Kol",
      "km": "ជំនួយការ ឯកឧត្តម ព្រាប កុល រដ្ឋមន្ត្រីប្រតិភូអមនាយករដ្ឋមន្ត្រី"
    },
    "wifeProfession": {
      "en": "HR & Administration Director, Rural Development Bank",
      "km": "នាយករដ្ឋបាល និងចាត់តាំងបុគ្គលិក ធនាគារកសិកម្ម និងអភិវឌ្ឍន៍ជនបទ"
    },
    "date": {
      "en": "June 27, 2025",
      "km": "ថ្ងៃទី 27 មិថុនា ឆ្នាំ 2025"
    },
    "highlight": {
      "en": "Distinguished government and banking leaders embodying grace, wisdom, and couple alignment.",
      "km": "ជាស្វាមី ធ្វើចិត្តឱ្យធ្ងន់ កុំចង់យកឈ្នះភរិយា"
    }
  },
  {
    "id": 28,
    "file": "couple-28.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Pen Savath",
      "km": "លោក ប៉ែន សាវ៉ាត"
    },
    "wife": {
      "en": "Mrs. La Sros",
      "km": "លោកស្រី ឡា ស្រស់"
    },
    "husbandProfession": {
      "en": "Commercial Entrepreneur & Executive",
      "km": "សហគ្រិន និងអ្នកគ្រប់គ្រងពាណិជ្ជកម្ម"
    },
    "wifeProfession": {
      "en": "Business Manager & Entrepreneur",
      "km": "អាជីវករ និងអ្នកគ្រប់គ្រងទូទៅ"
    },
    "date": {
      "en": "September 05, 2025",
      "km": "ថ្ងៃទី 05 កញ្ញា ឆ្នាំ 2025"
    },
    "highlight": {
      "en": "Energetic couple driven by solidarity, enterprise, and deep mutual understanding.",
      "km": "សុខចិត្តមេម៉ាយខាន់ស្លា ល្អជាងរៀបការខុសមនុស្ស"
    }
  },
  {
    "id": 29,
    "file": "couple-29.webp",
    "isFounder": false,
    "husband": {
      "en": "Brigadier General Hang Metta",
      "km": "លោកឧត្តមសេនីយ៍ត្រី ហង្ស មេត្តា"
    },
    "wife": {
      "en": "Mrs. Lim Thida",
      "km": "លោកស្រី លឹម ធីតា"
    },
    "husbandProfession": {
      "en": "Brigadier General / Senior Military Official",
      "km": "ឧត្តមសេនីយ៍ត្រី មន្ត្រីជាន់ខ្ពស់យោធា"
    },
    "wifeProfession": {
      "en": "Civil Servant & Executive",
      "km": "មន្ត្រីរាជការ និងអ្នកគ្រប់គ្រង"
    },
    "date": {
      "en": "September 05, 2025",
      "km": "ថ្ងៃទី 05 កញ្ញា ឆ្នាំ 2025"
    },
    "highlight": {
      "en": "Distinguished military leader and spouse embodying discipline, honor, and marital harmony.",
      "km": "លែងលះគ្នាពេលក្រ គេកាន់តែមើលងាយ"
    }
  },
  {
    "id": 30,
    "file": "couple-30.webp",
    "isFounder": false,
    "husband": {
      "en": "H.E. Dr. Aom Sengbora",
      "km": "ឯកឧត្តម បណ្ឌិត អោម សេងបូរ៉ា"
    },
    "wife": {
      "en": "Lok Chumteav So Serivathana",
      "km": "លោកជំទាវ សូ សេរីវឌ្ឍនា"
    },
    "husbandProfession": {
      "en": "Founder & President of CEO Master Club",
      "km": "ស្ថាបនិក និងប្រធាន CEO Master Club"
    },
    "wifeProfession": {
      "en": "Co-Founder of CEO Master Club",
      "km": "សហស្ថាបនិក CEO Master Club"
    },
    "date": {
      "en": "July 01, 2026",
      "km": "ថ្ងៃទី 01 កក្កដា ឆ្នាំ 2026"
    },
    "highlight": {
      "en": "Prominent business mentors and thought leaders fostering leadership, vision, and family love.",
      "km": "ឱ្យតែមានគ្រឹះក្ដីស្រឡាញ់រឹងមាំ បញ្ហាមិនមែនជាឧបសគ្គឡើយ"
    }
  },
  {
    "id": 31,
    "file": "couple-31.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Oung Phearak",
      "km": "លោក អួង ភារៈ"
    },
    "wife": {
      "en": "Mrs. Oeun Sophap",
      "km": "លោកស្រី អឿន សុភាព"
    },
    "husbandProfession": {
      "en": "Owner of Sophamongkol Wedding Embellishment",
      "km": "ម្ចាស់សំអាងការ សុភមង្គល"
    },
    "wifeProfession": {
      "en": "Owner of Sophamongkol Wedding Embellishment",
      "km": "ម្ចាស់សំអាងការ សុភមង្គល"
    },
    "date": {
      "en": "July 01, 2026",
      "km": "ថ្ងៃទី 01 កក្កដា ឆ្នាំ 2026"
    },
    "highlight": {
      "en": "Creative wedding artists celebrating traditional ceremonies, beauty, and lifelong partnership.",
      "km": "ប្ដីប្រពន្ធ ពេលបានឆ្លងកាត់ឧបសគ្គ កាន់តែស្រឡាញ់គ្នាខ្លាំង"
    }
  },
  {
    "id": 32,
    "file": "couple-32.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. San Darith",
      "km": "លោក សាន់ ដារិទ្ធិ"
    },
    "wife": {
      "en": "Mrs. Ty Sokleap",
      "km": "លោកស្រី ទី សុខលាភ"
    },
    "husbandProfession": {
      "en": "Deputy Governor of Mondulkiri Province",
      "km": "អភិបាលរង ខេត្តមណ្ឌលគិរី"
    },
    "wifeProfession": {
      "en": "Business Entrepreneur",
      "km": "អាជីវករ និងសហគ្រិន"
    },
    "date": {
      "en": "July 01, 2026",
      "km": "ថ្ងៃទី 01 កក្កដា ឆ្នាំ 2026"
    },
    "highlight": {
      "en": "Distinguished provincial executive and spouse embodying civic leadership, grace, and family joy.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពរុងរឿង សុខដុមរមនា និងក្តីស្រឡាញ់យូរអង្វែង"
    }
  },
  {
    "id": 33,
    "file": "couple-33.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Kai Kimsong",
      "km": "លោក កៃ គឹមសុង"
    },
    "wife": {
      "en": "Mrs. Heng Ith",
      "km": "លោកស្រី ហេង អិត"
    },
    "husbandProfession": {
      "en": "Entrepreneur & Business Executive",
      "km": "សហគ្រិន និងអ្នកដឹកនាំធុរកិច្ច"
    },
    "wifeProfession": {
      "en": "Business Manager & Entrepreneur",
      "km": "អាជីវករ និងអ្នកគ្រប់គ្រង"
    },
    "date": {
      "en": "July 01, 2026",
      "km": "ថ្ងៃទី 01 កក្កដា ឆ្នាំ 2026"
    },
    "highlight": {
      "en": "Exemplary couple celebrating sincere devotion, harmony, and enduring family strength.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយសេចក្តីស្រឡាញ់ដ៏ស្មោះស្ម័គ្រ សុខដុមរមនា និងការកសាងគ្រួសាររឹងមាំ"
    }
  },
  {
    "id": 34,
    "file": "couple-34.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Dong Roth",
      "km": "លោក ដុង រ័ត្ន"
    },
    "wife": {
      "en": "Mrs. Phat Channa",
      "km": "លោកស្រី ផាត ចាន់ណា"
    },
    "husbandProfession": {
      "en": "Entrepreneur & Business Executive",
      "km": "សហគ្រិន និងអ្នកដឹកនាំធុរកិច្ច"
    },
    "wifeProfession": {
      "en": "Business Manager & Entrepreneur",
      "km": "អាជីវករ និងអ្នកគ្រប់គ្រង"
    },
    "date": {
      "en": "September 01, 2026",
      "km": "ថ្ងៃទី 01 កញ្ញា ឆ្នាំ 2026"
    },
    "highlight": {
      "en": "Inspiring couple characterized by sweetness, solidarity, and profound mutual understanding.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពផ្អែមល្ហែម សាមគ្គីភាព និងការយោគយល់គ្នាទៅវិញទៅមក"
    }
  },
  {
    "id": 35,
    "file": "couple-35.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Heng Rothmony",
      "km": "លោក ហេង រ័ត្នមុនី"
    },
    "wife": {
      "en": "Mrs. Much Leangleang",
      "km": "លោកស្រី មុច លាងឡេង"
    },
    "husbandProfession": {
      "en": "Entrepreneur & Business Executive",
      "km": "សហគ្រិន និងអ្នកដឹកនាំធុរកិច្ច"
    },
    "wifeProfession": {
      "en": "Business Manager & Entrepreneur",
      "km": "អាជីវករ និងអ្នកគ្រប់គ្រង"
    },
    "date": {
      "en": "September 01, 2026",
      "km": "ថ្ងៃទី 01 កញ្ញា ឆ្នាំ 2026"
    },
    "highlight": {
      "en": "Exemplary couple embodying prosperity, joyful harmony, and enduring marital love.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពរុងរឿង សុខដុមរមនា និងក្តីស្រឡាញ់ដ៏រឹងមាំយូរអង្វែង"
    }
  },
  {
    "id": 36,
    "file": "couple-36.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Pich Pov",
      "km": "លោក ពេជ្រ ពៅ"
    },
    "wife": {
      "en": "Mrs. Sok Chea",
      "km": "លោកស្រី សុខ ជា"
    },
    "husbandProfession": {
      "en": "Entrepreneur & Business Executive",
      "km": "សហគ្រិន និងអ្នកដឹកនាំធុរកិច្ច"
    },
    "wifeProfession": {
      "en": "Business Manager & Entrepreneur",
      "km": "អាជីវករ និងអ្នកគ្រប់គ្រង"
    },
    "date": {
      "en": "September 01, 2026",
      "km": "ថ្ងៃទី 01 កញ្ញា ឆ្នាំ 2026"
    },
    "highlight": {
      "en": "Distinguished couple celebrated for mutual honor, profound affection, and family devotion.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពថ្លៃថ្នូរ សេចក្តីស្រឡាញ់ និងការលះបង់ដើម្បីសុភមង្គលគ្រួសារ"
    }
  },
  {
    "id": 37,
    "file": "couple-37.webp",
    "isFounder": false,
    "husband": {
      "en": "Mr. Tep Sophara",
      "km": "លោក ទេព សុផារ៉ា"
    },
    "wife": {
      "en": "Mrs. Thorn Pichmoniroth",
      "km": "លោកស្រី ថន ពេជ្រមុន្នីរ័ត្ន"
    },
    "husbandProfession": {
      "en": "Entrepreneur & Business Executive",
      "km": "សហគ្រិន និងអ្នកដឹកនាំធុរកិច្ច"
    },
    "wifeProfession": {
      "en": "Business Manager & Entrepreneur",
      "km": "អាជីវករ និងអ្នកគ្រប់គ្រង"
    },
    "date": {
      "en": "September 01, 2026",
      "km": "ថ្ងៃទី 01 កញ្ញា ឆ្នាំ 2026"
    },
    "highlight": {
      "en": "Warm exemplary couple embodying shared vision, emotional connection, and lifelong happiness.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយភាពកក់ក្តៅ ការយល់ចិត្តគ្នា និងការរួមដំណើរជីវិតប្រកបដោយក្តីសុខ"
    }
  },
  {
    "id": 38,
    "file": "couple-38.webp",
    "isFounder": false,
    "husband": {
      "en": "Brigadier General Men Sokha",
      "km": "លោកឧត្តមសេនីយ៍ត្រី ម៉ែន សុខា"
    },
    "wife": {
      "en": "Mrs. Hak Kunthea",
      "km": "លោកស្រី ហាក់ គន្ធា"
    },
    "husbandProfession": {
      "en": "Brigadier General / Senior Official",
      "km": "ឧត្តមសេនីយ៍ត្រី មន្ត្រីជាន់ខ្ពស់"
    },
    "wifeProfession": {
      "en": "Civil Servant & Executive",
      "km": "មន្ត្រីរាជការ និងអ្នកគ្រប់គ្រង"
    },
    "date": {
      "en": "September 01, 2026",
      "km": "ថ្ងៃទី 01 កញ្ញា ឆ្នាំ 2026"
    },
    "highlight": {
      "en": "Distinguished military executive and spouse exemplifying leadership, dignity, and blissful companionship.",
      "km": "គូស្វាមីភរិយាគំរូប្រកបដោយកិត្តិយស ភាពជាអ្នកដឹកនាំ និងសុភមង្គលគ្រួសារដ៏ថ្លៃថ្នូរ"
    }
  }
]

export const allFamilyWellbeingCouples = rawCouples
  .map((item) => ({
    ...item,
    src: coupleSrcByFile[item.file] || '',
  }))
  .filter((item) => Boolean(item.src))

export const founderCouple =
  allFamilyWellbeingCouples.find((c) => c.isFounder) || allFamilyWellbeingCouples[0] || null

export const roleModelCouples = allFamilyWellbeingCouples.filter((c) => !c.isFounder)
