import { diningOutlets } from './diningAndVenues'

const fbAssetModules = import.meta.glob('../../assets/images/Food & Beverage/**/*.webp', {
  eager: true,
  import: 'default',
})

const bokleakMenuModules = import.meta.glob('../../assets/images/Tilean Bokleak-Menu/*.webp', {
  eager: true,
  import: 'default',
})

const kampingPouyMenuModules = import.meta.glob('../../assets/images/kamping-pouy-menu/*.webp', {
  eager: true,
  import: 'default',
})

function naturalCompare(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
}

function getAssetsInFolder(folderPrefix, filterFn = null) {
  const folderMarker = `/Food & Beverage/${folderPrefix}`
  return Object.entries(fbAssetModules)
    .filter(([path]) => path.includes(folderMarker))
    .filter(([path]) => (filterFn ? filterFn(path) : true))
    .sort(([a], [b]) => naturalCompare(a, b))
    .map(([path, src], idx) => {
      const filename = path.split('/').pop()?.replace(/\.webp$/i, '') || `${idx + 1}`
      return {
        id: `${folderPrefix}-${filename}-${idx}`,
        filename,
        src,
      }
    })
}

function findOutletMeta(slug) {
  return diningOutlets.find((o) => o.slug === slug) || null
}

function buildCategory({
  slug,
  order,
  folderName,
  name,
  subtitle,
  items,
  subgroups = [],
}) {
  const outlet = findOutletMeta(slug)
  return {
    slug,
    order,
    folderName,
    name: name || outlet?.name || { en: slug, km: slug },
    subtitle: subtitle || outlet?.concept || { en: '', km: '' },
    cuisine: outlet?.cuisine || { en: '', km: '' },
    hours: outlet?.hours || { en: '', km: '' },
    outletPath: `/dining/${slug}`,
    bookingQuery: { outlet: slug },
    items,
    subgroups,
  }
}

/* 1. The Shore Café — Dish Posters (the Shore/) + Café Space (the Shore/5-Cafe/) */
const shorePosters = getAssetsInFolder(
  '1.The Shore Cafe (done)/the Shore/',
  (p) => !p.includes('/5-Cafe/'),
).map((item, idx) => ({
  ...item,
  group: 'posters',
  frame: 'poster',
  label: {
    en: `The Shore Café — Dish Highlight #${idx + 1}`,
    km: `The Shore Café — មុខម្ហូប និងភេសជ្ជៈ #${idx + 1}`,
  },
}))

const shoreSpace = getAssetsInFolder('1.The Shore Cafe (done)/the Shore/5-Cafe/').map(
  (item, idx) => ({
    ...item,
    group: 'space',
    frame: 'photo',
    label: {
      en: `The Shore Café — Ambience & Space #${idx + 1}`,
      km: `The Shore Café — បរិយាកាសហាង #${idx + 1}`,
    },
  }),
)

/* 2. Lotus Pond Restaurant */
const lotusPondPhotos = getAssetsInFolder('2. LotusPond (done)/LotusPond Restaurant/').map(
  (item, idx) => ({
    ...item,
    group: 'all',
    frame: 'photo',
    label: {
      en: `Lotus Pond Restaurant — View #${idx + 1}`,
      km: `ភោជនីយដ្ឋាន Lotus Pond — រូបភាព #${idx + 1}`,
    },
  }),
)

/* 3. LERTEK — Dish Posters + Menu Brochures & Seasonal Specials */
const lertekPosters = getAssetsInFolder(
  '3. LERTEK  (done)/LERTEK/',
  (p) => /\/Poster-\d+\.webp$/i.test(p),
).map((item, idx) => ({
  ...item,
  group: 'posters',
  frame: 'poster',
  label: {
    en: `LERTEK — Signature Dish #${idx + 1}`,
    km: `LERTEK — មុខម្ហូបពិសេស #${idx + 1}`,
  },
}))

const lertekMenusAndSpecials = getAssetsInFolder(
  '3. LERTEK  (done)/LERTEK/',
  (p) => !/\/Poster-\d+\.webp$/i.test(p),
).map((item, idx) => {
  const isSpread = /page/i.test(item.filename)
  const isFront = /front/i.test(item.filename)
  return {
    ...item,
    group: 'menu',
    frame: isSpread ? 'contain-wide' : 'contain-tall',
    label: isSpread
      ? isFront
        ? {
            en: 'LERTEK — Official Menu (Cover & Contact)',
            km: 'LERTEK — បញ្ជីមុខម្ហូបផ្លូវការ (ក្របមុខ និងក្រោយ)',
          }
        : {
            en: 'LERTEK — Official Menu (Inside Pages)',
            km: 'LERTEK — បញ្ជីមុខម្ហូបផ្លូវការ (ទំព័រខាងក្នុង)',
          }
      : {
          en: `LERTEK — Seasonal Special #${idx + 1}`,
          km: `LERTEK — ភេសជ្ជៈពិសេសតាមរដូវ #${idx + 1}`,
        },
  }
})

