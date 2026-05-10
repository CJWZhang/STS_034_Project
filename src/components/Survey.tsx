import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight, Check, Minus } from 'lucide-react'
import {
  gainOptions,
  gainQuestions,
  likertOptions,
  loadSurvey,
  saveSurvey,
  surveyQuestions,
  type LikertValue,
  type SurveyQuestion,
  type SurveyStage,
} from '#/data/survey'

type Props = {
  stage: SurveyStage
  title: string
  eyebrow: string
  intro: string
  continueTo: '/modules' | '/'
  continueLabel: string
}

export function Survey({
  stage,
  title,
  eyebrow,
  intro,
  continueTo,
  continueLabel,
}: Props) {
  const existing = typeof window !== 'undefined' ? loadSurvey(stage) : null
  const [answers, setAnswers] = useState<Record<string, LikertValue>>(
    existing?.answers ?? {},
  )
  const [gainAnswers, setGainAnswers] = useState<Record<string, LikertValue>>(
    existing?.gainAnswers ?? {},
  )
  const [submitted, setSubmitted] = useState<boolean>(!!existing)

  const isPost = stage === 'post'
  const requiredBaseline = surveyQuestions.length
  const requiredGain = isPost ? gainQuestions.length : 0
  const answeredBaseline = Object.keys(answers).length
  const answeredGain = Object.keys(gainAnswers).length
  const total = requiredBaseline + requiredGain
  const answered = answeredBaseline + answeredGain
  const complete = answered === total

  function handleSelect(
    qid: string,
    value: LikertValue,
    bucket: 'baseline' | 'gain',
  ) {
    const setter = bucket === 'baseline' ? setAnswers : setGainAnswers
    setter((prev) => ({ ...prev, [qid]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!complete) return
    saveSurvey(stage, answers, isPost ? gainAnswers : undefined)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <article className="max-w-3xl mx-auto px-6 py-24">
        <div className="rounded-lg border border-border-strong bg-surface-1 p-12 fade-up">
          <span className="eyebrow inline-flex items-center gap-2">
            <Check className="size-3" />
            Response saved
          </span>
          <h1 className="font-display tracking-display mt-4 text-4xl md:text-5xl text-fg">
            Thanks for sharing.
          </h1>
          <p className="mt-4 text-fg-muted leading-relaxed">
            You can retake the survey any time — it will overwrite your
            previous response.
          </p>

          {isPost && <PrePostDiff postAnswers={answers} />}

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              to={continueTo}
              className="btn-primary group inline-flex items-center gap-2 px-5 py-3 rounded-md font-medium text-sm"
            >
              {continueLabel}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="btn-secondary inline-flex items-center gap-2 px-5 py-3 rounded-md font-medium text-sm"
            >
              Retake survey
            </button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article>
      <header className="relative bg-mesh overflow-hidden border-b border-border">
        <div className="absolute inset-0 hairline-grid pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-6 pt-20 pb-12">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="font-display tracking-display mt-6 text-5xl md:text-6xl text-fg leading-[0.95]">
            {title}
          </h1>
          <p className="mt-6 text-lg text-fg-muted leading-relaxed max-w-2xl">
            {intro}
          </p>
          <p className="mt-3 font-mono text-xs text-fg-subtle">
            Optional · {isPost ? '~2 min' : '~1 min'}
          </p>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto px-6 py-16">
        <SectionHeading
          index="A"
          label={isPost ? 'Where you are now' : 'How you think about AI today'}
          hint={
            isPost
              ? 'Re-rate the same five statements based on where you are right now.'
              : 'Rate each statement based on where you are today.'
          }
        />
        <QuestionList
          questions={surveyQuestions}
          options={likertOptions}
          selected={answers}
          onSelect={(qid, v) => handleSelect(qid, v, 'baseline')}
          offset={0}
        />

        {isPost && (
          <>
            <div className="mt-20 mb-2 border-t border-border" />
            <SectionHeading
              index="B"
              label="What changed for you"
              hint="Compared to before the course, how has your understanding shifted on each topic?"
            />
            <QuestionList
              questions={gainQuestions}
              options={gainOptions}
              selected={gainAnswers}
              onSelect={(qid, v) => handleSelect(qid, v, 'gain')}
              offset={surveyQuestions.length}
            />
          </>
        )}

        <div className="mt-16 flex items-center justify-between flex-wrap gap-6 border-t border-border pt-8">
          <span className="font-mono text-xs text-fg-subtle">
            {answered} / {total} answered
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={continueTo}
              className="text-sm text-fg-muted hover:text-fg transition-colors"
            >
              Skip for now
            </Link>
            <button
              type="submit"
              disabled={!complete}
              className="btn-primary group inline-flex items-center gap-2 px-5 py-3 rounded-md font-medium text-sm disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Submit response
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </form>
    </article>
  )
}

function SectionHeading({
  index,
  label,
  hint,
}: {
  index: string
  label: string
  hint: string
}) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <span className="font-mono text-xs text-fg-subtle">§ {index}</span>
      <div>
        <h2 className="font-display tracking-display text-3xl text-fg">
          {label}
        </h2>
        <p className="mt-2 text-fg-muted text-sm leading-relaxed max-w-xl">
          {hint}
        </p>
      </div>
    </div>
  )
}

