import { createI18n } from 'vue-i18n'

const storedLang =
  typeof window !== 'undefined' ? window.localStorage.getItem('ks_lang') : null
const initialLocale = storedLang === 'km' || storedLang === 'en' ? storedLang : 'en'

export const messages = {
  en: {
    controls: {
      play: 'Play',
      pause: 'Pause',
    },
    nav: {
      hub: 'Koh Slakèt',
      hubTitle: 'Return to Koh Slakèt Main Website',
      backAllSites: 'Back to Koh Slakèt Main Website',
      home: 'Home',
      overview: 'Explore all',
      explorePortals: 'Explore Portals',
      exploreAllPortals: 'Explore All Portals',
    },
    footer: {
      otherSites: 'Other Koh Slakèt Websites',
      returnHub: 'Return to Orbital Hub',
      partOfGroup: 'Part of Koh Slakèt Group',
    },
    microsite: {
      openFullPage: 'Open Full Page',
      backToHome: 'Back to {site} Home',
      seeMore: 'See More',
    },
    carousel: {
      prev: 'Previous slide',
      next: 'Next slide',
      choose: 'Choose a slide',
      slideOf: 'Slide {current} of {total}',
    },
    form: {
      received: 'Request Received',
      thankYouTitle: 'Thank you for contacting {site}',
      thankYouBody:
        'Our dedicated team has received your enquiry and will reply shortly with clear next steps.',
      sendAnother: 'Send another request',
      topic: 'Area of interest',
      fullName: 'Full name',
      fullNamePlaceholder: 'Your full name',
      phone: 'Phone number',
      email: 'Email address',
      message: 'Message & preferred dates',
      messagePlaceholder: 'Tell us what you are looking for...',
      directNote:
        'Your request goes directly to this website’s dedicated team for clear, accurate confirmation.',
    },
  },
  km: {
    controls: {
      play: 'បន្តបង្វិល',
      pause: 'ផ្អាក',
    },
    nav: {
      hub: 'កោះស្លាកែត',
      hubTitle: 'ត្រឡប់ទៅគេហទំព័រមេ កោះស្លាកែត',
      backAllSites: 'ត្រឡប់ទៅគេហទំព័រមេ កោះស្លាកែត',
      home: 'ទំព័រដើម',
      overview: 'មើលទាំងអស់',
      explorePortals: 'គេហទំព័រទាំងអស់',
      exploreAllPortals: 'ស្វែងយល់ពីគេហទំព័រទាំងអស់',
    },
    footer: {
      otherSites: 'គេហទំព័រផ្សេងទៀតក្នុងក្រុម កោះស្លាកែត',
      returnHub: 'ត្រឡប់ទៅទំព័រដើម (Orbit Hub)',
      partOfGroup: 'ផ្នែកមួយនៃក្រុមអាជីវកម្ម កោះស្លាកែត',
    },
    microsite: {
      openFullPage: 'មើលទំព័រលម្អិត',
      backToHome: 'ត្រឡប់ទៅទំព័រដើម {site}',
      seeMore: 'មើលបន្ថែម',
    },
    carousel: {
      prev: 'រូបភាពមុន',
      next: 'រូបភាពបន្ទាប់',
      choose: 'ជ្រើសរើសរូបភាព',
      slideOf: 'រូបភាពទី {current} នៃ {total}',
    },
    form: {
      received: 'បានទទួលសំណើ',
      thankYouTitle: 'សូមអរគុណសម្រាប់ការទាក់ទងមក {site}',
      thankYouBody:
        'ក្រុមការងារទទួលខុសត្រូវរបស់យើងនឹងទាក់ទងត្រឡប់ទៅវិញជាមួយព័ត៌មានលម្អិតក្នុងពេលឆាប់ៗនេះ។',
      sendAnother: 'ផ្ញើសំណើថ្មី',
      topic: 'ប្រធានបទ / សេវាកម្ម',
      fullName: 'ឈ្មោះពេញ',
      fullNamePlaceholder: 'បញ្ចូលឈ្មោះរបស់អ្នក',
      phone: 'លេខទូរស័ព្ទ',
      email: 'អ៊ីមែល',
      message: 'ព័ត៌មានលម្អិត',
      messagePlaceholder: 'សរសេរតម្រូវការរបស់អ្នកនៅទីនេះ...',
      directNote:
        'សំណើនីមួយៗត្រូវបានបញ្ជូនផ្ទាល់ទៅកាន់ក្រុមការងារប្រចាំគេហទំព័រនេះ ដើម្បីធានាព័ត៌មានត្រឹមត្រូវ និងរហ័ស។',
    },
  },
}

export const i18n = createI18n({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: 'en',
  messages,
})

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLocale
}
