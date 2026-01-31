import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Target, Users, Shield, BookOpen } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Ultimate Facts and our mission',
}

export default function AboutPage() {
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">About Ultimate Facts</h1>
          <p className="text-xl text-muted-foreground">
            Community-driven responses to religious claims, backed by evidence
          </p>
        </div>

        <div className="mb-12 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-6 w-6 text-primary" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Ultimate Facts provides a platform where religious claims are met with
                evidence-based responses. We believe that facts should speak louder than
                faith when it comes to verifiable claims about reality.
              </p>
              <p>
                Our community of contributors provides well-sourced, factual responses to
                commonly repeated religious claims, helping people understand what the
                evidence actually says.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-primary" />
                Our Principles
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>
                    <strong>Attack claims, not people:</strong> We focus on the factual
                    accuracy of claims, not the people who make them.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>
                    <strong>Sources beat sarcasm:</strong> Every response must include
                    credible sources from peer-reviewed journals, academic institutions,
                    or government agencies.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>
                    <strong>Calm confidence over rage:</strong> We maintain a respectful,
                    factual tone even when addressing false claims.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>
                    <strong>Let facts do the damage:</strong> Well-sourced evidence is
                    more powerful than any insult.
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6 text-primary" />
                How It Works
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="mb-2 font-semibold text-foreground">1. Submit Claims</h3>
                <p>
                  Community members submit religious claims they've encountered that need
                  evidence-based responses.
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-semibold text-foreground">
                  2. Provide Responses
                </h3>
                <p>
                  Contributors provide factual, well-sourced responses with citations from
                  credible sources.
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-semibold text-foreground">3. Vote & Discuss</h3>
                <p>
                  The community votes on the best responses and discusses the evidence in
                  comments.
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-semibold text-foreground">
                  4. Build Reputation
                </h3>
                <p>
                  Quality contributions earn reputation points, giving experienced
                  contributors more influence.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-primary" />
                Open Source
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Ultimate Facts is open source and welcomes contributions from the
                community. We believe in transparency and collaborative development.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" asChild>
                  <a
                    href="https://github.com/organicnz/ultimate-facts"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/docs">Documentation</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-lg border bg-muted/50 p-8 text-center">
          <h2 className="mb-4 text-2xl font-bold">Ready to Join?</h2>
          <p className="mb-6 text-muted-foreground">
            Help build a community where facts matter and evidence speaks louder than
            faith.
          </p>
          <div className="flex justify-center gap-3">
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/claims">Browse Claims</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
