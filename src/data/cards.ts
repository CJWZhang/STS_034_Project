export type Card = {
  id: string
  title: string
  category: 'Accuracy' | 'Privacy' | 'Media Trust'
  power: string
  redFlag: string
  betterMove: string
  moduleSlug: string
  unlockTakeaway: string
}

export const cards: Array<Card> = [
  {
    id: 'hallucination',
    title: 'Trust',
    category: 'Accuracy',
    power: 'AI predicts plausible text, not guaranteed truth.',
    redFlag:
      'The AI gives facts, names, dates, citations, or explanations confidently.',
    betterMove:
      'Verify important claims with a reliable source before using them.',
    moduleSlug: 'scenario-1',
    unlockTakeaway:
      'You learned that fluent AI answers still need verification.',
  },
  {
    id: 'privacy-boundary',
    title: 'Privacy',
    category: 'Privacy',
    power: 'Not everything you can upload is yours to share.',
    redFlag:
      'Tax forms, IDs, personal data, private chats, research data, or internship documents.',
    betterMove:
      'Use trusted tools, remove sensitive information, check privacy settings, or do not upload.',
    moduleSlug: 'scenario-2',
    unlockTakeaway:
      'You learned to think before uploading anything that is not yours to share.',
  },
  {
    id: 'deepfake-check',
    title: 'Deepfake',
    category: 'Media Trust',
    power: 'Realistic does not mean real.',
    redFlag:
      'A viral image or video makes a surprising claim but has no trustworthy source.',
    betterMove:
      'Check official sources, reputable reporting, and context before sharing or endorsing.',
    moduleSlug: 'scenario-3',
    unlockTakeaway:
      'You learned to question realistic media before trusting or sharing it.',
  },
]

const STORAGE_KEY = 'mickeymod_unlocked_cards'
const CHANGE_EVENT = 'mickeymod:cards-changed'

function readStorage(): Array<string> {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((x): x is string => typeof x === 'string')
  } catch {
    return []
  }
}

function writeStorage(ids: Array<string>): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    window.dispatchEvent(new Event(CHANGE_EVENT))
  } catch {}
}

export function getUnlockedCards(): Array<string> {
  return readStorage()
}

export function unlockCard(cardId: string): Array<string> {
  if (!cards.some((c) => c.id === cardId)) return readStorage()
  const current = readStorage()
  if (current.includes(cardId)) return current
  const next = [...current, cardId]
  writeStorage(next)
  return next
}

export function resetDeck(): void {
  writeStorage([])
}

export function getCardForModule(slug: string): Card | undefined {
  return cards.find((c) => c.moduleSlug === slug)
}

export function subscribeToCards(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const onChange = () => listener()
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener()
  }
  window.addEventListener(CHANGE_EVENT, onChange)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange)
    window.removeEventListener('storage', onStorage)
  }
}