function QuestionList({
  questions,
  options,
  selected,
  onSelect,
  offset,
}: {
  questions: ReadonlyArray<SurveyQuestion>
  options: ReadonlyArray<{ value: LikertValue; label: string }>
  selected: Record<string, LikertValue>
  onSelect: (qid: string, value: LikertValue) => void
  offset: number
}) {
  return (
    <ol className="space-y-12">
      {questions.map((q, i) => (
        <li key={q.id} className="grid grid-cols-[auto_1fr] gap-6 items-start">
          <span className="font-mono text-xs text-fg-subtle pt-1">
            {String(offset + i + 1).padStart(2, '0')}
          </span>
          <fieldset>
            <legend className="font-display tracking-display text-2xl md:text-3xl text-fg leading-snug">
              {q.prompt}
            </legend>
            <div
              role="radiogroup"
              aria-label={q.prompt}
              className="mt-6 grid grid-cols-1 sm:grid-cols-5 gap-2"
            >
              {options.map((opt) => {
                const isSelected = selected[q.id] === opt.value
                return (
                  <label
                    key={opt.value}
                    className={`cursor-pointer rounded-md border px-3 py-3 text-center transition-colors ${
                      isSelected
                        ? 'border-fg bg-bg text-fg'
                        : 'border-border bg-surface-1 text-fg-muted hover:border-border-strong hover:text-fg'
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      value={opt.value}
                      checked={isSelected}
                      onChange={() => onSelect(q.id, opt.value)}
                      className="sr-only"
                    />
                    <span className="block font-mono text-[10px] text-fg-subtle">
                      {opt.value}
                    </span>
                    <span className="block mt-1 text-[13px] leading-snug">
                      {opt.label}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        </li>
      ))}
    </ol>
  )
}

function PrePostDiff({
  postAnswers,
}: {
  postAnswers: Record<string, LikertValue>
}) {
  const pre = loadSurvey('pre')
  if (!pre) {
    return (
      <div className="mt-10 rounded-md border border-border bg-bg/40 p-5 flex items-start gap-3">
        <ArrowUpRight className="size-4 text-fg-subtle mt-0.5" />
        <p className="text-sm text-fg-muted leading-relaxed">
          We don't have your pre-course answers yet, so we can't show a
          before/after comparison. Take the pre survey before starting the
          modules next time.
        </p>
      </div>
    )
  }

  const labelFor = (v: LikertValue | undefined) =>
    v ? likertOptions.find((o) => o.value === v)?.label ?? '—' : '—'

  return (
    <div className="mt-10">
      <span className="eyebrow">Your before → after</span>
      <ol className="mt-4 divide-y divide-border rounded-md border border-border bg-bg/40 overflow-hidden">
        {surveyQuestions.map((q) => {
          const before = pre.answers[q.id]
          const after = postAnswers[q.id]
          const delta = before && after ? after - before : 0
          return (
            <li
              key={q.id}
              className="p-5 grid grid-cols-[1fr_auto] gap-4 items-center"
            >
              <div>
                <p className="text-sm text-fg leading-snug">{q.prompt}</p>
                <p className="mt-2 font-mono text-[11px] text-fg-subtle">
                  {labelFor(before)} → {labelFor(after)}
                </p>
              </div>
              <DeltaBadge delta={delta} />
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function DeltaBadge({ delta }: { delta: number }) {
  if (delta > 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-fg/30 bg-fg/10 px-2.5 py-1 font-mono text-[11px] text-fg">
        <ArrowUpRight className="size-3" />+{delta}
      </span>
    )
  }
  if (delta < 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-fg-muted">
        <ArrowUpRight className="size-3 rotate-90" />
        {delta}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-fg-subtle">
      <Minus className="size-3" />0
    </span>
  )
}
