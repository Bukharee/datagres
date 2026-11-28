export interface FormSubmitResult {
  success: boolean
  errors: string[]
}

export async function submitFormAction(
  _rawFormRef: unknown,
  _rawValues: unknown,
  _rawContext?: unknown
): Promise<FormSubmitResult> {
  return { success: false, errors: ['Form submission is not available in static export.'] }
}
