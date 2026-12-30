<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { foodBeverageCategories } from '@/data/cms/lifestyleResortFoodBeverage'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const lertekAmbienceModules = import.meta.glob('../assets/images/lertek-ambience/*.webp', {
  eager: true,
  import: 'default',
})

const lertekAmbiencePhotos = Object.entries(lertekAmbienceModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
  .map(([path, src], idx) => {
    const captions = [
      {
        en: 'LERTEK Overwater Restaurant — Wooden Bridge & Lakeside Exterior',
        km: 'ភោជនីយដ្ឋានលើទឹក (LERTEK) — ស្ពានឈើ និងទេសភាពខាងក្រៅលើផ្ទៃទឹក',
      },
      {
        en: 'LERTEK — Bright Air-Conditioned Dining Hall with Panoramic Windows',
        km: 'ភោជនីយដ្ឋានលើទឹក (LERTEK) — បន្ទប់ទទួលទានអាហារម៉ាស៊ីនត្រជាក់ដ៏ស្រឡះ',
      },
      {
        en: 'LERTEK — Warm Family & Group Dining Surrounded by Greenery',
        km: 'ភោជនីយដ្ឋានលើទឹក (LERTEK) — បរិយាកាសជួបជុំគ្រួសារ និងមិត្តភក្តិជិតស្និទ្ធធម្មជាតិ',
      },
    ]
    return {
      id: `lertek-ambience-${idx + 1}-${path.split('/').pop()}`,
      src,
      group: 'space',
      label: captions[idx] || {
        en: `LERTEK Restaurant — Ambience #${idx + 1}`,
        km: `ភោជនីយដ្ឋានលើទឹក (LERTEK) — បរិយាកាស #${idx + 1}`,
      },
    }
  })

const bokLeakAmbienceModules = import.meta.glob('../assets/images/bok-leak-ambience/*.webp', {
  eager: true,
  import: 'default',
})

const bokLeakAmbiencePhotos = Object.entries(bokLeakAmbienceModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
  .map(([path, src], idx) => {
    const captions = [
      {
        en: 'Bok Leak — Traditional Wooden Live-Cooking Kiosk Under Banyan Shade',
        km: 'បុកល័ក្ត — តូបឈើចម្អិនម្ហូបភ្លាមៗក្រោមម្លប់ដើមឈើធម្មជាតិ',
      },
      {
        en: 'Bok Leak — Sun-Dappled Garden Umbrellas & Courtyard Tables',
        km: 'បុកល័ក្ត — ទីធ្លាអង្គុយក្រោមឆ័ត្រ និងម្លប់សួនច្បារដ៏ត្រជាក់ចិត្ត',
      },
      {
        en: 'Bok Leak — Joyful Family & Friends Gathering Around Khmer Specialties',
        km: 'បុកល័ក្ត — ការជួបជុំគ្រួសារ និងមិត្តភក្តិពិសាម្ហូបប្រពៃណីខ្មែរ',
      },
      {
        en: 'Bok Leak — Shaded Timber Deck Beside Heritage Laterite Wall',
        km: 'បុកល័ក្ត — រានហាលឈើក្រោមម្លប់ឈើក្បែរជញ្ជាំងថ្មបាយក្រៀម',
      },
    ]
    return {
      id: `bok-leak-ambience-${idx + 1}-${path.split('/').pop()}`,
      src,
      group: 'space',
      label: captions[idx] || {
        en: `Bok Leak — Ambience #${idx + 1}`,
        km: `បុកល័ក្ត — បរិយាកាស #${idx + 1}`,
      },
    }
  })

const props = defineProps({
  outlet: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['switch-menu'])

const { isKhmer, t, lp } = useSiteLocale()

const INITIAL_GALLERY_COUNT = 9
const showAllPhotos = ref(false)
const viewerOpen = ref(false)
const viewerIndex = ref(0)

watch(
  () => props.outlet?.slug,
  () => {
    showAllPhotos.value = false
    viewerOpen.value = false
    viewerIndex.value = 0
  },
)

const AMBIENCE_PROFILES = {
  'the-shore-cafe': {
    eyebrow: { en: 'Café Ambience · Waterfront Terrace', km: 'បរិយាកាសហាងកាហ្វេ · មាត់ទឹក' },
    headline: {
      en: 'Warm Timber Interior & Serene Waterfront Terrace',
      km: 'បរិយាកាសកក់ក្តៅក្នុងហាង និងរានហាលមាត់ទឹកដ៏ស្ងប់ស្ងាត់',
    },
    story: {
      en: 'Bathed in soft morning sunlight and lakeside breezes, The Shore Café pairs airy air-conditioned timber seating with shaded outdoor garden corners — a welcoming waterfront stop for freshly brewed coffee, pastries and unhurried conversation.',
      km: 'ក្រោមពន្លឺព្រះអាទិត្យពេលព្រឹកដ៏ស្រទន់ និងខ្យល់ត្រជាក់ពីមាត់ទឹក The Shore Café រួមបញ្ចូលទីធ្លាខាងក្នុងមានម៉ាស៊ីនត្រជាក់ដ៏កក់ក្តៅ ជាមួយកន្លែងអង្គុយសួនច្បារខាងក្រៅ ស័ក្តិសមសម្រាប់ពិសាកាហ្វេ នំដុត និងការជួបជុំជជែកកម្សាន្ត។',
    },
    seating: {
      en: 'Air-Conditioned Lounge & Outdoor Waterfront Terrace',
      km: 'បន្ទប់ម៉ាស៊ីនត្រជាក់ និងរានហាលមាត់ទឹកខាងក្រៅ',
    },
    pillars: [
      {
        title: { en: 'Design & Setting', km: 'ការរចនា និងទីតាំង' },
        text: {
          en: 'Warm natural wood, lush indoor greenery and floor-to-ceiling windows framing calm resort waters.',
          km: 'ការរចនាឈើធម្មជាតិដ៏កក់ក្តៅ រុក្ខជាតិបៃតងស្រស់ និងកញ្ចក់ធំទូលាយមើលឃើញទេសភាពមាត់ទឹក។',
        },
      },
      {
        title: { en: 'Best Time to Visit', km: 'ពេលវេលាស័ក្តិសម' },
        text: {
          en: 'Early mornings for crisp lakeside coffee and quiet afternoons with iced botanical drinks and pastries.',
          km: 'ពេលព្រឹកព្រលឹមសម្រាប់កាហ្វេក្តៅៗ និងពេលរសៀលដ៏ស្ងប់ស្ងាត់ជាមួយភេសជ្ជៈត្រជាក់ និងនំដុត។',
        },
      },
      {
        title: { en: 'Ideal For', km: 'ស័ក្តិសមសម្រាប់' },
        text: {
          en: 'Morning meetups, casual family stops, remote work breaks and relaxed fast-casual dining.',
          km: 'ការជួបជុំពេលព្រឹក គ្រួសារ ការសម្រាកលំហែ និងអាហាររហ័សមាត់ទឹក។',
        },
      },
    ],
  },
  'lotus-pond': {
    eyebrow: { en: 'Restaurant Ambience · Wellness Dining', km: 'បរិយាកាសភោជនីយដ្ឋាន · អាហារសុខុមាលភាព' },
    headline: {
      en: 'Open Teak Pavilion Surrounded by Blooming Lotus Waters',
      km: 'សាលាឈើប្រណីតហ៊ុមព័ទ្ធដោយស្រះឈូក និងធម្មជាតិដ៏ស្រស់បំព្រង',
    },
    story: {
      en: 'Set beside tranquil lotus ponds and lush botanical gardens, Lotus Pond Wellness Restaurant combines refined Khmer timber architecture with soft evening lantern lighting — creating a calm sanctuary for nourishing meals and gracious hosting.',
      km: 'ស្ថិតនៅជាប់មាត់ស្រះឈូកដ៏ស្ងប់ស្ងាត់ និងសួនធម្មជាតិបៃតង ភោជនីយដ្ឋានស្រះឈូករួមបញ្ចូលស្ថាបត្យកម្មឈើខ្មែរប្រណីត ជាមួយពន្លឺភ្លើងពេលល្ងាចដ៏កក់ក្តៅ សម្រាប់ការពិសាអាហារសុខុមាលភាព និងការទទួលភ្ញៀវពិសេស។',
    },
    seating: {
      en: 'Open-Air Lakeside Pavilion & Private Group Tables',
      km: 'សាលាឈើមាត់ស្រះឈូក និងតុពិសេសសម្រាប់ក្រុមគ្រួសារ',
    },
    pillars: [
      {
        title: { en: 'Architecture & View', km: 'ស្ថាបត្យកម្ម និងទេសភាព' },
        text: {
          en: 'Traditional elevated Khmer pavilion with panoramic views over blooming lotus gardens and calm waterways.',
          km: 'សាលាឈើប្រពៃណីខ្មែរដែលបើកចំហទទួលខ្យល់ធម្មជាតិ និងមើលឃើញទេសភាពស្រះឈូកដ៏ស្រស់ស្អាត។',
        },
      },
      {
        title: { en: 'Day-to-Evening Glow', km: 'បរិយាកាសថ្ងៃ និងពេលល្ងាច' },
        text: {
          en: 'Bright garden breezes at lunch transitioning into warm lantern-lit reflections across the pond at dinner.',
          km: 'ខ្យល់អាកាសបរិសុទ្ធនាពេលថ្ងៃត្រង់ និងពន្លឺចង្កៀងឆ្លុះលើផ្ទៃស្រះឈូកដ៏រ៉ូមែនទិកនាពេលល្ងាច។',
        },
      },
      {
        title: { en: 'Ideal For', km: 'ស័ក្តិសមសម្រាប់' },
        text: {
          en: 'Wellness retreats, family celebrations, executive luncheons and dignified evening dining.',
          km: 'ភ្ញៀវសុខុមាលភាព ការជួបជុំគ្រួសារ អាហារផ្លូវការសម្រាប់ថ្នាក់ដឹកនាំ និងអាហារពេលល្ងាច។',
        },
      },
    ],
  },
  lertek: {
    eyebrow: { en: 'Overwater Ambience · À la Carte Dining', km: 'បរិយាកាសលើផ្ទៃទឹក · ជ្រើសម្ហូបតាមមុខ' },
    headline: {
      en: 'Overwater Timber Bridge & Bright Lakeside Dining Hall',
      km: 'ស្ពានឈើលើផ្ទៃទឹក និងសាលទទួលទានអាហារម៉ាស៊ីនត្រជាក់ដ៏ស្រឡះ',
    },
    story: {
      en: 'Reached across a charming arched wooden bridge over calm waters and surrounded by lush tropical trees, LERTEK pairs an overwater terrace with a bright, air-conditioned dining hall framed by panoramic garden windows — crafted for comfortable à la carte dining all day.',
      km: 'ឆ្លងកាត់ស្ពានឈើដ៏ស្រស់ស្អាតលើផ្ទៃទឹក និងហ៊ុមព័ទ្ធដោយដើមឈើបៃតងខ្ចី ភោជនីយដ្ឋានលើទឹក (LERTEK) រួមបញ្ចូលរានហាលមាត់ទឹក ជាមួយបន្ទប់ទទួលទានអាហារម៉ាស៊ីនត្រជាក់ដ៏ស្រឡះ មើលឃើញទេសភាពធម្មជាតិជុំវិញ សម្រាប់ការជ្រើសម្ហូបតាមមុខដ៏ផាសុកភាព។',
    },
    seating: {
      en: 'Air-Conditioned Overwater Dining Hall & Outdoor Waterside Deck',
      km: 'បន្ទប់ទទួលទានអាហារម៉ាស៊ីនត្រជាក់ និងរានហាលឈើលើផ្ទៃទឹក',
    },
    pillars: [
      {
        title: { en: 'Overwater Bridge & Setting', km: 'ស្ពានឈើ និងទីតាំងលើផ្ទៃទឹក' },
        text: {
          en: 'Cross the wooden footbridge over calm waters into a red-roofed Khmer timber pavilion tucked among tall green trees.',
          km: 'ឆ្លងកាត់ស្ពានឈើលើផ្ទៃទឹកចូលទៅកាន់ភោជនីយដ្ឋានដំបូលក្រហមដ៏លេចធ្លោ ក្រោមម្លប់ដើមឈើបៃតងជុំវិញ។',
        },
      },
      {
        title: { en: 'Cool Indoor Comfort', km: 'ផាសុកភាពម៉ាស៊ីនត្រជាក់' },
        text: {
          en: 'Spacious air-conditioned seating with natural timber tables, cushioned booths and wide windows overlooking nature.',
          km: 'ទីធ្លាខាងក្នុងធំទូលាយមានម៉ាស៊ីនត្រជាក់ តុឈើផាសុកភាព និងកញ្ចក់ធំៗមើលឃើញធម្មជាតិស្រស់បំព្រង។',
        },
      },
      {
        title: { en: 'Ideal For', km: 'ស័ក្តិសមសម្រាប់' },
        text: {
          en: 'À la carte family lunches, relaxed meals with friends, weekend visits and comfortable all-weather dining.',
          km: 'ការជ្រើសម្ហូបតាមមុខជាលក្ខណៈគ្រួសារ ការជួបជុំមិត្តភក្តិ និងការទទួលទានអាហារប្រកបដោយផាសុកភាពគ្រប់រដូវកាល។',
        },
      },
    ],
  },
  'bok-leak': {
    eyebrow: { en: 'Food Court Ambience · Live-Cooking', km: 'បរិយាកាសទីលានបុកល័ក្ត · ចម្អិនភ្លាមៗ' },
    headline: {
      en: 'Lively Open-Air Garden Court & Fresh Live-Cooking Stations',
      km: 'ទីធ្លាសួនធម្មជាតិដ៏រស់រវើក និងការចម្អិនម្ហូបខ្មែរភ្លាមៗ',
    },
    story: {
      en: 'Framed by tropical palms and shaded timber pavilions, Bok Leak brings together the aroma of charcoal grills, fresh garden herbs and traditional clay-mortar pounding right before your eyes — warm, casual and authentically Cambodian.',
      km: 'ហ៊ុមព័ទ្ធដោយសួនដើមឈើបៃតង និងសាលាឈើមានម្លប់ត្រជាក់ បុកល័ក្តនាំមកនូវក្លិនឈ្ងុយនៃសាច់អាំង ជីរធម្មជាតិ និងការបុកល្ហុង-ចម្អិនម្ហូបថ្មីៗភ្លាមៗនៅចំពោះមុខភ្ញៀវ ប្រកបដោយភាពស្និទ្ធស្នាលបែបខ្មែរពិតៗ។',
    },
    seating: {
      en: 'Shaded Open-Air Garden Food Court & Live-Cooking Counter',
      km: 'សាលាបើកចំហក្នុងសួនច្បារ និងតូបចម្អិនភ្លាមៗ',
    },
    pillars: [
      {
        title: { en: 'Live Culinary Energy', km: 'បរិយាកាសចម្អិនភ្លាមៗ' },
        text: {
          en: 'Watch traditional Khmer pounded salads, Num Banh Chok, local snacks and grilled skewers crafted fresh to order.',
          km: 'ទស្សនាការបុកល្ហុង នំបញ្ចុក នំប្រពៃណី និងសាច់អាំងដែលចម្អិនថ្មីៗតាមការកម្ម៉ង់ភ្លាមៗ។',
        },
      },
      {
        title: { en: 'Tropical Garden Shade', km: 'ម្លប់សួនធម្មជាតិត្រជាក់' },
        text: {
          en: 'Breezy open-air timber seating surrounded by lush greenery beside the Cooking Demo Kitchen.',
          km: 'កន្លែងអង្គុយឈើបើកចំហក្រោមម្លប់រុក្ខជាតិបៃតង ស្ថិតនៅក្បែរផ្ទះបាយបង្ហាញការចម្អិន។',
        },
      },
      {
        title: { en: 'Ideal For', km: 'ស័ក្តិសមសម្រាប់' },
        text: {
          en: 'Casual family lunches, friends sharing local snacks, Khmer ice cream breaks and afternoon cravings.',
          km: 'អាហារថ្ងៃត្រង់គ្រួសារ ការញ៉ាំម្ជូរ-នំប្រពៃណីជុំមិត្តភក្តិ និងការ៉េមខ្មែរពេលរសៀល។',
        },
      },
    ],
  },
  'kamping-pouy-ler': {
    eyebrow: { en: 'Lakeside Ambience · Family-Style Table Dining', km: 'បរិយាកាសកំពីងពួយលើ · អាហារជុំតុ' },
    headline: {
      en: 'Elevated Shaded Timber Pavilion for Family Table Gatherings',
      km: 'សាលាឈើផ្នែកខាងលើក្រោមម្លប់ឈើ សម្រាប់ការពិសាអាហារជុំតុគ្រួសារ',
    },
    story: {
      en: 'Perched along the upper lakeside terrace beneath mature shade trees, Kamping Pouy LER welcomes multi-generational families and groups to generous round tables with open breezes and sweeping views of the resort grounds.',
      km: 'ស្ថិតនៅលើទីធ្លាផ្នែកខាងលើក្រោមម្លប់ដើមឈើធំៗ កំពីងពួយលើស្វាគមន៍ក្រុមគ្រួសារ និងមិត្តភក្តិមកពិសាអាហារជុំតុដ៏ធំទូលាយ អមដោយខ្យល់ធម្មជាតិ និងទេសភាពបឹងដ៏ស្រស់ត្រកាល។',
    },
    seating: {
      en: 'Upper Open-Air Timber Pavilion · Large Family Tables',
      km: 'សាលាឈើផ្នែកខាងលើ · តុអាហារធំទូលាយសម្រាប់គ្រួសារ',
    },
    pillars: [
      {
        title: { en: 'Spacious Family Tables', km: 'តុអាហារធំទូលាយ' },
        text: {
          en: 'Generous wooden table seating designed for shared Cambodian platters, soups and multi-generational reunions.',
          km: 'តុឈើធំទូលាយរៀបចំឡើងសម្រាប់ឈុតម្ហូបខ្មែរជុំគ្នា និងការជួបជុំគ្រួសារច្រើនជំនាន់។',
        },
      },
      {
        title: { en: 'Elevated Garden Breeze', km: 'ខ្យល់អាកាសផ្នែកខាងលើ' },
        text: {
          en: 'Shaded upper-terrace positioning with refreshing cross-breezes and treetop vistas all day long.',
          km: 'ទីតាំងខ្ពស់ស្រឡះក្រោមម្លប់ឈើ មានខ្យល់បក់ត្រជាក់ល្ហឹម និងទេសភាពបៃតងពេញមួយថ្ងៃ។',
        },
      },
      {
        title: { en: 'Ideal For', km: 'ស័ក្តិសមសម្រាប់' },
        text: {
          en: 'Weekend family feasts, group lunches, birthday tables and relaxed countryside dining.',
          km: 'អាហារជុំគ្រួសារចុងសប្តាហ៍ ក្រុមការងារ ពិធីខួបកំណើត និងការជួបជុំស្និទ្ធស្នាល។',
        },
      },
    ],
  },
  'kamping-pouy-krom': {
    eyebrow: { en: 'Water-Edge Ambience · Floating-Hut Dining', km: 'បរិយាកាសកំពីងពួយក្រោម · កញ្ចុះលើទឹក' },
    headline: {
      en: 'Private Shaded Floating Huts Right Above Calm Waters',
      km: 'កញ្ចុះឯកជនលើផ្ទៃទឹកដ៏ត្រជាក់ចិត្ត និងស្ងប់ស្ងាត់',
    },
    story: {
      en: 'Resting directly over the water’s edge amidst swaying bamboo and lotus blooms, Kamping Pouy KROM invites guests to kick off their shoes, lounge on shaded floating huts and savour Cambodian family dishes to the gentle ripple of the lake.',
      km: 'ស្ថិតនៅលើផ្ទៃទឹកផ្ទាល់អមដោយម្លប់ឫស្សី និងផ្កាឈូក កំពីងពួយក្រោមផ្តល់ជូនបទពិសោធន៍សម្រាកលំហែ និងពិសាអាហារជុំគ្នាក្នុងកញ្ចុះលើទឹកដ៏ត្រជាក់ចិត្ត ស្និទ្ធស្នាល និងមានភាពឯកជន។',
    },
    seating: {
      en: 'Private Overwater Floating Huts & Lakeside Decks',
      km: 'កញ្ចុះឯកជនលើផ្ទៃទឹក និងរានហាលមាត់ទឹក',
    },
    pillars: [
      {
        title: { en: 'Private Floating Huts', km: 'កញ្ចុះឯកជនលើទឹក' },
        text: {
          en: 'Individual shaded overwater huts offering relaxed seating, privacy and direct lakeside table service.',
          km: 'កញ្ចុះដាច់ដោយឡែកលើផ្ទៃទឹកដែលផ្តល់ភាពឯកជន ផាសុកភាព និងសេវាបម្រើអាហារដល់កន្លែង។',
        },
      },
      {
        title: { en: 'Water-Edge Serenity', km: 'ភាពត្រជាក់ចិត្តមាត់ទឹក' },
        text: {
          en: 'Cool water breezes, fresh young coconuts and peaceful afternoon views right beside the calm lake.',
          km: 'ខ្យល់ត្រជាក់ពីផ្ទៃទឹក ដូងខ្ចីស្រស់ និងទេសភាពមាត់បឹងដ៏ស្ងប់ស្ងាត់ពេញមួយរសៀល។',
        },
      },
      {
        title: { en: 'Ideal For', km: 'ស័ក្តិសមសម្រាប់' },
        text: {
          en: 'Unhurried family afternoons, weekend escapes with friends and authentic Khmer floating-hut dining.',
          km: 'ការសម្រាកលំហែគ្រួសារពេលរសៀល ការជួបជុំមិត្តភក្តិចុងសប្តាហ៍ និងអាហារកញ្ចុះលើទឹក។',
        },
      },
    ],
  },
}

const profile = computed(
  () => AMBIENCE_PROFILES[props.outlet?.slug] || AMBIENCE_PROFILES['the-shore-cafe'],
)

// Pure space/ambience photographs only (excludes menu posters)
const ambiencePhotos = computed(() => {
  const slug = props.outlet?.slug
  if (slug === 'lertek') {
    return lertekAmbiencePhotos
  }
  if (slug === 'bok-leak') {
    return bokLeakAmbiencePhotos
  }
  const cat = foodBeverageCategories.find((c) => c.slug === slug)
  if (!cat) return []
  if (slug === 'the-shore-cafe' || slug === 'kamping-pouy-ler' || slug === 'kamping-pouy-krom') {
    return cat.items.filter((item) => item.group === 'space')
  }
  if (slug === 'lotus-pond') {
    return cat.items
  }
  return []
})

const heroPhoto = computed(() => {
  if (ambiencePhotos.value.length > 0) {
    return ambiencePhotos.value[0].src
  }
  return profile.value.featuredFallback || props.outlet?.image || ''
})

const visiblePhotos = computed(() => {
  if (showAllPhotos.value || ambiencePhotos.value.length <= INITIAL_GALLERY_COUNT) {
    return ambiencePhotos.value
  }
  return ambiencePhotos.value.slice(0, INITIAL_GALLERY_COUNT)
})

const viewerItems = computed(() => {
  if (ambiencePhotos.value.length > 0) {
    return ambiencePhotos.value.map((item) => ({
      id: item.id,
      src: item.src,
      alt: t(item.label),
      caption: t(item.label),
      eyebrow: `${t(props.outlet.name)} · ${isKhmer.value ? 'បរិយាកាស' : 'Ambience'}`,
    }))
  }
  if (heroPhoto.value) {
    return [
      {
        id: `${props.outlet.slug}-ambience-hero`,
        src: heroPhoto.value,
        alt: `${t(props.outlet.name)} — ${t(profile.value.headline)}`,
        caption: t(profile.value.headline),
        eyebrow: t(props.outlet.name),
      },
    ]
  }
  return []
})

function openViewer(idx = 0) {
  if (!viewerItems.value.length) return
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <div class="amb-wrap">
    <!-- 1. EDITORIAL ATMOSPHERE SPOTLIGHT -->
    <section class="amb-hero-card">
      <div class="amb-hero-copy">
        <span class="amb-eyebrow">{{ t(profile.eyebrow) }}</span>
        <h2 class="amb-title">{{ t(profile.headline) }}</h2>
        <p class="amb-story">{{ t(profile.story) }}</p>

        <dl class="amb-meta-grid">
          <div class="amb-meta-item">
            <dt>{{ isKhmer ? 'ម៉ោងបើកបម្រើ' : 'Opening Hours' }}</dt>
            <dd>{{ t(outlet.hours) }}</dd>
          </div>
          <div class="amb-meta-item">
            <dt>{{ isKhmer ? 'ទីតាំង' : 'Location' }}</dt>
            <dd>{{ t(outlet.location) }}</dd>
          </div>
          <div class="amb-meta-item is-wide">
            <dt>{{ isKhmer ? 'រចនាបថកន្លែងអង្គុយ' : 'Seating & Setting' }}</dt>
            <dd>{{ t(profile.seating) }}</dd>
          </div>
        </dl>

        <div class="amb-actions">
          <RouterLink
            :to="{ path: lp('/contact/restaurant'), query: { outlet: outlet.slug } }"
            class="btn btn-burgundy"
          >
            {{ isKhmer ? 'កក់តុអាហារ' : 'Reserve a Table' }} →
          </RouterLink>
          <button
            type="button"
            class="btn btn-outline-burgundy"
            @click="emit('switch-menu')"
          >
            {{ isKhmer ? 'មើលម៉ឺនុយមុខម្ហូប' : 'Browse Menu' }}
          </button>
        </div>
      </div>

      <button
        v-if="heroPhoto"
        type="button"
        class="amb-hero-media"
        :aria-label="`${t(outlet.name)} — ${isKhmer ? 'មើលរូបភាពបរិយាកាស' : 'View ambience photo'}`"
        @click="openViewer(0)"
      >
        <img :src="heroPhoto" :alt="`${t(outlet.name)} — ${t(profile.headline)}`" />
        <span class="amb-hero-badge">
          {{ isKhmer ? 'បរិយាកាស' : 'Ambience' }}
          <template v-if="ambiencePhotos.length"> · {{ ambiencePhotos.length }}</template>
        </span>
        <span class="amb-expand-hint" aria-hidden="true">
          {{ isKhmer ? 'ចុចដើម្បីពង្រីក' : 'Tap to view' }}
        </span>
      </button>
    </section>

    <!-- 2. THREE SENSORY & ATMOSPHERE PILLARS -->
    <section class="amb-pillars" :aria-label="isKhmer ? 'ចំណុចលេចធ្លោនៃបរិយាកាស' : 'Ambience highlights'">
      <article v-for="pillar in profile.pillars" :key="pillar.title.en" class="amb-pillar-card">
        <span class="amb-pillar-accent" aria-hidden="true"></span>
        <h3>{{ t(pillar.title) }}</h3>
        <p>{{ t(pillar.text) }}</p>
      </article>
    </section>

    <!-- 3. CURATED AMBIENCE PHOTO GALLERY (REAL VENUE PHOTOGRAPHY) -->
    <section v-if="ambiencePhotos.length > 0" class="amb-gallery-section">
      <header class="amb-gallery-head">
        <div>
          <span class="amb-eyebrow">
            {{ isKhmer ? 'រូបភាពបរិយាកាសជាក់ស្ដែង' : 'Real Venue Photography' }}
          </span>
          <h3>
            {{
              isKhmer
                ? `វិចិត្រសាលបរិយាកាស · ${t(outlet.name)}`
                : `${t(outlet.name)} — Ambience Gallery`
            }}
          </h3>
        </div>
        <span class="amb-count-pill">
          {{
            isKhmer
              ? `${ambiencePhotos.length} រូបភាព`
              : `${ambiencePhotos.length} Photos`
          }}
        </span>
      </header>

      <div class="amb-bento-grid">
        <button
          v-for="(item, idx) in visiblePhotos"
          :key="item.id"
          type="button"
          class="amb-tile"
          :class="{ 'is-lead': idx === 0 && visiblePhotos.length >= 4 }"
          :aria-label="t(item.label)"
          @click="openViewer(idx)"
        >
          <img
            :src="item.src"
            :alt="t(item.label)"
            :loading="idx < 3 ? 'eager' : 'lazy'"
            decoding="async"
          />
          <span class="amb-tile-veil" aria-hidden="true"></span>
          <span class="amb-tile-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
        </button>
      </div>

      <div v-if="ambiencePhotos.length > INITIAL_GALLERY_COUNT" class="amb-more-wrap">
        <button
          type="button"
          class="btn btn-outline-burgundy"
          @click="showAllPhotos = !showAllPhotos"
        >
          {{
            showAllPhotos
              ? isKhmer
                ? 'បង្ហាញតិចជាងមុន'
                : 'Show Fewer Photos'
              : isKhmer
                ? `មើលរូបភាពបរិយាកាសទាំងអស់ (${ambiencePhotos.length})`
                : `View All ${ambiencePhotos.length} Ambience Photos`
          }}
        </button>
      </div>
    </section>

    <!-- FULLSCREEN VERTICAL VIEWER -->
    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="`${t(outlet.name)} — ${isKhmer ? 'បរិយាកាស' : 'Ambience'}`"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.amb-wrap {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

/* 1. EDITORIAL HERO CARD */
.amb-hero-card {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: clamp(22px, 3.2vw, 40px);
  align-items: stretch;
  padding: clamp(22px, 3vw, 36px);
  border-radius: 22px;
  background: linear-gradient(160deg, #ffffff 0%, #faf5eb 100%);
  border: 1.5px solid #e6d8be;
  box-shadow: 0 18px 46px rgba(72, 29, 41, 0.08);
}

.amb-hero-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.amb-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 8px;
}

html[lang='km'] .amb-eyebrow {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.86rem;
}

.amb-title {
  font-size: clamp(1.42rem, 2.5vw, 2.05rem);
  color: #481d29;
  line-height: 1.24;
  margin: 0 0 12px;
}

html[lang='km'] .amb-title {
  line-height: 1.52;
}

.amb-story {
  margin: 0 0 20px;
  font-size: 0.95rem;
  color: #4a3d42;
  line-height: 1.82;
}

.amb-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 0 0 22px;
  padding: 16px;
  border-radius: 14px;
  background-color: #f7f0e2;
  border: 1px solid #e8d9bc;
}

.amb-meta-item.is-wide {
  grid-column: 1 / -1;
}

.amb-meta-item dt {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 3px;
}

html[lang='km'] .amb-meta-item dt {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.8rem;
}

.amb-meta-item dd {
  margin: 0;
  font-size: 0.88rem;
  font-weight: 600;
  color: #321820;
  line-height: 1.5;
}

.amb-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

/* HERO VISUAL FRAME */
.amb-hero-media {
  position: relative;
  display: block;
  width: 100%;
  min-height: 320px;
  padding: 0;
  border: 1px solid #dfd0b3;
  border-radius: 18px;
  overflow: hidden;
  background-color: #241016;
  cursor: pointer;
  box-shadow: 0 14px 34px rgba(72, 29, 41, 0.12);
}

.amb-hero-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.amb-hero-media:hover img {
  transform: scale(1.04);
}

.amb-hero-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 6px 13px;
  border-radius: 999px;
  background-color: rgba(42, 16, 24, 0.78);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(232, 202, 137, 0.4);
  color: #f4d89a;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.amb-expand-hint {
  position: absolute;
  right: 14px;
  bottom: 14px;
  padding: 6px 12px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.92);
  color: #481d29;
  font-size: 0.75rem;
  font-weight: 700;
  box-shadow: 0 6px 18px rgba(20, 8, 12, 0.25);
}

/* 2. THREE SENSORY PILLARS */
.amb-pillars {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.amb-pillar-card {
  position: relative;
  padding: 22px 22px 24px;
  border-radius: 16px;
  background-color: #ffffff;
  border: 1px solid #e7dbc4;
  box-shadow: 0 10px 26px rgba(72, 29, 41, 0.05);
}

.amb-pillar-accent {
  display: block;
  width: 34px;
  height: 2.5px;
  border-radius: 999px;
  background: linear-gradient(90deg, #a67c35 0%, #d9b66c 100%);
  margin-bottom: 12px;
}

.amb-pillar-card h3 {
  font-size: 1.04rem;
  color: #481d29;
  margin: 0 0 8px;
  line-height: 1.35;
}

.amb-pillar-card p {
  margin: 0;
  font-size: 0.89rem;
  color: #52464c;
  line-height: 1.72;
}

/* 3. EDITORIAL BENTO PHOTO GALLERY */
.amb-gallery-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.amb-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
  flex-wrap: wrap;
  padding-bottom: 14px;
  border-bottom: 1px solid #ece3d2;
}

.amb-gallery-head h3 {
  font-size: clamp(1.26rem, 2.2vw, 1.72rem);
  color: #481d29;
  margin: 0;
  line-height: 1.3;
}

html[lang='km'] .amb-gallery-head h3 {
  line-height: 1.54;
}

.amb-count-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.8rem;
  font-weight: 700;
  color: #8c6623;
}

.amb-bento-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.amb-tile {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 0;
  border: 1px solid #e6dac3;
  border-radius: 16px;
  overflow: hidden;
  background-color: #efe7d8;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.06);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.amb-tile.is-lead {
  grid-column: span 2;
  grid-row: span 2;
  aspect-ratio: auto;
  min-height: 100%;
}

.amb-tile:hover {
  transform: translateY(-3px);
  border-color: #c59b49;
  box-shadow: 0 18px 36px rgba(72, 29, 41, 0.13);
}

.amb-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.amb-tile:hover img {
  transform: scale(1.045);
}

.amb-tile-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(20, 8, 12, 0) 58%, rgba(28, 10, 16, 0.45) 100%);
  opacity: 0;
  transition: opacity 0.25s ease;
}

