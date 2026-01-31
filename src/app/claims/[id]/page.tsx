import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { getClaimById, getResponsesByClaimId } from '@/lib/supabase/queries'
import { ClaimDetail } from '@/components/features/claims/claim-detail'
import { ResponseList } from '@/components/features/responses/response-list'
import { ResponseForm } from '@/components/features/responses/response-form'
import { Skeleton } from '@/components/ui/skeleton'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params

  try {
    const claim = await getClaimById(id)
    return {
      title: `${claim.title} | Ultimate Facts`,
      description: claim.description || `Evidence-based response to: ${claim.title}`,
    }
  } catch {
    return {
      title: 'Claim Not Found',
    }
  }
}

export default async function ClaimPage({ params }: PageProps) {
  const { id } = await params

  let claim
  try {
    claim = await getClaimById(id)
  } catch {
    notFound()
  }

  return (
    <div className="container py-8">
      <ClaimDetail claim={claim} />

      <div className="mt-8">
        <h2 className="mb-4 text-2xl font-bold">Responses</h2>
        <Suspense fallback={<Skeleton className="h-48" />}>
          <ResponseList claimId={id} />
        </Suspense>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 text-2xl font-bold">Submit Response</h2>
        <ResponseForm claimId={id} />
      </div>
    </div>
  )
}
