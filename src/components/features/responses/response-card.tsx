import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card'
import { formatRelativeTime, formatNumber } from '@/lib/utils'
import { ExternalLink } from 'lucide-react'
import type { ResponseWithDetails } from '@/types'

interface ResponseCardProps {
  response: ResponseWithDetails
}

export function ResponseCard({ response }: ResponseCardProps) {
  return (
    <Card className={response.is_accepted ? 'border-primary' : ''}>
      {response.is_accepted && (
        <div className="bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          ✓ Accepted Answer
        </div>
      )}
      <CardHeader>
        <div className="flex gap-4">
          <div className="flex flex-col items-center gap-1">
            <span className="text-lg font-semibold">{formatNumber(response.score)}</span>
            <span className="text-xs text-muted-foreground">votes</span>
          </div>
          <div className="flex-1">
            <p className="text-base leading-relaxed">{response.reality_check}</p>
            {response.punchline && (
              <p className="mt-3 italic text-muted-foreground">{response.punchline}</p>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <h4 className="text-sm font-semibold">Sources:</h4>
          {response.sources.map((source) => (
            <a
              key={source.id}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-primary hover:underline"
            >
              <ExternalLink className="h-3 w-3" />
              {source.title || source.url}
            </a>
          ))}
        </div>
      </CardContent>
      <CardFooter className="justify-between border-t pt-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="font-medium">{response.user.username}</span>
          <span>•</span>
          <span>{response.user.reputation} rep</span>
        </div>
        <div className="flex items-center gap-3">
          <span>{response.comment_count} comments</span>
          <span>{formatRelativeTime(response.created_at)}</span>
        </div>
      </CardFooter>
    </Card>
  )
}
