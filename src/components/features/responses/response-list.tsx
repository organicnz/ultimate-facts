import { getResponsesByClaimId } from '@/lib/supabase/queries'
import { ResponseCard } from './response-card'

interface ResponseListProps {
  claimId: string
}

export async function ResponseList({ claimId }: ResponseListProps) {
  const responses = await getResponsesByClaimId(claimId)

  if (responses.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center">
        <p className="text-muted-foreground">
          No responses yet. Be the first to provide an evidence-based answer!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {responses.map((response) => (
        <ResponseCard key={response.id} response={response} />
      ))}
    </div>
  )
}
