import wellnessDayTripperImg from '@/assets/images/wellness/day-tripper.webp'
import wellnessOvernightImg from '@/assets/images/wellness/overnight-reset.webp'
import wellnessRelaxImg from '@/assets/images/wellness/relax-reconnect.webp'
import wellnessMealImg from '@/assets/images/wellness/wellness-meal.webp'
import wellnessDessertImg from '@/assets/images/wellness/wellness-dessert.webp'
import wellnessBoatImg from '@/assets/images/wellness/wellness-boat-cruise.webp'

const retailsModules = import.meta.glob('../../assets/images/2. Retails */**/*.webp', {
  eager: true,
  import: 'default',
})

const recreationModules = import.meta.glob('../../assets/images/3. Recreation */**/*.webp', {
  eager: true,
  import: 'default',
})

const preWeddingModules = import.meta.glob('../../assets/images/5. Pre-wedding */**/*.webp', {
  eager: true,
  import: 'default',
})

const weddingCeremonyModules = import.meta.glob('../../assets/images/press/28-nov-2026/*.webp', {
  eager: true,
  import: 'default',
})

const weddingGalleryModules = import.meta.glob('../../assets/images/wedding-gallery/*.webp', {
  eager: true,
  import: 'default',
})

const harmonyHallModules = import.meta.glob('../../assets/images/harmony-hall/*.webp', {
  eager: true,
  import: 'default',
})

const culturalGalleryModules = import.meta.glob(
  '../../assets/images/cultural-experiences-gallery/*.webp',
  {
    eager: true,
    import: 'default',
  },
)

function naturalCompare(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
}

function collectFromGlob(modules, marker, labelEn, labelKm, frame = 'photo') {
  const normalizedMarker = marker.normalize('NFC')
  return Object.entries(modules)
    .filter(([path]) => path.normalize('NFC').includes(normalizedMarker))
    .sort(([a], [b]) => naturalCompare(a, b))
    .map(([path, src], idx) => ({
      id: `${marker}-${idx}-${path.split('/').pop()}`,
      src,
      frame,
      label: {
        en: `${labelEn} #${idx + 1}`,
        km: `${labelKm} #${idx + 1}`,
      },
    }))
}

/* ============================================================================
 * RECREATION (3. Recreation (done) — Sports Activities subfolders)
 * ============================================================================ */
const quadBikePhotos = collectFromGlob(
  recreationModules,
  '/Sports Activities/ម៉ូតូកង់៤/',
  'Quad Bike Riding',
  'ជិះម៉ូតូកង់ ៤',
  'photo',
)
const pedalBoatPhotos = collectFromGlob(
  recreationModules,
  '/Sports Activities/ជិះទាទឹក/',
  'Swan Pedal Boating',
  'ជិះទាទឹក',
  'photo',
)
const tugOfWarPhotos = collectFromGlob(
  recreationModules,
  '/Sports Activities/ទាញព្រាត់/',
  'Tug of War & Team Games',
  'ល្បែងទាញព្រាត់ និងសកម្មភាពក្រុម',
  'photo',
)
const otherRecreationPhotos = collectFromGlob(
  recreationModules,
  '/Sports Activities/other/',
  'Outdoor Recreation & Lakeside Grounds',
  'ការកម្សាន្ត និងទីធ្លាធម្មជាតិ',
  'photo',
)

export const recreationCategories = [
  {
    id: 'quad-bike',
    label: { en: 'Quad Bike (ATV)', km: 'ជិះម៉ូតូកង់ ៤' },
    subtitle: {
      en: 'Open-air ATV rides along scenic resort trails',
      km: 'ជិះម៉ូតូកង់ ៤ កម្សាន្តតាមផ្លូវធម្មជាតិដ៏ស្រស់ស្អាត',
    },
    items: quadBikePhotos,
  },
  {
    id: 'pedal-boat',
    label: { en: 'Water Pedal Boats', km: 'ជិះទាទឹក' },
    subtitle: {
      en: 'Relaxed swan pedal boating across calm lotus waters',
      km: 'ជិះទាទឹកកម្សាន្តលើផ្ទៃបឹងដ៏ស្ងប់ស្ងាត់',
    },
    items: pedalBoatPhotos,
  },
  {
    id: 'tug-of-war',
    label: { en: 'Team Games & Tug of War', km: 'ទាញព្រាត់ និងល្បែងក្រុម' },
    subtitle: {
      en: 'Joyful outdoor team building and group challenges',
      km: 'ល្បែងប្រជាប្រិយ និងសកម្មភាពសាមគ្គីភាពជាក្រុម',
    },
    items: tugOfWarPhotos,
  },
  {
    id: 'outdoor-leisure',
    label: { en: 'Sports & Resort Grounds', km: 'កីឡា និងសកម្មភាពផ្សេងៗ' },
    subtitle: {
      en: 'Traditional boat rowing, cycling and open green lawns',
      km: 'អុំទូកប្រពៃណី ជិះកង់ និងទីធ្លាបៃតងធំទូលាយ',
    },
    items: otherRecreationPhotos,
  },
]

