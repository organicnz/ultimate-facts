'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { CONTENT_LIMITS } from '@/lib/constants'
import { moderateContent } from '@/lib/ai/groq'

const createResponseSchema = z.object({
  claimId: z.string().uuid(),
  realityCheck: z
    .string()
    .min(CONTENT_LIMITS.RESPONSE_MIN)
    .max(CONTENT_LIMITS.RESPONSE_MAX),
  punchline: z.string().max(CONTENT_LIMITS.PUNCHLINE_MAX).optional(),
  sources: z
    .array(
      z.object({
        url: z.string().url(),
        title: z.string().optional(),
        sourceType: z.enum(['journal', 'book', 'government', 'academic', 'other']),
      })
    )
    .min(CONTENT_LIMITS.MIN_SOURCES),
})

export async function createResponse(formData: FormData) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Unauthorized' }
  }

  // Parse and validate
  const rawData = {
    claimId: formData.get('claimId'),
    realityCheck: formData.get('realityCheck'),
    punchline: formData.get('punchline'),
    sources: JSON.parse(formData.get('sources') as string),
  }

  const result = createResponseSchema.safeParse(rawData)
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors }
  }

  const { claimId, realityCheck, punchline, sources } = result.data

  // AI moderation
  const isApproved = await moderateContent(`${realityCheck}\n${punchline || ''}`)
  if (!isApproved) {
    return { error: 'Content flagged by moderation' }
  }

  // Create response
  const { data: response, error: responseError } = await supabase
    .from('responses')
    .insert({
      claim_id: claimId,
      user_id: user.id,
      reality_check: realityCheck,
      punchline,
    })
    .select()
    .single()

  if (responseError) {
    return { error: responseError.message }
  }

  // Add sources
  const { error: sourcesError } = await supabase.from('sources').insert(
    sources.map((source) => ({
      response_id: response.id,
      url: source.url,
      title: source.title,
      source_type: source.sourceType,
    }))
  )

  if (sourcesError) {
    return { error: sourcesError.message }
  }

  revalidatePath(`/claims/${claimId}`)
  return { success: true, responseId: response.id }
}

export async function voteResponse(responseId: string, vote: 1 | -1) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Unauthorized' }
  }

  const { error } = await supabase.from('votes').upsert({
    votable_type: 'response',
    votable_id: responseId,
    user_id: user.id,
    vote,
  })

  if (error) {
    return { error: error.message }
  }

  // Get claim ID for revalidation
  const { data: response } = await supabase
    .from('responses')
    .select('claim_id')
    .eq('id', responseId)
    .single()

  if (response) {
    revalidatePath(`/claims/${response.claim_id}`)
  }

  return { success: true }
}
