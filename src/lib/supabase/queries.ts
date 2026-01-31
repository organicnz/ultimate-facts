import { cache } from 'react'
import { createClient } from './server'
import type { ClaimWithDetails, ResponseWithDetails, SortOption } from '@/types'

// React cache for deduplication within a single request
export const getClaims = cache(async (sort: SortOption = 'trending', limit = 20) => {
  const supabase = await createClient()

  let query = supabase
    .from('claims')
    .select(`
      *,
      user:users(*),
      tags(*),
      responses(count),
      comments(count)
    `)
    .eq('status', 'approved')
    .limit(limit)

  // Apply sorting
  switch (sort) {
    case 'new':
      query = query.order('created_at', { ascending: false })
      break
    case 'top':
      query = query.order('score', { ascending: false })
      break
    case 'controversial':
      // Claims with high engagement but mixed votes
      query = query.order('view_count', { ascending: false })
      break
    default: // trending
      // Custom trending algorithm considering recency and score
      query = query.order('score', { ascending: false })
  }

  const { data, error } = await query

  if (error) throw error
  return data as ClaimWithDetails[]
})

export const getClaimById = cache(async (id: string) => {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('claims')
    .select(`
      *,
      user:users(*),
      tags(*),
      responses(
        *,
        user:users(*),
        sources(*),
        comments(count)
      )
    `)
    .eq('id', id)
    .single()

  if (error) throw error

  // Increment view count asynchronously
  supabase.rpc('increment_view_count', { claim_uuid: id }).then()

  return data as ClaimWithDetails
})

export const getResponsesByClaimId = cache(async (claimId: string) => {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('responses')
    .select(`
      *,
      user:users(*),
      sources(*),
      comments(count)
    `)
    .eq('claim_id', claimId)
    .order('score', { ascending: false })

  if (error) throw error
  return data as ResponseWithDetails[]
})

export const getUserProfile = cache(async (username: string) => {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('username', username)
    .single()

  if (error) throw error
  return data
})

export const getTags = cache(async () => {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('tags')
    .select('*')
    .order('name')

  if (error) throw error
  return data
})

// Prefetch function for parallel data loading
export async function prefetchClaimData(id: string) {
  return Promise.all([
    getClaims('trending', 5), // Sidebar
    getClaimById(id),
    getResponsesByClaimId(id),
  ])
}
