import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { resourceSections, type Resource } from '#/data/resources'

export const Route = createFileRoute('/extras')({ component: Extras })

function Extras() {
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
            <span className="font-mono text-xs text-fg-subtle">/extras</span>
            <span className="h-px flex-1 bg-border" />
            <span className="eyebrow">Going Deeper</span>
          </div>
          <h1 className="font-display tracking-display text-5xl sm:text-6xl md:text-[5.5rem] leading-[0.92] text-fg max-w-4xl">
            Extra resources.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-fg-muted leading-relaxed">
            A curated set of follow-on materials, grouped by what they're for.
          </p>
        </div>
      </section>

      {resourceSections.map((section, i) => (
        <section
          key={section.title}
          className={i > 0 ? 'border-t border-border' : ''}
        >
          <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="flex items-center gap-4 mb-10">
              <span className="font-mono text-xs text-fg-subtle">
                § {String(i + 1).padStart(2, '0')}
              </span>
              <span className="h-px flex-1 bg-border" />
              <span className="eyebrow">{section.title}</span>
            </div>
            <div className="grid md:grid-cols-[1fr_2fr] gap-12 mb-10">
              <div>
                <h2 className="font-display tracking-display text-3xl md:text-4xl text-fg leading-tight">
                  {section.title}
                </h2>
              </div>
              {section.blurb ? (
                <p className="text-fg-muted leading-relaxed text-lg max-w-2xl">
                  {section.blurb}
                </p>
              ) : null}
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden">
              {section.resources.map((r) => (
                <ResourceCard key={r.href} resource={r} />
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  )
}

function ResourceCard({ resource: r }: { resource: Resource }) {
  return (
    <li>
      <a
        href={r.href}
        target="_blank"
        rel="noreferrer noopener"
        className="group block h-full p-8 bg-bg hover:bg-surface-1 transition-colors"
      >
        <div className="flex items-start justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
            {r.kind}
          </span>
          <ArrowUpRight className="size-4 text-fg-subtle group-hover:text-fg group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
        </div>
        <h3 className="font-display tracking-display mt-8 text-2xl text-fg">
          {r.title}
        </h3>
        <p className="mt-2 font-mono text-xs text-fg-subtle">{r.source}</p>
        <p className="mt-4 text-fg-muted leading-relaxed text-[15px]">
          {r.description}
        </p>
      </a>
    </li>
  )
}