/* ============================================================================
 * RETAILS (2. Retails (done) — C&C Mart & Romdoul Malis Rout)
 * ============================================================================ */
const ccMartPhotos = collectFromGlob(
  retailsModules,
  '/1.  C&C Mart (done)/Mart/',
  'C & C Mart',
  'ហាង C & C Mart',
  'photo',
)
const romdoulRawEntries = Object.entries(retailsModules).filter(([path]) =>
  path.normalize('NFC').includes('/2. Romdoul Malis Rout (done)/ម្លិះរួត/'.normalize('NFC')),
)

function findRomdoulAsset(filename) {
  const match = romdoulRawEntries.find(([path]) => path.endsWith(`/${filename}`))
  return match ? match[1] : ''
}

const romdoulPoster1En = findRomdoulAsset('rj0001-rodouljasmine-poster-06.webp')
const romdoulPoster1Km = findRomdoulAsset('rj0001-rodouljasmine-poster-05.webp')
const romdoulPoster2En = findRomdoulAsset('rj0001-rodouljasmine-poster2-a-06.webp')
const romdoulPoster2Km = findRomdoulAsset('rj0001-rodouljasmine-poster2-a-05.webp')

const romdoulPhotos = [
  {
    id: 'romdoul-malis-rout-poster-1',
    src: romdoulPoster1En || romdoulPoster1Km,
    srcByLang: {
      en: romdoulPoster1En,
      km: romdoulPoster1Km,
    },
    frame: 'poster-34',
    label: {
      en: 'Romdoul Malis Rout — Cambodian Craft #1',
      km: 'រំដួលម្លិះរួត — ស្នាដៃសិប្បកម្មខ្មែរ #1',
    },
  },
  {
    id: 'romdoul-malis-rout-poster-2',
    src: romdoulPoster2En || romdoulPoster2Km,
    srcByLang: {
      en: romdoulPoster2En,
      km: romdoulPoster2Km,
    },
    frame: 'poster-34',
    label: {
      en: 'Romdoul Malis Rout — Cambodian Craft #2',
      km: 'រំដួលម្លិះរួត — ស្នាដៃសិប្បកម្មខ្មែរ #2',
    },
  },
].filter((item) => Boolean(item.src))

export const retailsCategories = [
  {
    id: 'cc-mart',
    label: { en: 'C&C Mart — Convenience Store', km: 'C&C Mart — ហាងលក់ទំនិញប្រចាំថ្ងៃ' },
    items: ccMartPhotos,
  },
  {
    id: 'romdoul-malis-rout',
    label: { en: 'Romduol Mlis Ruot Souvenir Shop', km: 'រំដួលម្លិះរួត — វត្ថុអនុស្សាវរីយ៍' },
    items: romdoulPhotos,
  },
]

/* ============================================================================
 * PRE-WEDDING & COMMERCIAL PHOTOGRAPHY
 * (5. Pre-wedding & Commercial Photography (done))
 * ============================================================================ */
const cheatChornayOrder = [
  'snr-0285-edit.webp',
  'dsc09788-copy.webp',
  'dsc08769-copy.webp',
  'dsc-2688.webp',
  'dsc08808-copy.webp',
  'dsc08943-copy.webp',
  'dsc09106.webp',
  'dsc09604-copy.webp',
  'night-lveng-chan-01.webp',
  'night-lveng-chan-02.webp',
]

const cheatChornayPhotos = collectFromGlob(
  preWeddingModules,
  '/Pre-wedding/Cheat & Chornay/',
  'Pre-Wedding — Cheat & Chornay',
  'ថតរូប Pre-Wedding — Cheat & Chornay',
  'portrait-safe',
)
  .sort((a, b) => {
    const idxA = cheatChornayOrder.findIndex((f) => a.id.endsWith(`-${f}`))
    const idxB = cheatChornayOrder.findIndex((f) => b.id.endsWith(`-${f}`))
    if (idxA !== -1 && idxB !== -1) return idxA - idxB
    if (idxA !== -1) return -1
    if (idxB !== -1) return 1
    return naturalCompare(a.id, b.id)
  })
  .map((item, idx) => ({
    ...item,
    label: {
      en: `Pre-Wedding — Cheat & Chornay #${idx + 1}`,
      km: `ថតរូប Pre-Wedding — Cheat & Chornay #${idx + 1}`,
    },
  }))
