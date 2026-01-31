import { Suspense } from 'react'
import { ClaimForm } from '@/components/features/claims/claim-form'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Submit Claim',
  description: 'Submit a new religious claim for the community to respond to',
}

export default function NewClaimPage() {
  return (
    <div className="container py-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Submit a Claim</h1>
          <p className="mt-2 text-muted-foreground">
            Share a religious claim that needs an evidence-based response
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Guidelines</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <ul className="list-inside list-disc space-y-1">
              <li>Keep claims clear and concise (10-200 characters)</li>
              <li>Focus on commonly repeated religious claims</li>
              <li>Avoid personal attacks or inflammatory language</li>
              <li>Select relevant tags to help categorize the claim</li>
              <li>Provide context if the claim needs explanation</li>
            </ul>
          </CardContent>
        </Card>

        <div className="mt-8">
          <Suspense fallback={<div>Loading...</div>}>
            <ClaimForm />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
