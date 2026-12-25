/**
 * About — Recognition: Official Ministerial MoU Ceremonies & Photo Galleries
 * Photos sourced from:
 *  - https://www.kouprengpret.com/events/mou/min-of-culture-fine-arts
 *  - https://www.kouprengpret.com/events/mou/min-of-info-2025
 *  - https://www.kouprengpret.com/events/mou/min-of-info-2022
 */

const culture2025Modules = import.meta.glob(
  '../../assets/images/recognition/min-of-culture-2025/*.webp',
  { eager: true, import: 'default' },
)

const info2025Modules = import.meta.glob(
  '../../assets/images/recognition/min-of-info-2025/*.webp',
  { eager: true, import: 'default' },
)

const info2022Modules = import.meta.glob(
  '../../assets/images/recognition/min-of-info-2022/*.webp',
  { eager: true, import: 'default' },
)

function buildPhotoList(modules, prefix, titleEn, titleKm) {
  return Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([pathKey, src], idx) => ({
      id: `${prefix}-${String(idx + 1).padStart(2, '0')}`,
      file: pathKey.split('/').pop(),
      src,
      alt: {
        en: `${titleEn} — Photo ${idx + 1}`,
        km: `${titleKm} — រូបភាពទី ${idx + 1}`,
      },
      caption: {
        en: titleEn,
        km: titleKm,
      },
    }))
}

export const recognitionMouAlbums = [
  {
    id: 'min-of-culture-fine-arts',
    date: {
      en: '18 February 2025',
      km: '១៨ កុម្ភៈ ២០២៥',
    },
    tabLabel: {
      en: 'Ministry of Culture & Fine Arts (Feb 2025)',
      km: 'ក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ (កុម្ភៈ ២០២៥)',
    },
    source: {
      en: 'Official MoU Signing · Ministry of Culture and Fine Arts',
      km: 'ពិធីចុះអនុស្សរណៈផ្លូវការ · ក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ',
    },
    title: {
      en: 'Memorandum of Understanding with the Ministry of Culture and Fine Arts',
      km: 'អនុស្សរណៈយោគយល់គ្នាជាមួយក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ',
    },
    summary: {
      en: 'Formal Memorandum of Understanding advancing Khmer cultural preservation, artistic promotion, original music, educational content production and local creative employment.',
      km: 'អនុស្សរណៈយោគយល់គ្នាជាផ្លូវការក្នុងការលើកស្ទួយការអភិរក្សវប្បធម៌ខ្មែរ សិល្បៈ បទចម្រៀងដើម ការផលិតមាតិកាអប់រំ និងការបង្កើតការងារផ្នែកច្នៃប្រឌិត។',
    },
    photos: buildPhotoList(
      culture2025Modules,
      'mocfa-2025',
      'MoU with Ministry of Culture & Fine Arts (18 February 2025)',
      'អនុស្សរណៈជាមួយក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ (១៨ កុម្ភៈ ២០២៥)',
    ),
  },
  {
    id: 'min-of-info-2025',
    date: {
      en: '15 March 2025',
      km: '១៥ មីនា ២០២៥',
    },
    tabLabel: {
      en: 'Ministry of Information (Mar 2025)',
      km: 'ក្រសួងព័ត៌មាន (មីនា ២០២៥)',
    },
    source: {
      en: 'Official MoU Signing · Ministry of Information',
      km: 'ពិធីចុះអនុស្សរណៈផ្លូវការ · ក្រសួងព័ត៌មាន',
    },
    title: {
      en: 'Memorandum of Understanding with the Ministry of Information (2025)',
      km: 'អនុស្សរណៈយោគយល់គ្នាជាមួយក្រសួងព័ត៌មាន (២០២៥)',
    },
    summary: {
      en: 'Strategic cooperation strengthening positive public media, cultural storytelling, family-harmony programming and nationwide educational broadcasts.',
      km: 'កិច្ចសហប្រតិបត្តិការយុទ្ធសាស្ត្រពង្រឹងប្រព័ន្ធផ្សព្វផ្សាយវិជ្ជមាន ការនិទានរឿងវប្បធម៌ កម្មវិធីសុខដុមរមនាគ្រួសារ និងការផ្សព្វផ្សាយអប់រំទូទាំងប្រទេស។',
    },
    photos: buildPhotoList(
      info2025Modules,
      'moi-2025',
      'MoU with Ministry of Information (15 March 2025)',
      'អនុស្សរណៈជាមួយក្រសួងព័ត៌មាន (១៥ មីនា ២០២៥)',
    ),
  },
  {
    id: 'min-of-info-2022',
    date: {
      en: '04 March 2022',
      km: '០៤ មីនា ២០២២',
    },
    tabLabel: {
      en: 'Ministry of Information (Mar 2022)',
      km: 'ក្រសួងព័ត៌មាន (មីនា ២០២២)',
    },
    source: {
      en: 'Official MoU Signing · TVK & Ministry of Information',
      km: 'ពិធីចុះអនុស្សរណៈផ្លូវការ · ទទក និងក្រសួងព័ត៌មាន',
    },
    title: {
      en: 'Memorandum of Understanding with National Television of Cambodia (TVK) — Ministry of Information',
      km: 'អនុស្សរណៈយោគយល់គ្នាជាមួយអគ្គនាយកដ្ឋានទូរទស្សន៍ជាតិកម្ពុជា (ទទក) — ក្រសួងព័ត៌មាន',
    },
    summary: {
      en: 'Formal partnership between the General Department of National Television of Cambodia (TVK) and Davitra Media / Koh Slaket on producing cultural, educational and creative television programmes.',
      km: 'កិច្ចសហប្រតិបត្តិការរវាងអគ្គនាយកដ្ឋានទូរទស្សន៍ជាតិកម្ពុជា (ទទក) និងផលិតកម្ម ដាវីត្រា មេឌា / កោះស្លាកែត លើការផលិតកម្មវិធីទូរទស្សន៍វប្បធម៌ អប់រំ និងកម្មវិធីច្នៃប្រឌិតផ្សេងៗ។',
    },
    photos: buildPhotoList(
      info2022Modules,
      'moi-2022',
      'MoU with Ministry of Information / TVK (March 2022)',
      'អនុស្សរណៈជាមួយក្រសួងព័ត៌មាន / ទទក (មីនា ២០២២)',
    ),
  },
]