const reachNataPhotos = collectFromGlob(
  preWeddingModules,
  '/Pre-wedding/Reach & Nata/',
  'Pre-Wedding — Reach & Nata',
  'ថតរូប Pre-Wedding — Reach & Nata',
  'portrait-safe',
)
const commercialPhotos = collectFromGlob(
  preWeddingModules,
  '/Pre-wedding & commercial photos/',
  'Commercial Photography',
  'ការថតរូបពាណិជ្ជកម្ម',
  'portrait-safe',
)

const weddingCeremonyOrder = [
  '08.webp',
  '07.webp',
  '09.webp',
  '02.webp',
  '03.webp',
  '04.webp',
  '10.webp',
]

const weddingCheatChornayPhotos = Object.entries(weddingGalleryModules)
  .filter(([path]) => (path.split('/').pop() || '').startsWith('cheat-chornay-'))
  .sort(([a], [b]) => naturalCompare(a, b))
  .map(([path, src], idx) => ({
    id: `wedding-cheat-chornay-${idx}-${path.split('/').pop()}`,
    src,
    frame: 'portrait-safe',
    label: {
      en: `Wedding — Cheat & Chornay #${idx + 1}`,
      km: `ពិធីមង្គលការ — Cheat & Chornay #${idx + 1}`,
    },
  }))

const weddingReachNataNewPhotos = Object.entries(weddingGalleryModules)
  .filter(([path]) => (path.split('/').pop() || '').startsWith('reach-nata-'))
  .sort(([a], [b]) => naturalCompare(a, b))
  .map(([path, src], idx) => ({
    id: `wedding-reach-nata-new-${idx}-${path.split('/').pop()}`,
    src,
    frame: 'portrait-safe',
    label: {
      en: `Wedding — Reach & Nata #${idx + 1}`,
      km: `ពិធីមង្គលការ — Reach & Nata #${idx + 1}`,
    },
  }))

const weddingReachNataPressPhotos = Object.entries(weddingCeremonyModules)
  .filter(([path]) => weddingCeremonyOrder.includes(path.split('/').pop() || ''))
  .sort(([a], [b]) => {
    const fileA = a.split('/').pop() || ''
    const fileB = b.split('/').pop() || ''
    return weddingCeremonyOrder.indexOf(fileA) - weddingCeremonyOrder.indexOf(fileB)
  })
  .map(([path, src], idx) => ({
    id: `wedding-ceremony-${idx}-${path.split('/').pop()}`,
    src,
    frame: 'portrait-safe',
    label: {
      en: `Wedding — Reach & Nata #${weddingReachNataNewPhotos.length + idx + 1}`,
      km: `ពិធីមង្គលការ — Reach & Nata #${weddingReachNataNewPhotos.length + idx + 1}`,
    },
  }))

const weddingReachNataPhotos = [...weddingReachNataNewPhotos, ...weddingReachNataPressPhotos]
const weddingCeremonyPhotos = [...weddingCheatChornayPhotos, ...weddingReachNataPhotos]

export const preWeddingCategories = [
  {
    id: 'cheat-chornay',
    label: { en: 'Cheat & Chornay', km: 'គូស្វាមីភរិយា Cheat & Chornay' },
    items: cheatChornayPhotos,
  },
  {
    id: 'reach-nata',
    label: { en: 'Reach & Nata', km: 'គូស្វាមីភរិយា Reach & Nata' },
    items: reachNataPhotos,
  },
  {
    id: 'commercial-shoot',
    label: { en: 'Commercial Photography', km: 'ការថតរូបពាណិជ្ជកម្ម' },
    items: commercialPhotos,
  },
]

