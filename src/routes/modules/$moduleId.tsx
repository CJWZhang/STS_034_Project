import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import {
  getModule,
  getNextModule,
  type LessonModule,
  type ScenarioModule,
} from '#/data/modules'
import { ScenarioPlayer } from '#/components/ScenarioPlayer'
import { CardUnlock } from '#/components/CardUnlock'

export const Route = createFileRoute('/modules/$moduleId')({
  component: ModuleDetail,
  loader: ({ params }) => {
    const module = getModule(params.moduleId)
    if (!module) throw notFound()
    return { module, next: getNextModule(params.moduleId) }
  },
  notFoundComponent: () => (
    <div className="max-w-3xl mx-auto px-8 py-32 text-center">
      <span className="eyebrow">404</span>
      <h1 className="font-display tracking-display mt-6 text-5xl text-fg">
        Module not found.
      </h1>
      <p className="mt-4 text-fg-muted">
        That slug doesn&apos;t match any module in this course.
      </p>
      <Link
        to="/modules"
        className="btn-secondary mt-10 inline-flex items-center gap-2 px-5 py-3 rounded-md font-medium text-sm"
      >
        <ArrowLeft className="size-4" />
        Back to modules
      </Link>
    </div>
  ),
})

function ModuleDetail() {
  const { module, next } = Route.useLoaderData()

  if (module.format === 'scenario') {
    return <ScenarioModuleView module={module} next={next} />
  }
  return <LessonModuleView module={module} next={next} />
}

function ModuleHeader({ module }: { module: LessonModule | ScenarioModule }) {
  return (
    <header className="relative bg-mesh overflow-hidden border-b border-border">
      <div className="absolute inset-0 hairline-grid pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-6 pt-12 pb-16">
        <Link
          to="/modules"
          className="inline-flex items-center gap-2 text-sm text-fg-muted hover:text-fg transition-colors"
        >
          <ArrowLeft className="size-4" />
          All modules
        </Link>

        <div className="mt-12 flex items-baseline gap-6">
          <span className="font-display tracking-display text-7xl md:text-8xl text-fg-subtle leading-none">
            {String(module.number).padStart(2, '0')}
          </span>
          <div className="space-y-2">
            <span className="eyebrow">
              {module.format === 'scenario' ? 'Scenario' : 'Lesson'} ·{' '}
              {module.duration}
            </span>
          </div>
        </div>

        <h1 className="font-display tracking-display mt-6 text-5xl md:text-6xl text-fg leading-[0.95]">
          {module.title}
        </h1>
        <p className="mt-6 text-xl text-fg-muted max-w-2xl leading-relaxed">
          {module.tagline}
        </p>
        <p className="mt-3 text-fg-muted max-w-2xl leading-relaxed">
          {module.summary}
        </p>
      </div>
    </header>
  )
}

function ModuleFooter({
  next,
}: {
  next: ReturnType<typeof getNextModule>
}) {
  return (
    <footer className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 py-12 flex items-center justify-between flex-wrap gap-6">
        <Link
          to="/modules"
          className="inline-flex items-center gap-2 text-fg-muted hover:text-fg transition-colors"
        >
          <ArrowLeft className="size-4" />
          <span className="text-sm">All modules</span>
        </Link>
        {next ? (
          <Link
            to="/modules/$moduleId"
            params={{ moduleId: next.slug }}
            className="group inline-flex items-center gap-4"
          >
            <span className="text-right">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                Next · {String(next.number).padStart(2, '0')}
              </span>
              <span className="block font-display tracking-display text-2xl text-fg group-hover:text-fg transition-colors mt-1">
                {next.title}
              </span>
            </span>
            <ArrowRight className="size-5 text-fg-muted group-hover:text-fg group-hover:translate-x-1 transition" />
          </Link>
        ) : (
          <span className="font-mono text-xs text-fg-subtle">
            // end of course
          </span>
        )}
      </div>
    </footer>
  )
}

function ScenarioModuleView({
  module,
  next,
}: {
  module: ScenarioModule
  next: ReturnType<typeof getNextModule>
}) {
  return (
    <article>
      <header className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-5 flex-wrap">
          <Link
            to="/modules"
            className="inline-flex items-center gap-2 text-sm text-fg-muted hover:text-fg transition-colors"
          >
            <ArrowLeft className="size-4" />
            All modules
          </Link>
          <span className="h-4 w-px bg-border" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
            Module {String(module.number).padStart(2, '0')} · {module.duration}
          </span>
          <span className="font-display tracking-tight text-fg">
            {module.title}
          </span>
        </div>
      </header>
      <section className="max-w-5xl mx-auto px-6 py-8">
        <ScenarioPlayer scenario={module.scenario} moduleSlug={module.slug} />
      </section>
      <ModuleFooter next={next} />
    </article>
  )
}

function LessonModuleView({
  module,
  next,
}: {
  module: LessonModule
  next: ReturnType<typeof getNextModule>
}) {
  return (
    <article>
      <ModuleHeader module={module} />
      <section className="max-w-3xl mx-auto px-6 py-20 space-y-16">
        {module.lessons.map((l, i) => (
          <div key={l.title} className="grid grid-cols-[auto_1fr] gap-8">
            <span className="font-mono text-xs text-fg-subtle pt-3">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="font-display tracking-display text-3xl md:text-4xl text-fg">
                {l.title}
              </h3>
              <p className="mt-5 text-fg-muted leading-relaxed text-lg">
                {l.body}
              </p>
            </div>
          </div>
        ))}
      </section>
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <CardUnlock moduleSlug={module.slug} />
      </section>
      <ModuleFooter next={next} />
    </article>
  )
}