/* 4. Bok Leak Food Court (Tilean Bokleak) */
const bokleakPosters = Object.entries(bokleakMenuModules)
  .sort(([a], [b]) => naturalCompare(a, b))
  .map(([path, src], idx) => {
    const filename = path.split('/').pop()?.replace(/\.webp$/i, '') || `${idx + 1}`
    return {
      id: `bokleak-${filename}-${idx}`,
      filename,
      src,
      group: 'all',
      frame: 'poster',
      label: {
        en: `Bok Leak Food Court — Signature Dish #${idx + 1}`,
        km: `ទីលានបុកល័ក្ខ — មុខម្ហូបពិសេស #${idx + 1}`,
      },
    }
  })

/* 5. Kamping Pouy Ler */
const kampingPouyLerPhotos = getAssetsInFolder('5. Kompingpouy Ler (done)/Kamping Pouy/').map(
  (item, idx) => ({
    ...item,
    group: 'space',
    frame: 'photo',
    label: {
      en: `Kamping Pouy Ler — Lakeside Pavilion #${idx + 1}`,
      km: `កំពីងពួយលើ — បរិយាកាស និងទេសភាព #${idx + 1}`,
    },
  }),
)

const kampingPouySharedMenu = Object.entries(kampingPouyMenuModules)
  .sort(([a], [b]) => naturalCompare(a, b))
  .map(([path, src], idx) => {
    const filename = path.split('/').pop()?.replace(/\.webp$/i, '') || `${idx + 1}`
    return {
      id: `kamping-pouy-menu-${filename}-${idx}`,
      filename,
      src,
      group: 'menu',
      frame: 'poster',
      label: {
        en: `Kamping Pouy — Traditional Khmer Dish #${idx + 1}`,
        km: `កំពីងពួយ — មុខម្ហូបប្រពៃណីខ្មែរ #${idx + 1}`,
      },
    }
  })

/* 6. Kamping Pouy Krom */
const kampingPouyKromPhotos = getAssetsInFolder('6. Kompingpouy Krom (done)/Kamping Pouy/').map(
  (item, idx) => ({
    ...item,
    group: 'space',
    frame: 'photo',
    label: {
      en: `Kamping Pouy Krom — Water-Edge Dining #${idx + 1}`,
      km: `កំពីងពួយក្រោម — បរិយាកាសមាត់ទឹក #${idx + 1}`,
    },
  }),
)

export const foodBeverageCategories = [
  buildCategory({
    slug: 'the-shore-cafe',
    order: '01',
    folderName: '1. The Shore Cafe',
    items: [...shoreSpace, ...shorePosters],
    subgroups: [
      { id: 'space', label: { en: 'Café Space & Ambience', km: 'បរិយាកាសហាង' }, count: shoreSpace.length },
      { id: 'posters', label: { en: 'Food & Drinks Menu', km: 'មុខម្ហូប និងភេសជ្ជៈ' }, count: shorePosters.length },
    ],
  }),
  buildCategory({
    slug: 'lotus-pond',
    order: '02',
    folderName: '2. LotusPond',
    items: lotusPondPhotos,
  }),
  buildCategory({
    slug: 'lertek',
    order: '03',
    folderName: '3. LERTEK',
    items: [...lertekPosters, ...lertekMenusAndSpecials],
    subgroups: [
      { id: 'posters', label: { en: 'Signature Dishes', km: 'មុខម្ហូបពិសេស' }, count: lertekPosters.length },
      { id: 'menu', label: { en: 'Menu & Specials', km: 'ម៉ឺនុយ និងភេសជ្ជៈពិសេស' }, count: lertekMenusAndSpecials.length },
    ],
  }),
  buildCategory({
    slug: 'bok-leak',
    order: '04',
    folderName: '4. Bokleak',
    items: bokleakPosters,
  }),
  buildCategory({
    slug: 'kamping-pouy-ler',
    order: '05',
    folderName: '5. Kompingpouy Ler',
    items: [...kampingPouyLerPhotos, ...kampingPouySharedMenu],
    subgroups: [
      { id: 'space', label: { en: 'Lakeside Ambience', km: 'បរិយាកាសកំពីងពួយលើ' }, count: kampingPouyLerPhotos.length },
      { id: 'menu', label: { en: 'Food Menu', km: 'ម៉ឺនុយមុខម្ហូប' }, count: kampingPouySharedMenu.length },
    ],
  }),
  buildCategory({
    slug: 'kamping-pouy-krom',
    order: '06',
    folderName: '6. Kompingpouy Krom',
    items: [...kampingPouyKromPhotos, ...kampingPouySharedMenu],
    subgroups: [
      { id: 'space', label: { en: 'Water-Edge Ambience', km: 'បរិយាកាសមាត់ទឹក' }, count: kampingPouyKromPhotos.length },
      { id: 'menu', label: { en: 'Food Menu', km: 'ម៉ឺនុយមុខម្ហូប' }, count: kampingPouySharedMenu.length },
    ],
  }),
]
