import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card'
import { formatRelativeTime, formatNumber } from '@/lib/utils'
import type { ClaimWithDetails } from '@/types'
import Link from 'next/link'

interface ClaimCardProps {
  claim: ClaimWithDetails
}

export function ClaimCard({ claim }: ClaimCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <Link href={`/claims/${claim.id}`}>
        <CardHeader>
          <div className="flex gap-4">
            <div className="flex flex-col items-center gap-1">
              <span className="text-sm font-semibold">{formatNumber(claim.score)}</span>
              <span className="text-xs text-muted-foreground">votes</span>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold hover:text-primary">
                {claim.title}
              </h3>
              {claim.description && (
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {claim.description}
                </p>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {claim.tags.map((tag) => (
              <span
                key={tag.id}
                className="rounded-full bg-secondary px-3 py-1 text-xs font-medium"
              >
                {tag.name}
              </span>
            ))}
          </div>
        </CardContent>
        <CardFooter className="justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span>{claim.user.username}</span>
            <span>•</span>
            <span>{claim.user.reputation} rep</span>
          </div>
          <div className="flex items-center gap-4">
            <span>{claim.response_count} responses</span>
            <span>{claim.comment_count} comments</span>
            <span>{formatRelativeTime(claim.created_at)}</span>
          </div>
        </CardFooter>
      </Link>
    </Card>
  )
}