export const weddingPhotographySections = [
  {
    id: 'pre-wedding',
    title: {
      en: 'Pre-Wedding Photography',
      km: 'ការថតរូប Pre-Wedding',
    },
    tagline: {
      en: 'Romantic lakeside, lotus pond and heritage couple portraits.',
      km: 'ការថតរូបគូស្វាមីភរិយាដ៏រ៉ូមែនទិក នៅមាត់ទឹក ស្រះឈូក និងស្ថាបត្យកម្មបុរាណខ្មែរ។',
    },
    cover: cheatChornayPhotos[0]?.src || reachNataPhotos[0]?.src || '',
    coverPos: 'center 25%',
    albums: [
      {
        id: 'all-pre-wedding',
        label: { en: 'All Couples', km: 'រូបភាពទាំងអស់' },
        items: [...cheatChornayPhotos, ...reachNataPhotos],
      },
      {
        id: 'cheat-chornay',
        label: { en: 'Cheat & Chornay', km: 'គូស្វាមីភរិយា Cheat & Chornay' },
        items: cheatChornayPhotos,
      },
      {
        id: 'reach-nata',
        label: { en: 'Reach & Nata', km: 'គូស្វាមីភរិយា Reach & Nata' },
        items: reachNataPhotos,
      },
    ],
    items: [...cheatChornayPhotos, ...reachNataPhotos],
  },
  {
    id: 'wedding',
    title: {
      en: 'Wedding Photography',
      km: 'ការថតរូបពិធីមង្គលការ',
    },
    tagline: {
      en: 'Sacred Khmer wedding rituals, processions and LVENG CHAN celebrations.',
      km: 'ពិធីមង្គលការប្រពៃណីខ្មែរ ក្បួនហែជំនូន ពិធីកាត់សក់ និងអនុស្សាវរីយ៍នៅល្វែងច័ន្ទ។',
    },
    cover: weddingReachNataPhotos[0]?.src || weddingCeremonyPhotos[0]?.src || '',
    coverPos: 'center 26%',
    featuredVideo: {
      url: 'https://www.facebook.com/reel/894810157022703/',
      poster: weddingReachNataPhotos[0]?.src || weddingCeremonyPhotos[0]?.src || '',
      eyebrow: {
        en: 'Wedding Film Highlight · Facebook Reel',
        km: 'វីដេអូពិធីមង្គលការ · Facebook Reel',
      },
      title: {
        en: 'Traditional Khmer Wedding Highlight Reel',
        km: 'វីដេអូអនុស្សាវរីយ៍ពិធីមង្គលការប្រពៃណីខ្មែរ',
      },
      desc: {
        en: 'Tap play to watch authentic Khmer wedding ceremony moments celebrated at Koh Slaket right here.',
        km: 'ចុចប៊ូតុងចាក់ដើម្បីទស្សនាទិដ្ឋភាពដ៏ឧឡារិក និងកក់ក្តៅនៃពិធីមង្គលការប្រពៃណីខ្មែរនៅកោះស្លាកែតភ្លាមៗ។',
      },
    },
    albums: [
      {
        id: 'all-wedding',
        label: { en: 'All Couples', km: 'រូបភាពទាំងអស់' },
        items: weddingCeremonyPhotos,
      },
      {
        id: 'wedding-cheat-chornay',
        label: { en: 'Cheat & Chornay', km: 'គូស្វាមីភរិយា Cheat & Chornay' },
        items: weddingCheatChornayPhotos,
      },
      {
        id: 'wedding-reach-nata',
        label: { en: 'Reach & Nata', km: 'គូស្វាមីភរិយា Reach & Nata' },
        items: weddingReachNataPhotos,
      },
    ],
    items: weddingCeremonyPhotos,
  },
  {
    id: 'commercial',
    title: {
      en: 'Commercial Photography',
      km: 'ការថតរូបពាណិជ្ជកម្ម',
    },
    tagline: {
      en: 'Editorial fashion, brand campaigns and architectural heritage backdrops.',
      km: 'ការថតរូបផ្សព្វផ្សាយពាណិជ្ជកម្ម ម៉ូដសម្លៀកបំពាក់ និងទីតាំងបេតិកភណ្ឌខ្មែរ។',
    },
    cover: commercialPhotos[0]?.src || '',
    coverPos: 'center 25%',
    items: commercialPhotos,
  },
]

/* ============================================================================
 * SALA SOKDOM (Indoor Multipurpose Event Hall — Up to 200 Guests)
 * ============================================================================ */
const harmonyHallPhotos = collectFromGlob(
  harmonyHallModules,
  '/harmony-hall/',
  'Sala Sokdom',
  'សាលសុខុដុម (Sala Sokdom)',
  'photo',
)

