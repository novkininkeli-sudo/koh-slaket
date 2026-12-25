/**
 * Impact — Community: Local Artisans, Markets & Community Gatherings
 */

const photoModules = import.meta.glob(
  '../../assets/images/impact/community/*.webp',
  { eager: true, import: 'default' },
)

const photoSrcByFile = Object.fromEntries(
  Object.entries(photoModules).map(([pathKey, src]) => [
    pathKey.split('/').pop(),
    src,
  ]),
)

export const communityHeroImage =
  photoSrcByFile['01.webp'] || photoSrcByFile['04.webp'] || ''

const rawPhotos = [
  {
    id: 'community-01',
    file: '01.webp',
    caption: {
      en: 'Tree-shaded community market bringing local vendors, families and guests together at Koh Slaket',
      km: 'ផ្សារសហគមន៍ក្រោមម្លប់ឈើបៃតង ដែលផ្សារភ្ជាប់អាជីវករក្នុងស្រុក គ្រួសារ និងភ្ញៀវនៅកោះស្លាកែត',
    },
  },
  {
    id: 'community-04',
    file: '04.webp',
    caption: {
      en: 'Traditional Khmer cakes, fresh local fruits and warm hospitality shared with community guests',
      km: 'នំប្រពៃណីខ្មែរ ផ្លែឈើស្រស់ក្នុងស្រុក និងបដិសណ្ឋារកិច្ចដ៏កក់ក្ដៅសម្រាប់ភ្ញៀវសហគមន៍',
    },
  },
  {
    id: 'community-02',
    file: '02.webp',
    caption: {
      en: 'Cambodian krama fashion and handcrafted woven accessories showcased by local artisans',
      km: 'សម្លៀកបំពាក់ក្រមាខ្មែរ និងផលិតផលសិប្បកម្មត្បាញដោយដៃរបស់សិប្បករក្នុងស្រុក',
    },
  },
  {
    id: 'community-03',
    file: '03.webp',
    caption: {
      en: 'Local Cambodian food producers sharing authentic Khmer flavors and culinary heritage',
      km: 'អ្នកផលិតម្ហូបអាហារក្នុងស្រុកចែករំលែករសជាតិខ្មែរ និងផលិតផលប្រពៃណីខ្មែរ',
    },
  },
  {
    id: 'community-05',
    file: '05.webp',
    caption: {
      en: 'Cambodian entrepreneurs presenting local wellness and lifestyle brands at Koh Slaket',
      km: 'សហគ្រិនខ្មែរដាក់តាំងបង្ហាញផលិតផលថែរក្សាសុខភាព និងរបៀបរស់នៅក្នុងស្រុកនៅកោះស្លាកែត',
    },
  },
  {
    id: 'community-06',
    file: '06.webp',
    caption: {
      en: 'Warm gift-giving and joyful fellowship among community hosts and visitors',
      km: 'ការចែករំលែកអំណោយ និងបរិយាកាសស្និទ្ធស្នាលរីករាយរវាងសហគមន៍ និងភ្ញៀវចូលរួម',
    },
  },
  {
    id: 'community-07',
    file: '07.webp',
    caption: {
      en: 'Community partners and local business owners collaborating in an open-air garden setting',
      km: 'ដៃគូសហគមន៍ និងម្ចាស់អាជីវកម្មក្នុងស្រុកសហការគ្នាក្នុងបរិយាកាសសួនធម្មជាតិ',
    },
  },
  {
    id: 'community-08',
    file: '08.webp',
    caption: {
      en: 'Community gathering celebrating unity, mutual care and shared purpose',
      km: 'ការជួបជុំសហគមន៍ដែលបង្ហាញពីសាមគ្គីភាព ការយកចិត្តទុកដាក់ និងគោលបំណងរួម',
    },
  },
]

export const communityPhotos = rawPhotos
  .map((item) => ({
    ...item,
    src: photoSrcByFile[item.file] || '',
  }))
  .filter((item) => Boolean(item.src))
