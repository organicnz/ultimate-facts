import { Suspense } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ClaimList } from '@/components/features/claims/claim-list'
import { ClaimListSkeleton } from '@/components/features/claims/claim-list-skeleton'
import { ArrowRight, TrendingUp, Users, Shield } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-background to-muted/20 py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-6xl">
              🧠 Ultimate Facts
            </h1>
            <p className="mb-2 text-2xl font-semibold text-primary md:text-3xl">
              Reality &gt; Revelation
            </p>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Community-driven responses to religious claims, backed by evidence
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/claims">
                  Browse Claims <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/claims/new">Submit a Claim</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b py-16">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <TrendingUp className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Evidence-Based</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Every response requires credible sources from peer-reviewed journals,
                  academic institutions, or government agencies.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Community-Driven</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Vote on the best responses, discuss in comments, and build reputation by
                  contributing quality content.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Respectful Discourse</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Attack claims, not people. Our moderation ensures discussions stay
                  factual and respectful.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trending Claims */}
      <section className="py-16">
        <div className="container">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">Trending Claims</h2>
              <p className="mt-2 text-muted-foreground">
                Popular claims being discussed right now
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/claims">View All</Link>
            </Button>
          </div>

          <Suspense fallback={<ClaimListSkeleton />}>
            <ClaimList sort="trending" limit={5} />
          </Suspense>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t bg-muted/50 py-16">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Ready to Join?</h2>
            <p className="mb-6 text-lg text-muted-foreground">
              Help build a community where facts matter and evidence speaks louder than
              faith.
            </p>
            <Button size="lg" asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
