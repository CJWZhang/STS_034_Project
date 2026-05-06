import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react'
import type { Scenario } from '#/data/modules'

type Stage =
  | 'intro'
  | 'choosing'
  | 'option-0'
  | 'option-1'
  | 'pre-conclusion'
  | 'conclusion'
  | 'done'

export function ScenarioPlayer({ scenario }: { scenario: Scenario }) {
  const [stage, setStage] = useState<Stage>('intro')
  const [chosenIndex, setChosenIndex] = useState<0 | 1 | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const currentSrc =
    stage === 'intro'
      ? scenario.intro
      : stage === 'option-0'
        ? scenario.choices[0].video
        : stage === 'option-1'
          ? scenario.choices[1].video
          : stage === 'conclusion'
            ? scenario.conclusion
            : null

  useEffect(() => {
    const v = videoRef.current
    if (!v || !currentSrc) return
    v.load()
    v.play().catch(() => {})
  }, [currentSrc])

  function handleEnded() {
    if (stage === 'intro') {
      setStage('choosing')
    } else if (stage === 'option-0' || stage === 'option-1') {
      if (scenario.conclusion) {
        setStage('pre-conclusion')
      } else {
        setStage('done')
      }
    } else if (stage === 'conclusion') {
      setStage('done')
    }
  }

  function choose(i: 0 | 1) {
    setChosenIndex(i)
    setStage(i === 0 ? 'option-0' : 'option-1')
  }

  function restart() {
    setChosenIndex(null)
    setStage('intro')
  }

  return (
    <div className="space-y-12">
      <StageIndicator stage={stage} hasConclusion={!!scenario.conclusion} />

      {currentSrc && (
        <div className="relative bg-black rounded-lg overflow-hidden aspect-video border border-border">
          <video
            ref={videoRef}
            key={currentSrc}
            src={currentSrc}
            controls
            playsInline
            onEnded={handleEnded}
            className="w-full h-full object-contain bg-black"
          />
        </div>
      )}

      {stage === 'choosing' && (
        <div className="space-y-8 fade-up">
          <div className="text-center">
            <span className="eyebrow">Decision</span>
            <h2 className="font-display tracking-display mt-3 text-4xl md:text-5xl text-fg">
              How would you respond?
            </h2>
            <p className="mt-3 text-fg-muted">
              Pick one to see the outcome.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {scenario.choices.map((c, i) => (
              <button
                key={c.label}
                type="button"
                onClick={() => choose(i as 0 | 1)}
                className="group text-left p-8 bg-surface-1 rounded-lg border border-border hover:border-border-strong hover:bg-surface-2 transition-all"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs text-fg-subtle">
                    Option {String.fromCharCode(65 + i)}
                  </span>
                  <span className="font-mono text-xs text-fg-subtle group-hover:text-fg transition-colors">
                    →
                  </span>
                </div>
                <p className="font-display tracking-display mt-8 text-3xl text-fg">
                  {c.label}
                </p>
                {c.description && (
                  <p className="mt-3 text-fg-muted leading-relaxed text-[15px]">
                    {c.description}
                  </p>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {stage === 'pre-conclusion' && (
        <div className="rounded-lg border border-border bg-surface-1 p-12 text-center fade-up">
          <span className="eyebrow">Outcome complete</span>
          {chosenIndex !== null && (
            <p className="mt-6 text-fg-muted">
              You chose{' '}
              <span className="text-fg font-medium">
                {scenario.choices[chosenIndex].label}
              </span>
              .
            </p>
          )}
          <button
            type="button"
            onClick={() => setStage('conclusion')}
            className="btn-primary group mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-md font-medium text-sm"
          >
            Continue to behind the scenes
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      )}

      {stage === 'done' && (
        <div className="rounded-lg border border-border bg-surface-1 p-12 text-center fade-up">
          <span className="eyebrow">Complete</span>
          <h2 className="font-display tracking-display mt-3 text-4xl text-fg">
            Scenario complete.
          </h2>
          {chosenIndex !== null && (
            <p className="mt-6 text-fg-muted">
              You chose{' '}
              <span className="text-fg font-medium">
                {scenario.choices[chosenIndex].label}
              </span>
              .
            </p>
          )}
          {!scenario.conclusion && (
            <p className="mt-3 text-sm text-fg-subtle">
              The conclusion video will appear here once it&apos;s added.
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/extras"
              className="btn-primary group inline-flex items-center gap-2 px-5 py-3 rounded-md font-medium text-sm"
            >
              Extra resources
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={restart}
              className="btn-secondary inline-flex items-center gap-2 px-5 py-3 rounded-md font-medium text-sm"
            >
              <RotateCcw className="size-4" />
              Restart scenario
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function StageIndicator({
  stage,
  hasConclusion,
}: {
  stage: Stage
  hasConclusion: boolean
}) {
  const steps: Array<{
    key: string
    label: string
    active: boolean
    done: boolean
  }> = [
    {
      key: 'intro',
      label: 'Intro',
      active: stage === 'intro',
      done: stage !== 'intro',
    },
    {
      key: 'choose',
      label: 'Choose',
      active: stage === 'choosing',
      done: [
        'option-0',
        'option-1',
        'pre-conclusion',
        'conclusion',
        'done',
      ].includes(stage),
    },
    {
      key: 'outcome',
      label: 'Outcome',
      active: stage === 'option-0' || stage === 'option-1',
      done:
        stage === 'pre-conclusion' ||
        stage === 'conclusion' ||
        stage === 'done',
    },
  ]
  if (hasConclusion) {
    steps.push({
      key: 'conclusion',
      label: 'Behind the scenes',
      active: stage === 'pre-conclusion' || stage === 'conclusion',
      done: stage === 'done',
    })
  }

  return (
    <ol className="flex items-center justify-center gap-2 flex-wrap">
      {steps.map((s, i) => (
        <li key={s.key} className="flex items-center gap-2">
          <span className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center justify-center size-6 rounded-full font-mono text-[10px] transition-colors ${
                s.done
                  ? 'bg-fg text-bg'
                  : s.active
                    ? 'bg-bg text-fg ring-1 ring-fg'
                    : 'bg-surface-2 text-fg-subtle ring-1 ring-border'
              }`}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <span
              className={`font-mono text-[11px] uppercase tracking-wider ${
                s.active
                  ? 'text-fg'
                  : s.done
                    ? 'text-fg-muted'
                    : 'text-fg-subtle'
              }`}
            >
              {s.label}
            </span>
          </span>
          {i < steps.length - 1 && (
            <span className="w-8 h-px bg-border mx-1" />
          )}
        </li>
      ))}
    </ol>
  )
}
