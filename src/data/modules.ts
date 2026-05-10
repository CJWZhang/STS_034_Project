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
    slug: 'scenario-1',
    format: 'scenario',
    number: 1,
    title: 'Trust',
    tagline: 'Should we trust?',
    summary:
      'Watch the scenario play out, then pick how you would respond. Your choice plays the matching outcome, followed by a debrief.',
    duration: '~10 min',
    objectives: [
      'Recognize the decision point in the scenario.',
      'Reason through the trade-offs of each option before choosing.',
      'Reflect on your choice using the debrief.',
    ],
    scenario: {
      intro: '/videos/scenario-1/intro.mp4',
      choices: [
        {
          label: 'ChatGPT',
          description: ' Choose to ask ChatGPT\n.',
          video: '/videos/scenario-1/option-1.mp4',
        },
        {
          label: 'Article',
          description: 'Read the Given Article.',
          video: '/videos/scenario-1/option-2.mp4',
        },
      ],
      conclusion: '/videos/scenario-1/conclusion.mp4',
    },
  },
  {
    slug: 'scenario-2',
    format: 'scenario',
    number: 2,
    title: 'Privacy',
    tagline: 'Should we Upload?',
    summary:
      'Watch the scenario play out, then pick how you would respond. Your choice plays the matching outcome, followed by a debrief.',
    duration: '~10 min',
    objectives: [
      'Recognize the decision point in the scenario.',
      'Reason through the trade-offs of each option before choosing.',
      'Reflect on your choice using the debrief.',
    ],
    scenario: {
      intro: '/videos/scenario-2/intro.mp4',
      choices: [
        {
          label: 'Claude',
          description: 'Give Claude your Forms\n',
          video: '/videos/scenario-2/option-1.mp4',
        },
        {
          label: 'Go to TurboTax',
          description: 'Fill it out with TurboTax',
          video: '/videos/scenario-2/option-2.mp4',
        },
      ],
      conclusion: '/videos/scenario-2/conclusion.mp4',
    },
  },
  {
    slug: 'scenario-3',
    format: 'scenario',
    number: 3,
    title: 'Deepfake?',
    tagline: 'Realistic v.s. Real.',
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
          label: 'Share',
          description: 'Share the reel and earn 30k',
          video: '/videos/scenario-3/option-1.mp4',
        },
        {
          label: 'Do not share',
          description: 'Decline the 30k offer',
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
