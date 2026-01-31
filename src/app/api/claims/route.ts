import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import type { SortOption } from '@/types'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const sort = (searchParams.get('sort') || 'trending') as SortOption
  const tag = searchParams.get('tag')
  const limit = parseInt(searchParams.get('limit') || '20')
  const offset = parseInt(searchParams.get('offset') || '0')

  const supabase = await createClient()

  let query = supabase
    .from('claims')
    .select(
      `
      *,
      user:users(*),
      tags(*),
      responses(count),
      comments(count)
    `,
      { count: 'exact' }
    )
    .eq('status', 'approved')
    .range(offset, offset + limit - 1)

  // Apply sorting
  switch (sort) {
    case 'new':
      query = query.order('created_at', { ascending: false })
      break
    case 'top':
      query = query.order('score', { ascending: false })
      break
    case 'controversial':
      query = query.order('view_count', { ascending: false })
      break
    default:
      query = query.order('score', { ascending: false })
  }

  const { data, error, count } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({
    claims: data,
    total: count,
    has_more: count ? offset + limit < count : false,
  })
}
