import type {
  SimilarThreadFeedbackSubmission,
  SimilarThreadFeedbackResult,
} from '~/types/contribute'

export async function submitSimilarThreadFeedback(
  _submission: SimilarThreadFeedbackSubmission
): Promise<SimilarThreadFeedbackResult> {
  return { success: false }
}

export async function updateSimilarThreadFeedback(
  _id: string,
  _reaction: 'positive' | 'negative',
  _feedback: string | null
): Promise<SimilarThreadFeedbackResult> {
  return { success: false }
}
