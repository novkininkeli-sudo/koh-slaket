const accommodationModules = import.meta.glob('../../assets/images/accommodation/**/*.webp', {
  eager: true,
  import: 'default',
})

function naturalCompare(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
}

function getHousePhotos(slug, nameEn, nameKm) {
  const marker = `/accommodation/${slug}/`
  return Object.entries(accommodationModules)
    .filter(([path]) => path.includes(marker))
    .sort(([a], [b]) => naturalCompare(a, b))
    .map(([path, src], idx) => ({
      id: `${slug}-${idx + 1}-${path.split('/').pop()}`,
      src,
      alt: {
        en: `${nameEn} — Photo ${idx + 1}`,
        km: `${nameKm} — រូបភាពទី ${idx + 1}`,
      },
      caption: {
        en: `${nameEn} (${idx + 1})`,
        km: `${nameKm} (${idx + 1})`,
      },
    }))
}

const residencesMeta = [
  {
    slug: 'khmer-house',
    styleBadge: { en: 'Khmer Heritage Villa', km: 'ស្ថាបត្យកម្មឈើខ្មែរប្រណីត' },
    name: { en: 'The Khmer House', km: 'ផ្ទះខ្មែរ (The Khmer House)' },
    shortName: { en: 'The Khmer House', km: 'ផ្ទះខ្មែរ' },
    tagline: {
      en: 'Traditional Khmer timber villa & garden veranda',
      km: 'ស្ថាបត្យកម្មឈើខ្មែរប្រណីត បែបបុរាណពិតៗ',
    },
    description: {
      en: 'Hand-crafted Khmer hardwood architecture with elevated timber verandas, carved gables and serene tropical garden views — celebrating authentic Cambodian hospitality.',
      km: 'ផ្ទះឈើខ្មែរប្រណីតរចនាឡើងយ៉ាងផ្ចិតផ្ចង់ ជាមួយរានហាលឈើធំទូលាយ ក្បាច់ចម្លាក់ប្រពៃណី និងទេសភាពសួនធម្មជាតិដ៏ស្ងប់ស្ងាត់។',
    },
    highlights: [
      { en: 'Carved Khmer Hardwood', km: 'ស្ថាបត្យកម្មឈើប្រណីត' },
      { en: 'Elevated Veranda', km: 'រានហាលធំទូលាយ' },
      { en: 'Tropical Garden Views', km: 'ទេសភាពសួនធម្មជាតិ' },
    ],
  },
  {
    slug: 'longvek-house',
    styleBadge: { en: 'Longvek Architectural Suite', km: 'រចនាបថសម័យលង្វែក' },
    name: { en: 'The Longvek House', km: 'ផ្ទះលង្វែក (The Longvek House)' },
    shortName: { en: 'The Longvek House', km: 'ផ្ទះលង្វែក' },
    tagline: {
      en: 'Historic Longvek architectural residence',
      km: 'រចនាបថសម័យកាលលង្វែកដ៏រុងរឿង ធំទូលាយ',
    },
    description: {
      en: 'Rich dark timber interiors inspired by the historic Longvek era — blending regal Cambodian heritage details with spacious modern bedroom suites and warm ambient lighting.',
      km: 'ការរចនាខាងក្នុងដោយឈើប្រណីតបែបសម័យកាលលង្វែក រួមបញ្ចូលភាពប្រណីតបុរាណជាមួយបន្ទប់គេងទំនើបធំទូលាយ និងភ្លើងដ៏កក់ក្តៅ។',
    },
    highlights: [
      { en: 'Rich Timber Interiors', km: 'ការតុបតែងឈើបែបប្រណីត' },
      { en: 'Spacious Private Suite', km: 'បន្ទប់ស្នាក់នៅធំទូលាយ' },
      { en: 'Regal Heritage Mood', km: 'បរិយាកាសប្រវត្តិសាស្ត្រខ្មែរ' },
    ],
  },
  {
    slug: 'chic-house',
    styleBadge: { en: 'Contemporary Minimalist', km: 'រចនាបថទាន់សម័យ Chic' },
    name: { en: 'The Chic House', km: 'ផ្ទះឈីក (The Chic House)' },
    shortName: { en: 'The Chic House', km: 'ផ្ទះឈីក' },
    tagline: {
      en: 'Contemporary chic aesthetics & sunlit living',
      km: 'រចនាបថទាន់សម័យ Chic Minimalist ផាសុកភាព',
    },
    description: {
      en: 'Bright ivory interiors, sculptural pendant lighting and refined minimalist lines crafted for effortless modern comfort, restful weekends and stylish couples’ retreats.',
      km: 'ផ្ទៃខាងក្នុងពណ៌ភ្លឺស្រស់ថ្លា អំពូលរចនាទាន់សម័យ និងបន្ទាត់រចនាបថបែប Minimalist ផ្តល់ផាសុកភាពខ្ពស់សម្រាប់ការសម្រាកលំហែចុងសប្តាហ៍។',
    },
    highlights: [
      { en: 'Sunlit Ivory Palette', km: 'ពណ៌ភ្លឺស្រស់ថ្លា' },
      { en: 'Modern Designer Lighting', km: 'ភ្លើងរចនាទាន់សម័យ' },
      { en: 'Plush Lounge & Suite', km: 'ផាសុកភាពទំនើបខ្ពស់' },
    ],
  },
  {
    slug: 'japanese-house',
    styleBadge: { en: 'Zen Retreat Residence', km: 'រចនាបថជប៉ុន Zen' },
    name: { en: 'The Japanese House', km: 'ផ្ទះជប៉ុន (The Japanese House)' },
    shortName: { en: 'The Japanese House', km: 'ផ្ទះជប៉ុន' },
    tagline: {
      en: 'Japanese Zen architecture with peaceful courtyards',
      km: 'រចនាបថជប៉ុន Zen សាមញ្ញ ជ្រះថ្លា និងស្ងប់ស្ងាត់',
    },
    description: {
      en: 'Warm natural cedar tones, shoji-inspired timber screens and calm Zen proportions designed for unhurried rest, mindfulness and quiet restoration.',
      km: 'ពណ៌ឈើធម្មជាតិដ៏កក់ក្តៅ ជញ្ជាំងរចនាបថជប៉ុន Zen សាមញ្ញ ជ្រះថ្លា និងស្ងប់ស្ងាត់ ស័ក្តិសមសម្រាប់ការសម្រាកលំហែចិត្តកាយ។',
    },
    highlights: [
      { en: 'Shoji Timber Detailing', km: 'ក្បាច់ឈើបែបជប៉ុន' },
      { en: 'Serene Zen Calm', km: 'ភាពស្ងប់ស្ងាត់ជ្រះថ្លា' },
      { en: 'Restorative Sanctuary', km: 'បន្ទប់សម្រាកស្ដារថាមពល' },
    ],
  },
  {
    slug: 'french-house',
    styleBadge: { en: 'French Colonial Suite', km: 'ស្ថាបត្យកម្មបារាំង' },
    name: { en: 'The French House', km: 'ផ្ទះបារាំង (The French House)' },
    shortName: { en: 'The French House', km: 'ផ្ទះបារាំង' },
    tagline: {
      en: 'French colonial style suites & grand verandas',
      km: 'ស្ថាបត្យកម្មអាណានិគមបារាំង ថ្លៃថ្នូរ និងល្អប្រណីត',
    },
    description: {
      en: 'Timeless French colonial elegance paired with expansive living spaces, open-plan lounge zones and warm hardwood floors ideal for executive delegations and extended stays.',
      km: 'ភាពថ្លៃថ្នូរនៃស្ថាបត្យកម្មបារាំងរួមបញ្ចូលជាមួយបន្ទប់ទទួលភ្ញៀវធំទូលាយ កម្រាលឈើប្រណីត ស័ក្តិសមសម្រាប់ភ្ញៀវ VIP និងការស្នាក់នៅជាលក្ខណៈគ្រួសារ។',
    },
    highlights: [
      { en: 'Grand Living Space', km: 'បន្ទប់ទទួលភ្ញៀវធំទូលាយ' },
      { en: 'Colonial Elegance', km: 'ស្ថាបត្យកម្មបារាំងថ្លៃថ្នូរ' },
      { en: 'VIP & Family Ready', km: 'ស័ក្តិសមសម្រាប់ VIP និងគ្រួសារ' },
    ],
  },
  {
    slug: 'grooms-house',
    styleBadge: { en: 'Wedding & VIP Suite', km: 'វីឡាពិសេសសម្រាប់ពិធីមង្គលការ' },
    name: { en: "Groom's House", km: 'ផ្ទះកូនកំលោះ (Groom’s House)' },
    shortName: { en: "Groom's House", km: 'ផ្ទះកូនកំលោះ' },
    tagline: {
      en: 'Exclusively appointed bridal & groom preparation villa',
      km: 'ផ្ទះឈើប្រណីតសម្រាប់កូនកំលោះ និងក្រុមគ្រួសារក្នុងថ្ងៃមង្គលការ',
    },
    description: {
      en: 'An exclusively appointed traditional elevated villa crafted for the groom and family preparations — offering ceremonial grandeur, spacious lounge comfort and complete privacy.',
      km: 'ផ្ទះកូនកំលោះរចនាឡើងយ៉ាងប្រណីតសម្រាប់កូនកំលោះ និងក្រុមគ្រួសារ ត្រៀមខ្លួនក្នុងថ្ងៃមង្គលការដ៏មហោឡារិក ជាមួយផាសុកភាព និងឯកជនភាពខ្ពស់។',
    },
    highlights: [
      { en: 'Ceremonial Timber Villa', km: 'ផ្ទះឈើសម្រាប់ពិធីការ' },
      { en: 'Groom Prep & Lounge', km: 'បន្ទប់ត្រៀមខ្លួនធំទូលាយ' },
      { en: 'Complete Privacy', km: 'ឯកជនភាពកម្រិតខ្ពស់' },
    ],
  },
  {
    slug: 'tents-room',
    styleBadge: { en: 'Waterside Luxury Glamping', km: 'តង់ប្រណីតមាត់ទឹក (Glamping)' },
    name: { en: "Tent's Room", km: 'តង់ (Tent’s Room)' },
    shortName: { en: "Tent's Room", km: 'តង់' },
    tagline: {
      en: 'Luxury waterside glamping dome amidst lush nature',
      km: 'តង់សម្រាកលំហែកាយប្រណីតមាត់ទឹក ជិតស្និទ្ធធម្មជាតិ',
    },
    description: {
      en: 'Panoramic waterside glamping dome resting on a private lakeside timber deck — equipped with plush bedding, air-conditioning, kayaking access and unforgettable sunset views.',
      km: 'តង់ប្រណីតបែប Glamping លើរានហាលឈើមាត់ទឹក បំពាក់ដោយគ្រែគេងផាសុកភាព ម៉ាស៊ីនត្រជាក់ ទូកកាយ៉ាក់ និងទេសភាពថ្ងៃលិចដ៏ស្រស់ត្រកាល។',
    },
    highlights: [
      { en: 'Private Lakeside Deck', km: 'រានហាលឈើឯកជនមាត់ទឹក' },
      { en: 'Air-Conditioned Comfort', km: 'ម៉ាស៊ីនត្រជាក់ និងបរិក្ខារពេញលេញ' },
      { en: 'Kayaking & Sunset Views', km: 'ជិះទូកកាយ៉ាក់ និងមើលថ្ងៃលិច' },
    ],
  },
]

export const accommodationResidences = residencesMeta.map((meta) => {
  const photos = getHousePhotos(meta.slug, meta.name.en, meta.shortName.km)
  return {
    ...meta,
    cover: photos[0]?.src || '',
    photos,
  }
})

export const accommodationHeroImage =
  accommodationResidences.find((r) => r.slug === 'tents-room')?.cover ||
  accommodationResidences[0]?.cover ||
  ''
