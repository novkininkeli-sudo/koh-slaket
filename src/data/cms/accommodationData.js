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
    styleBadge: {
      en: 'Longvek-Era Interior Design',
      km: 'ការរចនាខាងក្នុងបែបសម័យលង្វែក (Longvek-Era Interior Design)',
    },
    name: { en: 'Khmer Longvek Bungalow', km: 'ផ្ទះខ្មែរលង្វែក (Khmer Longvek Bungalow)' },
    shortName: { en: 'Khmer Longvek Bungalow', km: 'ផ្ទះខ្មែរលង្វែក' },
    tagline: {
      en: 'Longvek-Era Interior Design',
      km: 'ការរចនាខាងក្នុងបែបសម័យលង្វែក — ផ្ទះខ្មែរលង្វែក',
    },
    description: {
      en: 'Rich dark timber interiors inspired by the historic Longvek era — blending regal Cambodian heritage details with spacious modern bedroom suites and warm ambient lighting.',
      km: 'ការរចនាខាងក្នុងដោយឈើប្រណីតបែបសម័យកាលលង្វែក រួមបញ្ចូលភាពប្រណីតបុរាណជាមួយបន្ទប់គេងទំនើបធំទូលាយ និងភ្លើងដ៏កក់ក្តៅ។',
    },
    highlights: [
      { en: 'Longvek-Era Interior Design', km: 'ការរចនាបែបសម័យលង្វែក' },
      { en: 'Spacious Private Suite', km: 'បន្ទប់ស្នាក់នៅធំទូលាយ' },
      { en: 'Regal Heritage Mood', km: 'បរិយាកាសប្រវត្តិសាស្ត្រខ្មែរ' },
    ],
  },
  {
    slug: 'chic-house',
    styleBadge: {
      en: 'Moroccan-Inspired Interior Design',
      km: 'ការរចនាខាងក្នុងបែបម៉ារ៉ុក (Moroccan-Inspired Interior Design)',
    },
    name: { en: 'Khmer Chic Bungalow', km: 'ផ្ទះខ្មែរឈីក (Khmer Chic Bungalow)' },
    shortName: { en: 'Khmer Chic Bungalow', km: 'ផ្ទះខ្មែរឈីក' },
    tagline: {
      en: 'Moroccan-Inspired Interior Design',
      km: 'ការរចនាខាងក្នុងបែបម៉ារ៉ុក — ផ្ទះខ្មែរឈីក',
    },
    description: {
      en: 'Warm Moroccan-inspired interior design blending sunlit ivory tones, sculptural pendant lighting and refined modern comfort — crafted for restful weekends and stylish couples’ retreats.',
      km: 'ផ្ទះខ្មែរឈីករចនាខាងក្នុងបែបម៉ារ៉ុកដ៏ទាក់ទាញ ជាមួយពណ៌ភ្លឺស្រស់ថ្លា អំពូលរចនាទាន់សម័យ និងផាសុកភាពខ្ពស់សម្រាប់ការសម្រាកលំហែចុងសប្តាហ៍។',
    },
    highlights: [
      { en: 'Moroccan-Inspired Interior', km: 'ការរចនាខាងក្នុងបែបម៉ារ៉ុក' },
      { en: 'Modern Designer Lighting', km: 'ភ្លើងរចនាទាន់សម័យ' },
      { en: 'Plush Lounge & Suite', km: 'ផាសុកភាពទំនើបខ្ពស់' },
    ],
  },
  {
    slug: 'japanese-house',
    styleBadge: {
      en: 'Japanese Interior Design',
      km: 'ការរចនាខាងក្នុងបែបជប៉ុន (Japanese Interior Design)',
    },
    name: { en: 'Khmer Japanese Bungalow', km: 'ផ្ទះខ្មែរជប៉ុន (Khmer Japanese Bungalow)' },
    shortName: { en: 'Khmer Japanese Bungalow', km: 'ផ្ទះខ្មែរជប៉ុន' },
    tagline: {
      en: 'Japanese Interior Design',
      km: 'ការរចនាខាងក្នុងបែបជប៉ុន — ផ្ទះខ្មែរជប៉ុន',
    },
    description: {
      en: 'Warm natural cedar tones, shoji-inspired timber screens and calm Japanese interior proportions designed for unhurried rest, mindfulness and quiet restoration.',
      km: 'ការរចនាខាងក្នុងបែបជប៉ុនជាមួយពណ៌ឈើធម្មជាតិដ៏កក់ក្តៅ សាមញ្ញ ជ្រះថ្លា និងស្ងប់ស្ងាត់ ស័ក្តិសមសម្រាប់ការសម្រាកលំហែចិត្តកាយ។',
    },
    highlights: [
      { en: 'Japanese Interior Design', km: 'ការរចនាខាងក្នុងបែបជប៉ុន' },
      { en: 'Serene Zen Calm', km: 'ភាពស្ងប់ស្ងាត់ជ្រះថ្លា' },
      { en: 'Restorative Sanctuary', km: 'បន្ទប់សម្រាកស្ដារថាមពល' },
    ],
  },
  {
    slug: 'french-house',
    styleBadge: {
      en: 'Western Interior Design',
      km: 'ការរចនាខាងក្នុងបែបបស្ចិមប្រទេស (Western Interior Design)',
    },
    name: { en: 'Khmer French Bungalow', km: 'ផ្ទះខ្មែរបារាំង (Khmer French Bungalow)' },
    shortName: { en: 'Khmer French Bungalow', km: 'ផ្ទះខ្មែរបារាំង' },
    tagline: {
      en: 'Western Interior Design',
      km: 'ការរចនាខាងក្នុងបែបបស្ចិមប្រទេស — ផ្ទះខ្មែរបារាំង',
    },
    description: {
      en: 'Timeless Western interior design paired with expansive living spaces, open-plan lounge zones and warm hardwood floors ideal for executive delegations and extended stays.',
      km: 'ផ្ទះខ្មែរបារាំងដែលមានការរចនាខាងក្នុងបែបបស្ចិមប្រទេសដ៏ថ្លៃថ្នូរ បន្ទប់ទទួលភ្ញៀវធំទូលាយ កម្រាលឈើប្រណីត ស័ក្តិសមសម្រាប់ភ្ញៀវ VIP និងការស្នាក់នៅជាលក្ខណៈគ្រួសារ។',
    },
    highlights: [
      { en: 'Western Interior Design', km: 'ការរចនាខាងក្នុងបែបបស្ចិមប្រទេស' },
      { en: 'Grand Living Space', km: 'បន្ទប់ទទួលភ្ញៀវធំទូលាយ' },
      { en: 'VIP & Family Ready', km: 'ស័ក្តិសមសម្រាប់ VIP និងគ្រួសារ' },
    ],
  },
  {
    slug: 'grooms-house',
    styleBadge: {
      en: 'Traditional Khmer Wedding Preparation · Wellness Zone',
      km: 'ផ្ទះត្រៀមពិធីមង្គលការប្រពៃណីខ្មែរ · ស្ថិតក្នុងតំបន់ Wellness',
    },
    name: { en: 'Groom’s House', km: 'ផ្ទះកូនកំលោះ (Groom’s House)' },
    shortName: { en: 'Groom’s House', km: 'ផ្ទះកូនកំលោះ' },
    tagline: {
      en: 'Traditional Khmer Wedding Preparation — Located in the Wellness Zone',
      km: 'ផ្ទះត្រៀមពិធីមង្គលការប្រពៃណីខ្មែរ — ស្ថិតក្នុងតំបន់ Wellness',
    },
    description: {
      en: 'Nestled within the tranquil Wellness zone, this traditional elevated timber villa is dedicated to Khmer wedding preparations for the groom and family — offering ceremonial grandeur, spacious lounge comfort and complete privacy.',
      km: 'ស្ថិតក្នុងតំបន់ Wellness ផ្ទះកូនកំលោះត្រូវបានរចនាឡើងយ៉ាងប្រណីតសម្រាប់កូនកំលោះ និងក្រុមគ្រួសារ ត្រៀមខ្លួនក្នុងពិធីមង្គលការប្រពៃណីខ្មែរ ជាមួយផាសុកភាព និងឯកជនភាពខ្ពស់។',
    },
    highlights: [
      { en: 'Traditional Khmer Wedding Prep', km: 'ត្រៀមពិធីមង្គលការប្រពៃណីខ្មែរ' },
      { en: 'Located in Wellness Zone', km: 'ស្ថិតក្នុងតំបន់ Wellness' },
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
