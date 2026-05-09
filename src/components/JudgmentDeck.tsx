import { useEffect, useState } from 'react'
import { Lock } from 'lucide-react'
import {
  cards,
  getUnlockedCards,
  subscribeToCards,
  type Card,
} from '#/data/cards'

export function JudgmentDeck({ className }: { className?: string }) {
  const [unlocked, setUnlocked] = useState<Array<string>>([])

  useEffect(() => {
    setUnlocked(getUnlockedCards())
    return subscribeToCards(() => setUnlocked(getUnlockedCards()))
  }, [])

  const total = cards.length
  const count = unlocked.length

  return (
    <section className={className}>
      <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
        <div>
          <span className="eyebrow">Your deck</span>
          <h2 className="font-display tracking-display mt-3 text-4xl md:text-5xl text-fg">
            AI Judgment Deck
          </h2>
          <p className="mt-4 text-fg-muted max-w-xl leading-relaxed">
            Each module gives you one concrete judgment skill. Complete a
            module to unlock its card.
          </p>
        </div>
        <div className="font-mono text-sm text-fg-muted">
          {count} / {total} cards unlocked
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {cards.map((card) => (
          <CardView
            key={card.id}
            card={card}
            unlocked={unlocked.includes(card.id)}
          />
        ))}
      </div>
    </section>
  )
}

function CardView({ card, unlocked }: { card: Card; unlocked: boolean }) {
  if (!unlocked) {
    return (
      <div className="relative rounded-lg border border-border bg-surface-1 p-6 min-h-[18rem] flex flex-col">
        <div className="select-none filter blur-[3px] opacity-40 pointer-events-none">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
            {card.category}
          </span>
          <h3 className="font-display tracking-display mt-3 text-2xl text-fg">
            {card.title}
          </h3>
          <p className="mt-4 text-sm text-fg-muted leading-relaxed">
            {card.power}
          </p>
        </div>
        <div className="mt-auto inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
          <Lock className="size-3" />
          Locked
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border-strong bg-surface-1 p-6 min-h-[18rem] flex flex-col">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
        {card.category}
      </span>
      <h3 className="font-display tracking-display mt-3 text-2xl text-fg">
        {card.title}
      </h3>
      <p className="mt-4 text-[15px] text-fg leading-relaxed">{card.power}</p>

      <div className="mt-6 space-y-4 border-t border-border pt-5">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
            Red flag
          </span>
          <p className="mt-1.5 text-sm text-fg-muted leading-relaxed">
            {card.redFlag}
          </p>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
            Better move
          </span>
          <p className="mt-1.5 text-sm text-fg-muted leading-relaxed">
            {card.betterMove}
          </p>
        </div>
      </div>
    </div>
  )
}
