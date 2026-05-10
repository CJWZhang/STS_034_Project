import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, ClipboardList, Sparkles } from 'lucide-react'
import { getCardForModule, unlockCard } from '#/data/cards'
import { getNextModule } from '#/data/modules'

export function CardUnlock({ moduleSlug }: { moduleSlug: string }) {
  const card = getCardForModule(moduleSlug)
  const [unlocked, setUnlocked] = useState(false)
  const isFinalModule = !getNextModule(moduleSlug)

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
        {isFinalModule && (
          <div className="mt-8 rounded-md border border-border bg-bg/40 p-5 flex flex-wrap items-center gap-4">
            <ClipboardList className="size-4 text-fg-subtle" />
            <div className="text-sm flex-1 min-w-[200px]">
              <span className="text-fg">You finished all three modules.</span>
              <span className="text-fg-subtle"> Take the 1-minute post-course survey to see what shifted.</span>
            </div>
            <Link
              to="/survey/post"
              className="btn-secondary inline-flex items-center gap-2 px-4 py-2 rounded-md font-medium text-xs"
            >
              Take post-survey
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        )}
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
