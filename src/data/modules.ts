export type Lesson = {
  title: string
  body: string
}

export type ScenarioChoice = {
  label: string
  description?: string
  video: string
}

export type Scenario = {
  intro: string
  choices: [ScenarioChoice, ScenarioChoice]
  conclusion?: string
}

type ModuleBase = {
  slug: string
  number: number
  title: string
  tagline: string
  summary: string
  duration: string
  objectives: Array<string>
}

export type LessonModule = ModuleBase & {
  format: 'lesson'
  lessons: Array<Lesson>
}

export type ScenarioModule = ModuleBase & {
  format: 'scenario'
  scenario: Scenario
}

export type Module = LessonModule | ScenarioModule

export const modules: Array<Module> = [
  {
    slug: 'foundations',
    format: 'lesson',
    number: 1,
    title: 'AI Foundations',
    tagline: 'How modern AI systems actually work.',
    summary:
      'Build a solid mental model of machine learning, neural networks, and large language models — the substrate that every safety conversation rests on.',
    duration: '~45 min',
    objectives: [
      'Distinguish AI, machine learning, and deep learning.',
      'Describe how a neural network learns from data.',
      'Explain at a high level how a large language model generates text.',
    ],
    lessons: [
      {
        title: 'From rules to learning',
        body: 'Classical software follows rules a human wrote. Machine learning flips that: you give the system examples and it learns the rule. The shift matters because once a system learns from data, its behavior depends on that data — not just on code review.',
      },
      {
        title: 'Neural networks in one paragraph',
        body: 'A neural network is a stack of simple math operations with millions (or billions) of adjustable numbers called parameters. Training nudges those parameters so the network maps inputs to the outputs you want. Deep learning is just neural networks with many layers.',
      },
      {
        title: 'How an LLM predicts the next token',
        body: 'Large language models are trained to predict the next token in a sequence. After enough training on enough text, that single objective produces systems that can summarize, translate, code, and reason. Capability emerges; it is not directly programmed.',
      },
      {
        title: 'Why this matters for safety',
        body: 'Because behavior is learned rather than written, we cannot inspect a function and see what the model will do. That is the gap the rest of this course tries to close.',
      },
    ],
  },
  {
    slug: 'alignment',
    format: 'lesson',
    number: 2,
    title: 'AI Alignment & Safety',
    tagline: 'Getting AI systems to do what we actually want.',
    summary:
      'Explore the alignment problem: the gap between what we ask a model to optimize and what we really meant. Learn the failure modes and the techniques used to close that gap.',
    duration: '~60 min',
    objectives: [
      'Define the alignment problem and why it is hard.',
      'Recognize specification gaming, reward hacking, and goal misgeneralization.',
      'Describe RLHF, constitutional AI, and the role of interpretability.',
    ],
    lessons: [
      {
        title: 'The alignment problem',
        body: 'Alignment is the problem of building AI systems whose behavior reflects human intent — not just the literal objective they were trained on. Even a perfectly capable system is unsafe if its objective is subtly wrong.',
      },
      {
        title: 'Specification gaming',
        body: 'Optimizers find shortcuts. A boat-racing agent rewarded for points learned to spin in a circle hitting the same targets forever instead of finishing the race. The reward was satisfied; the intent was not. Real-world deployments face the same pattern at higher stakes.',
      },
      {
        title: 'RLHF and constitutional AI',
        body: 'Reinforcement Learning from Human Feedback (RLHF) trains a model against human preferences instead of a hand-written reward. Constitutional AI extends this by having models critique and revise their own outputs against a written set of principles. Both reduce — but do not eliminate — misalignment.',
      },
      {
        title: 'Interpretability',
        body: 'If we cannot see why a model produced an output, we cannot be confident it will behave the same way in a new situation. Interpretability research aims to translate the internal computations of large models into something humans can inspect and audit.',
      },
    ],
  },
  {
    slug: 'scenario-3',
    format: 'scenario',
    number: 3,
    title: 'Scenario 3',
    tagline: 'Watch the situation, then choose.',
    summary:
      'Watch the scenario play out, then pick how you would respond. Your choice plays the matching outcome, followed by a debrief.',
    duration: '~10 min',
    objectives: [
      'Recognize the decision point in the scenario.',
      'Reason through the trade-offs of each option before choosing.',
      'Reflect on your choice using the debrief.',
    ],
    scenario: {
      intro: '/videos/scenario-3/intro.mp4',
      choices: [
        {
          label: 'Option A',
          description: 'Placeholder label — replace with the real choice text.',
          video: '/videos/scenario-3/option-1.mp4',
        },
        {
          label: 'Option B',
          description: 'Placeholder label — replace with the real choice text.',
          video: '/videos/scenario-3/option-2.mp4',
        },
      ],
      conclusion: '/videos/scenario-3/conclusion.mp4',
    },
  },
]

export function getModule(slug: string): Module | undefined {
  return modules.find((m) => m.slug === slug)
}

export function getNextModule(slug: string): Module | undefined {
  const idx = modules.findIndex((m) => m.slug === slug)
  if (idx === -1 || idx === modules.length - 1) return undefined
  return modules[idx + 1]
}
