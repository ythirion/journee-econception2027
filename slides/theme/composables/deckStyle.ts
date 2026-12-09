import { ref, watch } from 'vue'
import { configs } from '@slidev/client'

// Style visuel du deck, appliqué à toutes les slides via une classe sur <html> :
// - `yoan` : thème Signal (noir, blanc, jaune)
// - `jen`  : charte de la Journée de l'écoconception numérique (indigo, crème, menthe)
export const deckStyles = [
  { id: 'yoan', label: 'Style Yoan' },
  { id: 'jen', label: 'Style Jen' },
] as const
export type DeckStyle = typeof deckStyles[number]['id']

const STORAGE_KEY = 'green-craft:style'
const isDeckStyle = (value: unknown): value is DeckStyle => deckStyles.some(s => s.id === value)

// Priorité : ?style=jen dans l'URL, puis le choix mémorisé, puis VITE_DECK_STYLE (utile pour l'export), puis Yoan
function initialStyle(): DeckStyle {
  const fromUrl = new URLSearchParams(location.search).get('style')
  if (isDeckStyle(fromUrl)) return fromUrl
  const fromStorage = localStorage.getItem(STORAGE_KEY)
  if (isDeckStyle(fromStorage)) return fromStorage
  const fromEnv = import.meta.env.VITE_DECK_STYLE
  return isDeckStyle(fromEnv) ? fromEnv : 'yoan'
}

export const deckStyle = ref<DeckStyle>(initialStyle())

// Le bouton « Download as PDF » de Slidev lit `configs.download` au clic :
// on le fait pointer vers le PDF exporté dans le style choisi (`…-jen.pdf` pour Jen, voir `npm run export:pdf`)
const yoanPdf = typeof configs.download === 'string' ? configs.download : undefined
const pdfFor = (style: DeckStyle) => style === 'jen' ? yoanPdf?.replace(/\.pdf$/, '-jen.pdf') : yoanPdf

watch(deckStyle, (style) => {
  for (const s of deckStyles) document.documentElement.classList.toggle(`style-${s.id}`, s.id === style)
  localStorage.setItem(STORAGE_KEY, style)
  if (yoanPdf) configs.download = pdfFor(style)!
}, { immediate: true })

// Vue présentateur et vue projetée restent synchronisées (autre fenêtre, même navigateur)
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY && isDeckStyle(event.newValue)) deckStyle.value = event.newValue
})

