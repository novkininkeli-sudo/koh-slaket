/**
 * Impact — Environment: Green Canopy, Waterways & Natural Architecture
 */

const photoModules = import.meta.glob(
  '../../assets/images/impact/environment/*.webp',
  { eager: true, import: 'default' },
)

const photoSrcByFile = Object.fromEntries(
  Object.entries(photoModules).map(([pathKey, src]) => [
    pathKey.split('/').pop(),
    src,
  ]),
)

export const environmentHeroImage =
  photoSrcByFile['01.webp'] || photoSrcByFile['03.webp'] || ''

const rawPhotos = [
  {
    id: 'env-01',
    file: '01.webp',
    caption: {
      en: 'Orchid-lined timber footbridge over tranquil waterways framed by lush trees across Koh Slaket',
      km: 'ស្ពានឈើប្រកបដោយផ្កាអ័រគីដេឆ្លងកាត់ផ្ទៃទឹកដ៏ស្ងប់ស្ងាត់ និងដើមឈើបៃតងខ្ចីនៅកោះស្លាកែត',
    },
  },
  {
    id: 'env-02',
    file: '02.webp',
    caption: {
      en: 'Low-rise natural timber architecture nestled among tropical ferns and flowering garden paths',
      km: 'ស្ថាបត្យកម្មឈើធម្មជាតិលាយឡំជាមួយសួនផ្កា រុក្ខជាតិបៃតង និងផ្លូវដើរម្លប់ត្រជាក់',
    },
  },
  {
    id: 'env-03',
    file: '03.webp',
    caption: {
      en: 'Waterfront promenade shaded by cascading green vines and lakeside blooms',
      km: 'ផ្លូវដើរមាត់ទឹកដែលមានម្លប់វល្លិបៃតង និងផ្កាចម្រុះពណ៌តាមបណ្ដោយបឹងធម្មជាតិ',
    },
  },
  {
    id: 'env-04',
    file: '04.webp',
    caption: {
      en: 'Low-impact kayaking along peaceful waterways lined with native trees and greenery',
      km: 'ការជិះទូកកាយ៉ាក់ដែលមិនប៉ះពាល់បរិស្ថានលើផ្ទៃទឹកស្ងប់ស្ងាត់អមដោយធម្មជាតិបៃតង',
    },
  },
  {
    id: 'env-05',
    file: '05.webp',
    caption: {
      en: 'Open botanical walkways inviting families to slow down and reconnect with nature',
      km: 'ផ្លូវដើរក្នុងសួនធម្មជាតិបើកទូលាយសម្រាប់គ្រួសារសម្រាកលំហែ និងស្រូបយកខ្យល់បរិសុទ្ធ',
    },
  },
  {
    id: 'env-06',
    file: '06.webp',
    caption: {
      en: 'Dense green canopy corridors providing natural shade and cool microclimates year-round',
      km: 'គម្របដើមឈើបៃតងក្រាស់ដែលផ្ដល់ម្លប់ធម្មជាតិ និងបរិយាកាសត្រជាក់ស្រួលពេញមួយឆ្នាំ',
    },
  },
  {
    id: 'env-07',
    file: '07.webp',
    caption: {
      en: 'Living tree-tunnel pathways preserving biodiversity across our 100,000 square meters sanctuary',
      km: 'ផ្លូវដើរក្រោមម្លប់ឈើធម្មជាតិដែលជួយថែរក្សាជីវចម្រុះលើផ្ទៃដី ១០០,០០០ ម៉ែត្រការ៉េ',
    },
  },
]

export const environmentPhotos = rawPhotos
  .map((item) => ({
    ...item,
    src: photoSrcByFile[item.file] || '',
  }))
  .filter((item) => Boolean(item.src))
