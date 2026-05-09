import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { Globe } from '#/components/Globe'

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
        <div className="hidden lg:block absolute top-20 right-4 xl:right-12 z-10">
          <Globe className="size-[28rem] xl:size-[32rem] focus:outline-none" />
          <div className="mt-4 w-[28rem] xl:w-[32rem] pl-4 pr-2 text-right">
            <span className="eyebrow">Why the globe?</span>
            <p className="mt-2 text-sm text-fg-muted leading-relaxed">
              AI is not used in isolation. Every prompt touches a wider system
              of people, data, trust, and responsibility.
            </p>
          </div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-32">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface-1/50 backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-fg" />
            <span className="font-mono text-[11px] text-fg-muted">
              ai safety · mickeymod
            </span>
          </div>

          <h1 className="font-display tracking-display mt-10 text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] leading-[0.92] text-fg max-w-5xl">
            Use AI{' '}
            <span className="text-gradient-fade">
              without losing your
            </span>{' '}
            judgment.
          </h1>

          <p className="mt-10 max-w-xl text-lg text-fg-muted leading-relaxed">
            Build your AI Common Sense. Three short modules for college students on when to trust AI, when
            to question it, and when not to use it at all.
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
              params={{ moduleId: 'scenario-1' }}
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
            <span className="font-mono text-xs text-fg-subtle">
              § 01 — Before you begin
            </span>
            <span className="h-px flex-1 bg-border" />
            <span className="eyebrow">Why AI safety matters</span>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden">
            <Card
              num="01"
              title="AI does not “know” the way you do"
              body="AI Chatbots generate output from patterns in data. That means they can sound fluent, confident, and helpful, even when they are wrong."
            />
            <Card
              num="02"
              title="Fluent does not mean trustworthy"
              body="A polished answer can still contain false citations, incorrect assumptions, missing context, or private information you should not have shared."
            />
            <Card
              num="03"
              title="Your judgment is the safety layer"
              body="Using AI well means knowing when to verify, when to share, when to protect privacy, and when not to use AI at all."
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <span className="eyebrow">Continue</span>
          <h2 className="font-display tracking-display mt-4 text-4xl md:text-6xl text-fg">
            Ready to test your AI judgment?
          </h2>
          <p className="mt-6 text-fg-muted">
            Three short interactive modules.
          </p>
          <Link
            to="/modules"
            className="btn-secondary mt-12 inline-flex items-center gap-3 px-6 py-3.5 rounded-md font-medium text-sm"
          >
            <span className="font-mono text-xs">/</span>
            Start the training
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
