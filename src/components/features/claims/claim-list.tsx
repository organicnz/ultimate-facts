import { getClaims } from '@/lib/supabase/queries'
import { ClaimCard } from './claim-card'
import type { SortOption } from '@/types'

interface ClaimListProps {
  sort?: SortOption
  tag?: string
  limit?: number
}

export async function ClaimList({ sort = 'trending', tag, limit = 20 }: ClaimListProps) {
  const claims = await getClaims(sort, limit)

  // Filter by tag if provided
  const filteredClaims = tag
    ? claims.filter((claim) => claim.tags.some((t) => t.slug === tag))
    : claims

  if (filteredClaims.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">No claims found</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {filteredClaims.map((claim) => (
        <ClaimCard key={claim.id} claim={claim} />
      ))}
    </div>
  )
}
