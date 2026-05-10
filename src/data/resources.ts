export type ResourceKind = 'Reading' | 'Video' | 'Course' | 'Tool' | 'Paper'

export type Resource = {
  kind: ResourceKind
  title: string
  source: string
  description: string
  href: string
}

export type ResourceSection = {
  title: string
  blurb?: string
  resources: Array<Resource>
}

export const resourceSections: Array<ResourceSection> = [
  {
    title: 'AI Safety & Alignment',
    blurb: 'Where to start if you want a grounded view of the field.',
    resources: [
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
    ],
  },
  {
    title: 'AI News & Ethics',
    blurb: 'Track what is changing — markets, incidents, policy, and how your data is used.',
    resources: [
      {
        kind: 'Reading',
        title: 'AI Market Size & Forecast',
        source: 'Grand View Research',
        description:
          'Industry analysis tracking the exponential growth of the AI market and projections for the next decade.',
        href: 'https://www.grandviewresearch.com/industry-analysis/artificial-intelligence-ai-market',
      },
      {
        kind: 'Reading',
        title: '2025 AI Index Report',
        source: 'Stanford HAI',
        description:
          'Annual report on AI capabilities, investment, policy, and incident counts — the go-to dataset for what is changing year over year.',
        href: 'https://hai.stanford.edu/ai-index/2025-ai-index-report',
      },
      {
        kind: 'Paper',
        title: 'AI Alignment: A Comprehensive Survey',
        source: 'Ji et al. · 2023',
        description:
          'A broad survey of the alignment field — definitions, methods, and open problems. A useful map of the literature.',
        href: 'https://arxiv.org/pdf/2310.19852',
      },
      {
        kind: 'Tool',
        title: 'Trends in AI',
        source: 'Epoch AI',
        description:
          'Live dashboards tracking compute, training cost, model size, and dataset growth across frontier AI systems.',
        href: 'https://epoch.ai/trends',
      },
      {
        kind: 'Reading',
        title: 'TechCrunch AI Newsfeed',
        source: 'TechCrunch',
        description:
          'Day-to-day reporting on AI launches, funding, and policy — a low-effort way to stay current.',
        href: 'https://techcrunch.com/category/artificial-intelligence/',
      },
      {
        kind: 'Reading',
        title: 'How OpenAI Uses Your Data',
        source: 'OpenAI Help',
        description:
          'OpenAI’s own explanation of when chat data is used to train models and how to opt out — read this before pasting anything sensitive.',
        href: 'https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance',
      },
    ],
  },
  {
    title: 'Foundational Papers',
    blurb: 'The architectures and training methods every modern AI system descends from.',
    resources: [
      {
        kind: 'Paper',
        title: 'Attention Is All You Need',
        source: 'Vaswani et al. · 2017',
        description:
          'The transformer paper. Every modern LLM is a descendant of this architecture.',
        href: 'https://arxiv.org/pdf/1706.03762',
      },
      {
        kind: 'Paper',
        title: 'Language Models are Few-Shot Learners (GPT-3)',
        source: 'Brown et al. · 2020',
        description:
          'Showed that scale alone unlocks in-context learning, kicking off the current LLM era.',
        href: 'https://arxiv.org/pdf/2005.14165',
      },
      {
        kind: 'Paper',
        title: 'Deep Residual Learning (ResNets)',
        source: 'He et al. · 2015',
        description:
          'Introduced skip connections, which made it possible to train networks hundreds of layers deep.',
        href: 'https://arxiv.org/pdf/1512.03385',
      },
      {
        kind: 'Paper',
        title: 'AlexNet',
        source: 'Krizhevsky et al. · 2012',
        description:
          'The ImageNet result that kicked off the modern deep-learning boom by showing GPUs could train large convolutional networks.',
        href: 'https://proceedings.neurips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf',
      },
      {
        kind: 'Paper',
        title: 'Direct Preference Optimization (DPO)',
        source: 'Rafailov et al. · 2023',
        description:
          'A simpler alternative to RLHF that fine-tunes models directly on preference data without training a reward model.',
        href: 'https://arxiv.org/pdf/2305.18290',
      },
      {
        kind: 'Paper',
        title: 'Scaling Rectified Flow Transformers (Stable Diffusion 3)',
        source: 'Esser et al. · 2024',
        description:
          'The paper behind SD3 — a transformer-based architecture for high-resolution text-to-image generation.',
        href: 'https://arxiv.org/pdf/2403.03206',
      },
      {
        kind: 'Paper',
        title: 'Training Language Models with Human Feedback (RLHF)',
        source: 'Ouyang et al. · 2022',
        description:
          'The InstructGPT paper — how reinforcement learning from human feedback was used to make GPT-3 follow instructions.',
        href: 'https://arxiv.org/pdf/2203.02155',
      },
    ],
  },
]
