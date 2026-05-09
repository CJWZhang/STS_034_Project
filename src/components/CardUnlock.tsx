import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Sparkles } from 'lucide-react'
import { getCardForModule, unlockCard } from '#/data/cards'

export function CardUnlock({ moduleSlug }: { moduleSlug: string }) {
  const card = getCardForModule(moduleSlug)
  const [unlocked, setUnlocked] = useState(false)

  if (!card) return null

  if (unlocked) {
    return (
      <div className="rounded-lg border border-border-strong bg-surface-1 p-10 fade-up">
        <span className="eyebrow inline-flex items-center gap-2">
          <Sparkles className="size-3" />
          Card unlocked
        </span>
        <h3 className="font-display tracking-display mt-4 text-4xl md:text-5xl text-fg">
          {card.title}
        </h3>
        <p className="mt-4 text-fg-muted leading-relaxed max-w-2xl">
          {card.unlockTakeaway}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/modules"
            className="btn-primary group inline-flex items-center gap-2 px-5 py-3 rounded-md font-medium text-sm"
          >
            View your deck
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-surface-1 p-10 fade-up">
      <span className="eyebrow">Add to your deck</span>
      <h3 className="font-display tracking-display mt-4 text-3xl md:text-4xl text-fg">
        {card.title}
      </h3>
      <p className="mt-4 text-fg-muted leading-relaxed max-w-2xl">
        {card.power}
      </p>
      <div className="mt-8">
        <button
          type="button"
          onClick={() => {
            unlockCard(card.id)
            setUnlocked(true)
          }}
          className="btn-primary group inline-flex items-center gap-2 px-5 py-3 rounded-md font-medium text-sm"
        >
          Complete module · Unlock card
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  )
}
