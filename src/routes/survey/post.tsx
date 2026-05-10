import { createFileRoute } from '@tanstack/react-router'
import { Survey } from '#/components/Survey'

export const Route = createFileRoute('/survey/post')({ component: PostSurvey })

function PostSurvey() {
  return (
    <Survey
      stage="post"
      eyebrow="After the course · Post-course survey"
      title="One more pass."
      intro="Two short sections: re-rate the same five statements, then tell us how your understanding shifted. After you submit, you'll see your before/after for each item."
      continueTo="/"
      continueLabel="Back to home"
    />
  )
}
