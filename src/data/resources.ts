export type ResourceKind = 'Reading' | 'Video' | 'Course' | 'Tool' | 'Paper'

export type Resource = {
  kind: ResourceKind
  title: string
  source: string
  description: string
  href: string
}

export const resources: Array<Resource> = [
  {
    kind: 'Reading',
    title: 'The Alignment Problem',
    source: 'Brian Christian · 2020',
    description:
      'A deeply readable tour of how machine-learning systems fail at human values, and the research trying to fix it.',
    href: 'https://brianchristian.org/the-alignment-problem/',
  },
  {
    kind: 'Course',
    title: 'AI Safety Fundamentals',
    source: 'BlueDot Impact',
    description:
      'A free 12-week curriculum covering alignment, governance, and the technical foundations of AI safety.',
    href: 'https://aisafetyfundamentals.com/',
  },
  {
    kind: 'Paper',
    title: 'Concrete Problems in AI Safety',
    source: 'Amodei et al. · 2016',
    description:
      'The classic paper that named the failure modes — reward hacking, side effects, distributional shift — that anchor most modern safety work.',
    href: 'https://arxiv.org/abs/1606.06565',
  },
  {
    kind: 'Video',
    title: 'Human Compatible',
    source: 'Stuart Russell · TED',
    description:
      'A short, accessible argument for why building AI that defers to humans is the right design target.',
    href: 'https://www.ted.com/talks/stuart_russell_3_principles_for_creating_safer_ai',
  },
  {
    kind: 'Reading',
    title: 'AI Safety on a budget',
    source: '80,000 Hours',
    description:
      'A career-and-skills guide to AI safety written for people deciding what to work on next.',
    href: 'https://80000hours.org/problem-profiles/artificial-intelligence/',
  },
  {
    kind: 'Tool',
    title: 'Inspect',
    source: 'UK AI Safety Institute',
    description:
      'An open-source framework for running large-scale evaluations of frontier models — a way to see safety practice in action.',
    href: 'https://inspect.ai-safety-institute.org.uk/',
  },
]