export const harmonyHallCategories = [
  {
    id: 'harmony-hall',
    label: {
      en: 'Sala Sokdom — Indoor Multipurpose Event Hall',
      km: 'សាលសុខុដុម — សាលកម្មវិធីក្នុងអគារ (ដល់ ២០០ នាក់)',
    },
    items: harmonyHallPhotos,
  },
]

/* ============================================================================
 * CULTURAL EXPERIENCES — KHMER FOLK GAMES, TRADITIONAL DANCE & CELEBRATIONS
 * ============================================================================ */
const culturalPhotoCaptions = {
  '01.webp': {
    en: 'Traditional Cambodian clay-pot smashing folk game (Veay Ka-am)',
    km: 'ល្បែងប្រជាប្រិយខ្មែរ «វាយក្អម» ដ៏សប្បាយរីករាយ',
  },
  '02.webp': {
    en: 'Festive Khmer circle dance (Romvong) in front of LVENG CHAN heritage residence',
    km: 'រាំវង់ប្រពៃណីខ្មែរក្រោមទង់ពណ៌ចម្រុះនៅមុខភូមិគ្រឹះល្វែងច័ន្ទ',
  },
  '03.webp': {
    en: 'Traditional decorated Khmer ox-cart cultural parade at Koh Slaket',
    km: 'ក្បួនដង្ហែរទេះគោប្រពៃណីខ្មែរដ៏រស់រវើកនៅកោះស្លាកែត',
  },
  '04.webp': {
    en: 'International guest in traditional Khmer silk savoring freshly steamed Fish Amok',
    km: 'ភ្ញៀវអន្តរជាតិក្នុងឈុតប្រពៃណីខ្មែរ រីករាយជាមួយអាម៉ុកត្រីចំហុយស្លឹកចេក',
  },
  '05.webp': {
    en: 'Khmer New Year festive lane adorned with star lanterns and folk games',
    km: 'បរិយាកាសសង្ក្រាន្ត និងផ្កាយគោមចម្រុះពណ៌នៅកោះស្លាកែត',
  },
  '06.webp': {
    en: 'Energetic traditional sack race (Lot Bav) during resort cultural gatherings',
    km: 'ល្បែងប្រជាប្រិយ «លោតបាវ» ដ៏រីករាយក្នុងកម្មវិធីជួបជុំ',
  },
  '07.webp': {
    en: 'Synchronized wooden-ski team-building game beneath sparkling garden garlands',
    km: 'សកម្មភាពហ្គេមសាមគ្គីភាពជាក្រុមដើរលើស្គីឈើក្រោមម្លប់ធម្មជាតិ',
  },
  '08.webp': {
    en: 'Joyful group balloon dance and interactive festival challenge on stage',
    km: 'សកម្មភាពរាំ និងលេងហ្គេមកម្សាន្តជាក្រុមលើឆាកធម្មជាតិ',
  },
  '09.webp': {
    en: 'Traditional blindfolded clay-pot game beneath colorful hanging umbrellas',
    km: 'ល្បែងវាយក្អមប្រពៃណីខ្មែរក្រោមម្លប់ឆ័ត្រចម្រុះពណ៌',
  },
  '10.webp': {
    en: 'Vibrant evening poolside celebration and music showcase at The Shore Splash Pool',
    km: 'ពិធីជប់លៀង និងកម្មវិធីតន្ត្រីពេលយប់ដ៏រីករាយនៅមាត់អាងហែលទឹក',
  },
  '11.webp': {
    en: 'Interactive traditional Khmer dance workshop in front of LVENG CHAN heritage residence',
    km: 'វគ្គបង្រៀនរាំប្រពៃណីខ្មែរដ៏រស់រវើកនៅមុខភូមិគ្រឹះល្វែងច័ន្ទ',
  },
}

const culturalExperiencesPhotos = Object.entries(culturalGalleryModules)
  .sort(([a], [b]) => naturalCompare(a, b))
  .map(([path, src], idx) => {
    const file = path.split('/').pop() || ''
    return {
      id: `cultural-exp-${idx}-${file}`,
      src,
      frame: 'portrait-safe',
      label: culturalPhotoCaptions[file] || {
        en: `Koh Slaket Cultural Experience #${idx + 1}`,
        km: `បទពិសោធន៍វប្បធម៌កោះស្លាកែត #${idx + 1}`,
      },
    }
  })

const pickCulturalPhotos = (files) =>
  files
    .map((f) => culturalExperiencesPhotos.find((p) => p.id.endsWith(`-${f}`)))
    .filter(Boolean)

