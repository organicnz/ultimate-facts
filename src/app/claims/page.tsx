import { Suspense } from 'react'
import { ClaimList } from '@/components/features/claims/claim-list'
import { ClaimListSkeleton } from '@/components/features/claims/claim-list-skeleton'
import { ClaimFilters } from '@/components/features/claims/claim-filters'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Claims | Ultimate Facts',
  description: 'Browse religious claims answered by evidence',
}

interface PageProps {
  searchParams: Promise<{
    sort?: 'trending' | 'new' | 'top' | 'controversial'
    tag?: string
  }>
}

export default async function ClaimsPage({ searchParams }: PageProps) {
  const params = await searchParams
  const sort = params.sort || 'trending'
  const tag = params.tag

  return (
    <div className="container py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Claims</h1>
          <p className="mt-2 text-muted-foreground">
            Religious claims answered by evidence
          </p>
        </div>
        <Link href="/claims/new">
          <Button>Submit Claim</Button>
        </Link>
      </div>

      <ClaimFilters currentSort={sort} currentTag={tag} />

      <Suspense key={`${sort}-${tag}`} fallback={<ClaimListSkeleton />}>
        <ClaimList sort={sort} tag={tag} />
      </Suspense>
    </div>
  )
}
