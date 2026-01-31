import { Suspense } from 'react'
import { getClaims } from '@/lib/supabase/queries'
import { ClaimCard } from '@/components/features/claims/claim-card'
import { ClaimListSkeleton } from '@/components/features/claims/claim-list-skeleton'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Trophy, TrendingUp, MessageSquare } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Leaderboard',
  description: 'Top claims and most active discussions',
}

export default async function LeaderboardPage() {
  const topClaims = await getClaims('top', 10)
  const trendingClaims = await getClaims('trending', 5)

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Leaderboard</h1>
        <p className="mt-2 text-muted-foreground">
          Top claims and most active discussions
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-6 flex items-center gap-2">
            <Trophy className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Top All-Time</h2>
          </div>
          <Suspense fallback={<ClaimListSkeleton />}>
            <div className="space-y-4">
              {topClaims.map((claim, index) => (
                <div key={claim.id} className="relative">
                  <div className="absolute -left-8 top-4 text-2xl font-bold text-muted-foreground">
                    #{index + 1}
                  </div>
                  <ClaimCard claim={claim} />
                </div>
              ))}
            </div>
          </Suspense>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Trending Now
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {trendingClaims.slice(0, 5).map((claim) => (
                  <a
                    key={claim.id}
                    href={`/claims/${claim.id}`}
                    className="block rounded-lg border p-3 transition-colors hover:bg-muted"
                  >
                    <h3 className="font-medium line-clamp-2">{claim.title}</h3>
                    <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{claim.score} votes</span>
                      <span>•</span>
                      <span>{claim.response_count} responses</span>
                    </div>
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Most Discussed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topClaims
                  .sort((a, b) => b.comment_count - a.comment_count)
                  .slice(0, 5)
                  .map((claim) => (
                    <a
                      key={claim.id}
                      href={`/claims/${claim.id}`}
                      className="block rounded-lg border p-3 transition-colors hover:bg-muted"
                    >
                      <h3 className="font-medium line-clamp-2">{claim.title}</h3>
                      <div className="mt-2 text-xs text-muted-foreground">
                        {claim.comment_count} comments
                      </div>
                    </a>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
