'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { CONTENT_LIMITS } from '@/lib/constants'
import { moderateContent } from '@/lib/ai/groq'

const createClaimSchema = z.object({
  title: z
    .string()
    .min(CONTENT_LIMITS.CLAIM_TITLE_MIN)
    .max(CONTENT_LIMITS.CLAIM_TITLE_MAX),
  description: z.string().max(CONTENT_LIMITS.CLAIM_DESCRIPTION_MAX).optional(),
  tags: z.array(z.string()).min(1).max(CONTENT_LIMITS.MAX_TAGS),
})

export async function createClaim(formData: FormData) {
  const supabase = await createClient()

  // Check authentication
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Unauthorized' }
  }

  // Validate input
  const rawData = {
    title: formData.get('title'),
    description: formData.get('description'),
    tags: formData.getAll('tags'),
  }

  const result = createClaimSchema.safeParse(rawData)
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors }
  }

  const { title, description, tags } = result.data

  // AI moderation
  const isApproved = await moderateContent(`${title}\n${description || ''}`)
  if (!isApproved) {
    return { error: 'Content flagged by moderation' }
  }

  // Create claim
  const { data: claim, error: claimError } = await supabase
    .from('claims')
    .insert({
      title,
      description,
      user_id: user.id,
      status: 'approved', // Auto-approve for now
    })
    .select()
    .single()

  if (claimError) {
    return { error: claimError.message }
  }

  // Add tags
  const tagIds = await Promise.all(
    tags.map(async (tagName) => {
      const { data } = await supabase
        .from('tags')
        .select('id')
        .eq('name', tagName)
        .single()
      return data?.id
    })
  )

  await supabase.from('claim_tags').insert(
    tagIds.filter(Boolean).map((tagId) => ({
      claim_id: claim.id,
      tag_id: tagId!,
    }))
  )

  revalidatePath('/claims')
  redirect(`/claims/${claim.id}`)
}

export async function deleteClaim(claimId: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Unauthorized' }
  }

  // Check ownership
  const { data: claim } = await supabase
    .from('claims')
    .select('user_id')
    .eq('id', claimId)
    .single()

  if (claim?.user_id !== user.id) {
    return { error: 'Forbidden' }
  }

  const { error } = await supabase.from('claims').delete().eq('id', claimId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/claims')
  redirect('/claims')
}

export async function voteClaim(claimId: string, vote: 1 | -1) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Unauthorized' }
  }

  const { error } = await supabase.from('votes').upsert({
    votable_type: 'claim',
    votable_id: claimId,
    user_id: user.id,
    vote,
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath(`/claims/${claimId}`)
  return { success: true }
}
