import studioHero from '@/assets/images/6-Recording Studio/studio2.webp'
import studioConsole from '@/assets/images/6-Recording Studio/studio5.webp'
import studioHall from '@/assets/images/6-Recording Studio/studio4.webp'
import studioVocal from '@/assets/images/6-Recording Studio/1701663292296.webp'

const studioPhotoModules = import.meta.glob('../../assets/images/6-Recording Studio/*.webp', {
  eager: true,
  import: 'default',
})

function naturalCompare(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
}

export const recordingStudioPhotos = Object.entries(studioPhotoModules)
  .sort(([a], [b]) => naturalCompare(a, b))
  .map(([path, src], idx) => ({
    id: `recording-studio-${idx}-${path.split('/').pop()}`,
    src,
    frame: 'photo',
    label: {
      en: `Davitra Sound Recording Studios — Sound Recording & Music Production #${idx + 1}`,
      km: `ស្ទូឌីយោថតសំឡេងដាវីត្រា — ថតសំឡេង និងផលិតតន្ត្រី #${idx + 1}`,
    },
  }))

export const recordingStudioCategories = [
  {
    id: 'recording-studio',
    label: {
      en: 'Davitra Sound Recording Studios — Sound Recording & Music Production',
      km: 'ស្ទូឌីយោថតសំឡេងដាវីត្រា — ថតសំឡេង និងផលិតតន្ត្រី',
    },
    items: recordingStudioPhotos,
  },
]

export const davitraMediaAssets = {
  studioHero,
  studioConsole,
  studioHall,
  studioVocal,
}
