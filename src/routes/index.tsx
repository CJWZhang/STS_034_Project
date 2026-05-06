import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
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

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hairline-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-32">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface-1/50 backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-fg" />
            <span className="font-mono text-[11px] text-fg-muted">
              ai safety · mickeymod
            </span>
          </div>

          <h1 className="font-display tracking-display mt-10 text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] leading-[0.92] text-fg max-w-5xl">
            Understand AI{' '}
            <span className="text-gradient-fade">
              well enough to talk about it
            </span>{' '}
            safely.
          </h1>

          <p className="mt-10 max-w-xl text-lg text-fg-muted leading-relaxed">
            Three short modules on how modern AI systems work, where they
            fail, and what governance and alignment actually mean — for people
            who want a working mental model without a textbook.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <Link
              to="/modules"
              className="btn-primary group inline-flex items-center gap-2 px-5 py-3 rounded-md font-medium text-sm"
            >
              Begin the course
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/modules/$moduleId"
              params={{ moduleId: 'foundations' }}
              className="btn-secondary inline-flex items-center gap-2 px-5 py-3 rounded-md font-medium text-sm"
            >
              <span className="font-mono text-fg-subtle">/</span>
              Jump to Module 01
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex items-center gap-4 mb-16">
            <span className="font-mono text-xs text-fg-subtle">§ 01</span>
            <span className="h-px flex-1 bg-border" />
            <span className="eyebrow">What is AI, really?</span>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden">
            <Card
              num="01"
              title="A different kind of software"
              body="Traditional software runs the rules a human wrote. Modern AI learns patterns from data, so its behaviour depends on what it was trained on — not just on the code."
            />
            <Card
              num="02"
              title="Built from neural networks"
              body="Today's most capable systems are large neural networks trained on huge text and image collections. They are good at things we did not explicitly program them to do."
            />
            <Card
              num="03"
              title="Useful, but not infallible"
              body="They hallucinate, reproduce bias, and can be misused. Safety is about understanding those failure modes well enough to deploy AI responsibly."
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <span className="eyebrow">Continue</span>
          <h2 className="font-display tracking-display mt-4 text-4xl md:text-6xl text-fg">
            Ready to begin?
          </h2>
          <Link
            to="/modules"
            className="btn-secondary mt-12 inline-flex items-center gap-3 px-6 py-3.5 rounded-md font-medium text-sm"
          >
            <span className="font-mono text-xs">/</span>
            Open the course
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}

function Card({
  num,
  title,
  body,
}: {
  num: string
  title: string
  body: string
}) {
  return (
    <div className="group bg-bg p-10 hover:bg-surface-1 transition-colors duration-300">
      <span className="font-mono text-xs text-fg-subtle">{num}</span>
      <h3 className="font-display tracking-display mt-8 text-3xl text-fg">
        {title}
      </h3>
      <p className="mt-4 text-fg-muted leading-relaxed text-[15px]">{body}</p>
    </div>
  )
}