export const culturalExperiencesCategories = [
  {
    id: 'cultural-all',
    label: { en: 'All Cultural Moments', km: 'ទិដ្ឋភាពវប្បធម៌ទាំងអស់' },
    items: culturalExperiencesPhotos,
  },
  {
    id: 'folk-games-dance',
    label: { en: 'Folk Games & Traditional Dance', km: 'ល្បែងប្រជាប្រិយ និងរាំវង់' },
    items: pickCulturalPhotos([
      '01.webp',
      '02.webp',
      '11.webp',
      '05.webp',
      '06.webp',
      '07.webp',
      '08.webp',
      '09.webp',
    ]),
  },
  {
    id: 'heritage-culinary-celebrations',
    label: { en: 'Heritage, Culinary & Celebrations', km: 'វប្បធម៌ ម្ហូបអាហារ និងពិធីជប់លៀង' },
    items: pickCulturalPhotos(['03.webp', '04.webp', '10.webp']),
  },
]

/* ============================================================================
 * REAL FEATURED COVERS (Used across Experiences & Business Units)
 * ============================================================================ */
export const realExperienceCovers = {
  recreation: quadBikePhotos[0]?.src || '',
  retails: ccMartPhotos[0]?.src || '',
  preWedding: cheatChornayPhotos[0]?.src || commercialPhotos[0]?.src || '',
  wellnessDayTripper: wellnessDayTripperImg,
  wellnessOvernight: wellnessOvernightImg,
  wellnessRelax: wellnessRelaxImg,
  wellnessMeal: wellnessMealImg,
  wellnessDessert: wellnessDessertImg,
  wellnessBoat: wellnessBoatImg,
}

/* ============================================================================
 * WELLNESS RETREAT COLLECTION (Extracted from Wellness content.pdf)
 * ============================================================================ */
