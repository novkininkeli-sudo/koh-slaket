/**
 * Experiences — MICE & Events: Courtesy Visit to the Governor of Mondulkiri (25 Sep 2026)
 * Sourced from https://www.kouprengpret.com/events/mou/governor-of-mondulkiri
 */

const photoModules = import.meta.glob(
  '../../assets/images/mice/mondulkiri-2026/*.webp',
  { eager: true, import: 'default' },
)

const sortedEntries = Object.entries(photoModules).sort(([a], [b]) =>
  a.localeCompare(b, undefined, { numeric: true }),
)

export const mondulkiriPhotos = sortedEntries.map(([pathKey, src], idx) => {
  const file = pathKey.split('/').pop()
  const isOfficialMeeting = idx < 6
  return {
    id: `mondulkiri-${String(idx + 1).padStart(2, '0')}`,
    file,
    src,
    alt: {
      en: isOfficialMeeting
        ? `Courtesy Visit with the Governor of Mondulkiri Province — Official Meeting (${idx + 1})`
        : `Mondulkiri Provincial Delegation & Executive Retreat (${idx + 1})`,
      km: isOfficialMeeting
        ? `ទស្សនកិច្ចគួរសមជាមួយឯកឧត្តមអភិបាលខេត្តមណ្ឌលគិរី — ជំនួបផ្លូវការ (${idx + 1})`
        : `ដំណើរទស្សនកិច្ចគណៈប្រតិភូ និងការសម្រាកលំហែនៅខេត្តមណ្ឌលគិរី (${idx + 1})`,
    },
    caption: {
      en: isOfficialMeeting
        ? 'Courtesy Visit to the Governor of Mondulkiri Province — 25 September 2026'
        : 'Mondulkiri Delegation Tour & Highland Retreat — 25 September 2026',
      km: isOfficialMeeting
        ? 'ទស្សនកិច្ចគួរសមជាមួយឯកឧត្តមអភិបាលខេត្តមណ្ឌលគិរី — ២៥ កញ្ញា ២០២៦'
        : 'ដំណើរទស្សនកិច្ចគណៈប្រតិភូ និងទេសភាពធម្មជាតិខេត្តមណ្ឌលគិរី — ២៥ កញ្ញា ២០២៦',
    },
  }
})

export const mondulkiriVisitContent = {
  eyebrow: {
    en: 'Official Delegation & Incentive Mission · 25 September 2026',
    km: 'ទស្សនកិច្ចគួរសម និងបេសកកម្មផ្លូវការ · ២៥ កញ្ញា ២០២៦',
  },
  title: {
    en: 'Courtesy Visit to the Governor of Mondulkiri Province',
    km: 'ទស្សនកិច្ចគួរសមជាមួយឯកឧត្តមអភិបាលខេត្តមណ្ឌលគិរី',
  },
  lead: {
    en: 'Strengthening institutional cooperation, provincial tourism exchange and executive leadership retreats across Cambodia.',
    km: 'ពង្រឹងកិច្ចសហប្រតិបត្តិការស្ថាប័ន ការផ្លាស់ប្ដូរវិស័យទេសចរណ៍ និងកម្មវិធីដំណើរទស្សនកិច្ចគណៈប្រតិភូនៅកម្ពុជា។',
  },
  paragraphs: [
    {
      en: 'On 25 September 2026, Koh Slaket Group and KouPrenGPret Harmony Development Center founders Mr. Pich Chetra and Mrs. Chan Davy led an executive delegation on an official courtesy visit to H.E. the Governor of Mondulkiri Province.',
      km: 'នាថ្ងៃទី ២៥ ខែកញ្ញា ឆ្នាំ ២០២៦ លោក ពេជ្រ ចិត្រា និងលោកស្រី ច័ន្ទ ដាវី ស្ថាបនិកក្រុមអាជីវកម្មកោះស្លាកែត និងមជ្ឈមណ្ឌលសុខដុមរមនា គូព្រេងព្រឹទ្ធ បានដឹកនាំគណៈប្រតិភូចូលជួបសម្ដែងការគួរសមជាមួយឯកឧត្តមអភិបាលនៃគណៈអភិបាលខេត្តមណ្ឌលគិរី។',
    },
    {
      en: 'Combining formal provincial protocol, gift exchange and a curated highland incentive retreat through Mondulkiri’s scenic landscapes and Bousra Waterfall, the visit showcases the Group’s MICE, executive hosting and institutional partnership capabilities.',
      km: 'ដំណើរទស្សនកិច្ចនេះបានរួមបញ្ចូលជំនួបពិភាក្សាការងារផ្លូវការ ការជូនវត្ថុអនុស្សាវរីយ៍ និងដំណើរកម្សាន្តស្វែងយល់ពីសក្ដានុពលធម្មជាតិខេត្តមណ្ឌលគិរី រួមទាំងទឹកជ្រោះប៊ូស្រា ដែលបង្ហាញពីសមត្ថភាពរៀបចំកម្មវិធី MICE ការទទួលបដិសណ្ឋារកិច្ចគណៈប្រតិភូ និងកិច្ចសហប្រតិបត្តិការថ្នាក់ខេត្ត។',
    },
  ],
  highlights: [
    { en: 'Official Courtesy Protocol', km: 'ពិធីការជំនួបគួរសមផ្លូវការ' },
    { en: 'Provincial Tourism Exchange', km: 'ការផ្លាស់ប្ដូរវិស័យទេសចរណ៍' },
    { en: 'Executive Incentive Retreat', km: 'ដំណើរទស្សនកិច្ចគណៈប្រតិភូ' },
  ],
}
