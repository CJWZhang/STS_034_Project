import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight, ClipboardList } from 'lucide-react'
import { modules } from '#/data/modules'
import { JudgmentDeck } from '#/components/JudgmentDeck'

export const Route = createFileRoute('/modules/')({ component: ModulesIndex })

function ModulesIndex() {
  return (
    <div className="relative">
      <div className="aurora">
        <div className="aurora__blob aurora__blob--1" />
        <div className="aurora__blob aurora__blob--2" />
        <div className="aurora__blob aurora__blob--3" />
        <div className="aurora__blob aurora__blob--4" />
        <div className="aurora__blob aurora__blob--5" />
        <div className="aurora__blob aurora__blob--6" />
      </div>

      <section className="relative bg-mesh overflow-hidden border-b border-border">
        <div className="absolute inset-0 hairline-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-20">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-xs text-fg-subtle">/modules</span>
            <span className="h-px flex-1 bg-border" />
            <span className="eyebrow">Course outline</span>
          </div>
          <h1 className="font-display tracking-display text-5xl sm:text-6xl md:text-[5.5rem] leading-[0.92] text-fg max-w-4xl">
            Three modules{' '}
          </h1>
          <p className="mt-8 max-w-xl text-lg text-fg-muted leading-relaxed">
            Watch the scenarios presented and follow with your best judgement.
          </p>

          <div className="mt-10 inline-flex items-center gap-4 rounded-md border border-border bg-surface-1/60 backdrop-blur-sm px-5 py-4">
            <ClipboardList className="size-4 text-fg-subtle" />
            <div className="text-sm">
              <span className="text-fg">Take the 1-minute pre-course survey</span>
              <span className="text-fg-subtle"> · optional baseline before you start.</span>
            </div>
            <Link
              to="/survey/pre"
              className="btn-secondary inline-flex items-center gap-2 px-4 py-2 rounded-md font-medium text-xs"
            >
              Start survey
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-7xl mx-auto px-6">
          <ol>
            {modules.map((m) => (
              <li
                key={m.slug}
                className="border-b border-border last:border-b-0"
              >
                <Link
                  to="/modules/$moduleId"
                  params={{ moduleId: m.slug }}
                  className="group grid grid-cols-[auto_1fr_auto] gap-10 items-start py-12 md:py-16 hover:bg-surface-1 transition-colors px-2 -mx-2 rounded-md"
                >
                  <span className="font-display tracking-display text-7xl md:text-8xl text-fg-subtle group-hover:text-fg transition-colors leading-none w-32">
                    {String(m.number).padStart(2, '0')}
                  </span>
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                        {m.format === 'scenario' ? 'Scenario' : 'Lesson'}
                      </span>
                      <span className="size-1 rounded-full bg-fg-subtle" />
                      <span className="font-mono text-[11px] text-fg-subtle">
                        {m.duration}
                      </span>
                    </div>
                    <h2 className="font-display tracking-display mt-4 text-4xl md:text-5xl text-fg">
                      {m.title}
                    </h2>
                    <p className="mt-4 text-fg-muted text-lg leading-relaxed">
                      {m.tagline}
                    </p>
                    <p className="mt-3 text-fg-muted leading-relaxed">
                      {m.summary}
                    </p>
                  </div>
                  <ArrowUpRight className="size-6 text-fg-subtle group-hover:text-fg group-hover:-translate-y-1 group-hover:translate-x-1 transition-all mt-3" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <JudgmentDeck />
        </div>
      </section>

      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <span className="eyebrow">Going Deeper</span>
          <h2 className="font-display tracking-display mt-4 text-4xl md:text-5xl text-fg">
            Extra resources.
          </h2>
          <p className="mt-4 text-fg-muted max-w-xl mx-auto leading-relaxed">
            A curated set of follow-on materials including papers, courses, talks,
            tools.
          </p>
          <Link
            to="/extras"
            className="btn-secondary mt-10 inline-flex items-center gap-3 px-6 py-3.5 rounded-md font-medium text-sm"
          >
            <span className="font-mono text-xs">/</span>
            Browse all resources
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