export const wellnessRetreatCollection = {
  eyebrow: {
    en: 'Koh Slaket Wellness - A Natural Wellness Sanctuary and Healthspan',
    km: 'សុខុមាលភាព កោះស្លាកែត — ទីសម្រាកក្នុងធម្មជាតិ និងការរស់នៅប្រកបដោយសុខភាពល្អបានយូរ',
  },
  title: {
    en: 'Wellness Retreat Collection',
    km: 'កញ្ចប់កម្មវិធីសម្រាកសុខុមាលភាព',
  },
  subtitle: {
    en: 'Reconnect with nature. Restore your balance.',
    km: 'ភ្ជាប់ខ្លួនឡើងវិញជាមួយធម្មជាតិ។ ស្ដារតុល្យភាពជីវិតរបស់អ្នក។',
  },
  intro: {
    en: 'Immerse yourself in a tranquil natural sanctuary surrounded by cascading waterfalls, lush greenery, and the soothing sounds of birdsong. Enjoy Nature Sound Immersion, mindfulness practices, meditation, and a rejuvenating foot reflexology walk—designed to relax your body, ease stress, and reconnect with nature.',
    km: 'សម្រាកលំហែកាយ និងផ្លូវចិត្តនៅក្នុងទីជម្រកធម្មជាតិដ៏ស្ងប់ស្ងាត់ ហ៊ុមព័ទ្ធដោយទឹកធ្លាក់ រុក្ខជាតិបៃតងខ្ចី និងសំឡេងបក្សីធម្មជាតិ។ រីករាយជាមួយការស្តាប់សំឡេងធម្មជាតិ ការអនុវត្តសតិ សមាធិ និងការដើរម៉ាស្សាបាតជើងបែបធម្មជាតិ ដើម្បីបន្ធូរភាពតានតឹង និងស្ដារថាមពលរាងកាយឡើងវិញ។',
  },
  packages: [
    {
      id: 'day-tripper',
      number: '01',
      title: { en: 'Serene Escape', km: 'លំហែស្ងប់ចិត្ត' },
      tag: null,
      duration: { en: '7AM - 5PM', km: '៧:០០ ព្រឹក – ៥:០០ ល្ងាច' },
      image: wellnessDayTripperImg,
      imageAlt: {
        en: 'Guests walking along the shaded botanical garden pathway at Koh Slaket Wellness',
        km: 'ភ្ញៀវដើរលំហែតាមផ្លូវសួនរុក្ខជាតិបៃតងនៅសុខុមាលភាព កោះស្លាកែត',
      },
      highlights: [
        {
          en: 'Welcome orientation & Koh Slaket history',
          km: 'ការស្វាគមន៍ ការណែនាំកម្មវិធី និងប្រវត្តិកោះស្លាកែត',
        },
        {
          en: 'Botanical garden walk, Rong Phka Sla (Open-Air Mindfulness Pavilion) meditation and foot massage',
          km: 'ការដើរកម្សាន្តក្នុងសួនរុក្ខជាតិ សមាធិនៅរោងផ្កាស្លា (សមាធិ ធម្មជាតិ និងថតរូបមុនរៀបការ) និងម៉ាស្សាបាតជើង',
        },
        {
          en: 'Mindfulness session, kayaking, cycling or billiards',
          km: 'វគ្គអនុវត្តសតិ ជិះទូកកាយ៉ាក់ ជិះកង់ ឬលេងប៊ីយ៉ា',
        },
        {
          en: 'Traditional boat cruise on the lake with herbal tea and snacks',
          km: 'ជិះទូកប្រពៃណីលើផ្ទៃបឹង អមដោយតែឱសថធម្មជាតិ និងអាហារសម្រន់',
        },
        {
          en: 'Wellness lunch & two refreshments',
          km: 'អាហារថ្ងៃត្រង់សុខភាព និងភេសជ្ជៈបំប៉នសុខភាព ២ ដង',
        },
      ],
    },
    {
      id: 'overnight-reset',
      number: '02',
      title: { en: 'Love & Harmony', km: 'ស្នេហា សុខដុមរមនា' },
      tag: null,
      duration: { en: '2 days / 1 night · For two guests', km: '២ ថ្ងៃ / ១ យប់ · សម្រាប់ភ្ញៀវ ២ នាក់' },
      image: wellnessOvernightImg,
      imageAlt: {
        en: 'Tranquil lakeside private villa suite overlooking the lotus water garden',
        km: 'វីឡាឯកជនមាត់ទឹកមើលឃើញទេសភាពស្រះឈូក និងធម្មជាតិ',
      },
      highlights: [
        {
          en: 'Private villa or Khmer bungalow; welcome & orientation',
          km: 'ស្នាក់នៅវីឡាឯកជន ឬផ្ទះឈើខ្មែរ រួមជាមួយការស្វាគមន៍ និងណែនាំកម្មវិធី',
        },
        {
          en: 'Botanical garden walk, Rong Phka Sla (Open-Air Mindfulness Pavilion) meditation and foot massage',
          km: 'ការដើរកម្សាន្តក្នុងសួនរុក្ខជាតិ សមាធិនៅរោងផ្កាស្លា (សមាធិ ធម្មជាតិ និងថតរូបមុនរៀបការ) និងម៉ាស្សាបាតជើង',
        },
        {
          en: 'Mindfulness session, kayaking, cycling or billiards',
          km: 'វគ្គអនុវត្តសតិ ជិះទូកកាយ៉ាក់ ជិះកង់ ឬលេងប៊ីយ៉ា',
        },
        {
          en: 'Traditional boat cruise on the lake & Traditional Khmer Dance Class',
          km: 'ជិះទូកប្រពៃណីលើផ្ទៃបឹង និងថ្នាក់រៀនរបាំប្រពៃណីខ្មែរ',
        },
        {
          en: 'Healthy Lifestyle consultation',
          km: 'វគ្គប្រឹក្សាអំពីរបៀបរស់នៅប្រកបដោយសុខភាពល្អ',
        },
        {
          en: 'Wellness dinner, Slow Morning Breakfast & refreshments',
          km: 'អាហារពេលល្ងាចសុខភាព អាហារពេលព្រឹកបែបស្ងប់ស្ងាត់ និងភេសជ្ជៈសុខភាព',
        },
      ],
    },
    {
      id: 'relax-reconnect',
      number: '03',
      title: { en: 'Timeless Love', km: 'ក្តីស្នេហ៍អមតៈ' },
      tag: { en: 'Couple Retreat (Wed–Thu–Fri)', km: 'កម្មវិធីសម្រាប់គូស្វាមីភរិយា (ពុធ–ព្រហស្បតិ៍–សុក្រ)' },
      duration: { en: '3 days / 2 nights · For two guests', km: '៣ ថ្ងៃ / ២ យប់ · សម្រាប់ភ្ញៀវ ២ នាក់' },
      image: wellnessRelaxImg,
      imageAlt: {
        en: 'Couple enjoying outdoor quad bike riding across the Koh Slaket sanctuary grounds',
        km: 'គូស្វាមីភរិយារីករាយនឹងការជិះម៉ូតូកង់ ៤ ក្នុងធម្មជាតិកោះស្លាកែត',
      },
      highlights: [
        {
          en: 'Private villa or Khmer bungalow; welcome & orientation',
          km: 'ស្នាក់នៅវីឡាឯកជន ឬផ្ទះឈើខ្មែរ រួមជាមួយការស្វាគមន៍ និងណែនាំកម្មវិធី',
        },
        {
          en: 'Botanical garden walk, Rong Phka Sla (Open-Air Mindfulness Pavilion) meditation and foot massage',
          km: 'ការដើរកម្សាន្តក្នុងសួនរុក្ខជាតិ សមាធិនៅរោងផ្កាស្លា (សមាធិ ធម្មជាតិ និងថតរូបមុនរៀបការ) និងម៉ាស្សាបាតជើង',
        },
        {
          en: 'Mindfulness session, kayaking, cycling or billiards & Traditional Khmer Dance Class',
          km: 'វគ្គអនុវត្តសតិ ជិះទូកកាយ៉ាក់ ជិះកង់ ឬប៊ីយ៉ា និងថ្នាក់រៀនរបាំប្រពៃណីខ្មែរ',
        },
        {
          en: 'Healthy Lifestyle Consultation (2 sessions) & Brand Management Consultation by Brand expert',
          km: 'វគ្គប្រឹក្សារបៀបរស់នៅសុខភាពល្អ (២ វគ្គ) និងការប្រឹក្សាគ្រប់គ្រងម៉ាកដោយអ្នកជំនាញ',
        },
        {
          en: 'Quad bike riding, outdoor activities & sunset traditional boat cruise on the lake',
          km: 'ជិះម៉ូតូកង់ ៤ សកម្មភាពក្រៅផ្ទះ និងជិះទូកប្រពៃណីទស្សនាថ្ងៃលិចលើផ្ទៃបឹង',
        },
        {
          en: 'Wellness meals, Slow Morning Breakfast & refreshments',
          km: 'អាហារសុខភាពគ្រប់ពេល អាហារពេលព្រឹកបែបស្ងប់ស្ងាត់ និងភេសជ្ជៈបំប៉នសុខភាព',
        },
      ],
    },
  ],
  highlightsGallery: [
    {
      id: 'wellness-meal',
      src: wellnessMealImg,
      caption: {
        en: 'Nourishing Wellness Cuisine & Fresh Garden Greens',
        km: 'ម្ហូបសុខភាពចម្អិនថ្មីៗ និងបន្លែធម្មជាតិស្រស់',
      },
    },
    {
      id: 'wellness-dessert',
      src: wellnessDessertImg,
      caption: {
        en: 'Traditional Khmer Lotus & Herbal Sweet Refreshment',
        km: 'បង្អែមប្រពៃណីខ្មែរ និងឱសថធម្មជាតិ',
      },
    },
    {
      id: 'wellness-boat',
      src: wellnessBoatImg,
      caption: {
        en: 'Traditional Boat Cruise Across Koh Slaket Lake',
        km: 'ជិះទូកប្រពៃណីទស្សនាទេសភាពលើផ្ទៃបឹងកោះស្លាកែត',
      },
    },
  ],
  complimentaryFacilities: [
    { en: 'Wi-Fi', km: 'Wi-Fi ឥតគិតថ្លៃ' },
    { en: 'Gym', km: 'បន្ទប់ហាត់ប្រាណ (Gym)' },
    { en: 'Swimming pool', km: 'អាងហែលទឹក' },
    { en: 'Bicycles', km: 'កង់សម្រាប់ជិះលំហែ' },
    { en: 'Drinking water', km: 'ទឹកពិសាស្អាត' },
    { en: 'Guided sunrise countryside cycling', km: 'ជិះកង់ទស្សនាថ្ងៃរះតាមជនបទមានអ្នកនាំផ្លូវ' },
    { en: 'Traditional Khmer costume', km: 'ឈុតសម្លៀកបំពាក់ប្រពៃណីខ្មែរ' },
    { en: 'Playhouse billiards', km: 'តុប៊ីយ៉ាកម្សាន្ត (Playhouse Billiards)' },
  ],
  note: {
    en: 'Activities are subject to weather, lake conditions and the stay schedule.',
    km: 'សកម្មភាពនានាអាចប្រែប្រួលទៅតាមអាកាសធាតុ ស្ថានភាពទឹកបឹង និងកាលវិភាគស្នាក់នៅ។',
  },
}