.amb-tile:hover .amb-tile-veil {
  opacity: 1;
}

.amb-tile-chip {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 5px 11px;
  border-radius: 999px;
  background-color: rgba(42, 16, 24, 0.8);
  color: #f4d89a;
  font-size: 0.72rem;
  font-weight: 700;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.amb-tile:hover .amb-tile-chip {
  opacity: 1;
  transform: translateY(0);
}

.amb-more-wrap {
  display: flex;
  justify-content: center;
  padding-top: 4px;
}

@media (max-width: 960px) {
  .amb-hero-card {
    grid-template-columns: 1fr;
  }

  .amb-hero-media {
    order: -1;
    aspect-ratio: 16 / 10;
    min-height: 240px;
  }

  .amb-pillars {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .amb-bento-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .amb-tile.is-lead {
    grid-column: span 2;
    grid-row: span 1;
    aspect-ratio: 16 / 10;
  }
}

@media (max-width: 600px) {
  .amb-hero-card {
    padding: 18px 16px;
    border-radius: 18px;
  }

  .amb-meta-grid {
    grid-template-columns: 1fr;
    padding: 14px;
  }

  .amb-bento-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .amb-tile.is-lead {
    grid-column: span 1;
    aspect-ratio: 4 / 3;
  }

  .amb-tile-chip {
    opacity: 1;
    transform: none;
  }
}
</style>
