/**
 * Impact — Khmer Culture: UNESCO Intangible Cultural Heritage — Khmer Wedding
 * Photos sourced from https://www.kouprengpret.com/events/main-events?event=02-dec-2026
 */

const photoModules = import.meta.glob(
  '../../assets/images/impact/culture/*.webp',
  { eager: true, import: 'default' },
)

const sortedEntries = Object.entries(photoModules).sort(([a], [b]) =>
  a.localeCompare(b, undefined, { numeric: true }),
)

export const khmerCulturePhotos = sortedEntries.map(([pathKey, src], idx) => {
  const file = pathKey.split('/').pop()
  return {
    id: `culture-${String(idx + 1).padStart(2, '0')}`,
    file,
    src,
    alt: {
      en: `UNESCO Khmer Wedding Cultural Heritage Celebration at Koh Slaket (${idx + 1})`,
      km: `ទិដ្ឋភាពអបអរសាទរ «អាពាហ៍ពិពាហ៍ខ្មែរ» បេតិកភណ្ឌវប្បធម៌អរូបី UNESCO នៅកោះស្លាកែត (${idx + 1})`,
    },
    caption: {
      en: 'Celebration of Khmer Wedding as an Intangible Cultural Heritage of Humanity by UNESCO — Koh Slaket',
      km: 'ការអបអរសាទរ «អាពាហ៍ពិពាហ៍ខ្មែរ» ដែលត្រូវបានចុះក្នុងបញ្ជីសម្បត្តិបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិរបស់ UNESCO — កោះស្លាកែត',
    },
  }
})

export const khmerCultureHeroImage =
  khmerCulturePhotos[0]?.src || khmerCulturePhotos[4]?.src || ''

export const khmerCultureContent = {
  eyebrow: {
    en: 'UNESCO Intangible Cultural Heritage · Khmer Culture',
    km: 'បេតិកភណ្ឌវប្បធម៌អរូបី UNESCO · វប្បធម៌ខ្មែរ',
  },
  title: {
    en: 'Celebrating “Khmer Wedding” — Intangible Cultural Heritage of Humanity',
    km: 'អបអរសាទរ «អាពាហ៍ពិពាហ៍ខ្មែរ» សម្បត្តិបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិ UNESCO',
  },
  lead: {
    en: 'Keeping Khmer architecture, cuisine, music, film and living wedding traditions visible and respected across generations.',
    km: 'លើកតម្កើងស្ថាបត្យកម្ម ម្ហូបអាហារ តន្ត្រី ភាពយន្ត និងប្រពៃណីអាពាហ៍ពិពាហ៍ខ្មែរឱ្យនៅរស់រវើកឆ្លងកាត់គ្រប់ជំនាន់។',
  },
  paragraphs: [
    {
      en: 'Koh Slaket Group and KouPrenGPret Harmony Center proudly join the Cambodian people in celebrating the recognition of “Khmer Wedding” by UNESCO — a milestone honouring Cambodia’s timeless customs, traditional attire, sacred rituals and national cultural identity.',
      km: 'ក្រុមអាជីវកម្មកោះស្លាកែត និងមជ្ឈមណ្ឌលសុខដុមរមនា គូព្រេងព្រឹទ្ធ សូមចូលរួមអបអរសាទរយ៉ាងក្លៀវក្លាចំពោះសមិទ្ធផលដ៏មានតម្លៃនេះ ដែលជាមោទនភាពដ៏ធំធេងរបស់ប្រជាជនកម្ពុជា និងជាការទទួលស្គាល់តម្លៃដ៏វិសេសវិសាលនៃប្រពៃណី ទំនៀមទម្លាប់ និងអត្តសញ្ញាណវប្បធម៌ខ្មែរ។',
    },
    {
      en: 'Through Koh Slaket Studios, Davitra Media, resort cultural programming and our February 2025 MoU with the Ministry of Culture and Fine Arts, we are committed to preserving, promoting and passing these living Khmer traditions to future generations.',
      km: 'តាមរយៈកោះស្លាកែតស្ទូឌីយោ ដាវីត្រា មេឌា កម្មវិធីវប្បធម៌នៅរមណីយដ្ឋាន និងអនុស្សរណៈសហប្រតិបត្តិការជាមួយក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ (កុម្ភៈ ២០២៥) យើងប្តេជ្ញាថែរក្សា លើកតម្កើង និងបន្តផ្សព្វផ្សាយមរតកវប្បធម៌ខ្មែរដ៏ល្អផូរផង់នេះពីមួយជំនាន់ទៅមួយជំនាន់។',
    },
  ],
  quote: {
    en: 'Khmer Wedding is more than a ceremony marking the beginning of a new family — it embodies love, respect, family unity and the timeless cultural identity of the Khmer people.',
    km: 'អាពាហ៍ពិពាហ៍ខ្មែរ មិនត្រឹមតែជាពិធីបង្កើតគ្រួសារថ្មីប៉ុណ្ណោះទេ ប៉ុន្តែជាការបង្ហាញពីសេចក្តីស្រឡាញ់ ការគោរព ការផ្សារភ្ជាប់រវាងគ្រួសារ និងតម្លៃវប្បធម៌ជាតិខ្មែរ។',
  },
}
