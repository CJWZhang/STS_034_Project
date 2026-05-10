export type LikertValue = 1 | 2 | 3 | 4 | 5

export const likertOptions: ReadonlyArray<{ value: LikertValue; label: string }> = [
  { value: 1, label: 'Strongly disagree' },
  { value: 2, label: 'Disagree' },
  { value: 3, label: 'Neutral' },
  { value: 4, label: 'Agree' },
  { value: 5, label: 'Strongly agree' },
]

export const gainOptions: ReadonlyArray<{ value: LikertValue; label: string }> = [
  { value: 1, label: 'Decreased' },
  { value: 2, label: 'No change' },
  { value: 3, label: 'Somewhat improved' },
  { value: 4, label: 'Clearly improved' },
  { value: 5, label: 'Significantly improved' },
]

export type SurveyQuestion = {
  id: string
  prompt: string
}

export const surveyQuestions: ReadonlyArray<SurveyQuestion> = [
  {
    id: 'understand-data',
    prompt: 'I have a good understanding of how AI processes my data.',
  },
  {
    id: 'understand-hallucination',
    prompt: 'I have a good understanding of why AI hallucinates.',
  },
  {
    id: 'data-boundaries',
    prompt:
      'I have clearly-defined boundaries when it comes to sharing data with AI.',
  },
  {
    id: 'consider-ai-generated',
    prompt:
      'When viewing content on social media, I often consider whether the content is AI-generated.',
  },
  {
    id: 'conscious-decisions',
    prompt:
      'I make decisions consciously about when—and when not—to use AI.',
  },
]

export const gainQuestions: ReadonlyArray<SurveyQuestion> = [
  {
    id: 'gain-understand-data',
    prompt:
      'Compared to before this course, my understanding of how AI processes my data has…',
  },
  {
    id: 'gain-understand-hallucination',
    prompt:
      'Compared to before this course, my understanding of why AI hallucinates has…',
  },
  {
    id: 'gain-data-boundaries',
    prompt:
      'Compared to before this course, my ability to set boundaries around sharing data with AI has…',
  },
  {
    id: 'gain-consider-ai-generated',
    prompt:
      'Compared to before this course, my habit of questioning whether social media content is AI-generated has…',
  },
  {
    id: 'gain-conscious-decisions',
    prompt:
      'Compared to before this course, my conscious decision-making about when to use AI has…',
  },
]

export type SurveyStage = 'pre' | 'post'

export type SurveyResponse = {
  stage: SurveyStage
  answers: Record<string, LikertValue>
  gainAnswers?: Record<string, LikertValue>
  submittedAt: string
}

const storageKey = (stage: SurveyStage) => `sts034:survey:${stage}`

export function loadSurvey(stage: SurveyStage): SurveyResponse | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(storageKey(stage))
    if (!raw) return null
    return JSON.parse(raw) as SurveyResponse
  } catch {
    return null
  }
}

export function saveSurvey(
  stage: SurveyStage,
  answers: Record<string, LikertValue>,
  gainAnswers?: Record<string, LikertValue>,
): SurveyResponse {
  const response: SurveyResponse = {
    stage,
    answers,
    ...(gainAnswers ? { gainAnswers } : {}),
    submittedAt: new Date().toISOString(),
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(storageKey(stage), JSON.stringify(response))
    } catch {
      // localStorage unavailable — fail silently
    }
  }
  return response
}
