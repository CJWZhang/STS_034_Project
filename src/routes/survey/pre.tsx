import { createFileRoute } from '@tanstack/react-router'
import { Survey } from '#/components/Survey'

export const Route = createFileRoute('/survey/pre')({ component: PreSurvey })

function PreSurvey() {
  return (
    <Survey
      stage="pre"
      eyebrow="Before you begin · Pre-course survey"
      title="A quick baseline."
      intro="Five short statements about how you currently think about AI. Answer honestly — there are no right answers, and you'll see the same questions again after the modules so we can compare."
      continueTo="/modules"
      continueLabel="Continue to modules"
    />
  )
}
