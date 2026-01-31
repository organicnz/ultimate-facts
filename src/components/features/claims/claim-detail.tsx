import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card'
import { formatRelativeTime, formatNumber } from '@/lib/utils'
import type { ClaimWithDetails } from '@/types'

interface ClaimDetailProps {
  claim: ClaimWithDetails
}

export function ClaimDetail({ claim }: ClaimDetailProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex gap-6">
          <div className="flex flex-col items-center gap-2">
            <span className="text-2xl font-bold">{formatNumber(claim.score)}</span>
            <span className="text-sm text-muted-foreground">votes</span>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">{claim.title}</h1>
            {claim.description && (
              <p className="mt-4 text-lg text-muted-foreground">{claim.description}</p>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {claim.tags.map((tag) => (
            <span
              key={tag.id}
              className="rounded-full bg-secondary px-4 py-1.5 text-sm font-medium"
            >
              {tag.name}
            </span>
          ))}
        </div>
      </CardContent>
      <CardFooter className="justify-between border-t pt-4">
        <div className="flex items-center gap-3">
          <span className="font-medium">{claim.user.username}</span>
          <span className="text-sm text-muted-foreground">
            {claim.user.reputation} reputation
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>{formatNumber(claim.view_count)} views</span>
          <span>{claim.response_count} responses</span>
          <span>{formatRelativeTime(claim.created_at)}</span>
        </div>
      </CardFooter>
    </Card>
  )
}
