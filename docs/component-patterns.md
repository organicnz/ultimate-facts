# Component Patterns

## Philosophy

- **Server-first**: Default to Server Components, use Client Components only when needed
- **Composition over configuration**: Build complex UIs from simple, composable pieces
- **Type-safe**: Leverage TypeScript for compile-time safety
- **Performance**: Minimize client-side JavaScript, optimize for Core Web Vitals
- **Accessibility**: WCAG 2.1 AA compliance by default

## Component Types

### Server Components (Default)

Use for:
- Data fetching
- Static content
- SEO-critical content
- Database queries
- API calls

```typescript
// components/features/claim-list.tsx
import { createClient } from '@/lib/supabase/server'
import { ClaimCard } from './claim-card'

interface ClaimListProps {
  sort?: 'trending' | 'new' | 'top'
  limit?: number
}

export async function ClaimList({ sort = 'trending', limit = 20 }: ClaimListProps) {
  const supabase = await createClient()
  
  const { data: claims, error } = await supabase
    .from('claims')
    .select('*, user:users(*), tags(*)')
    .eq('status', 'approved')
    .order('score', { ascending: false })
    .limit(limit)

  if (error) throw error

  return (
    <div className="space-y-4">
      {claims.map((claim) => (
        <ClaimCard key={claim.id} claim={claim} />
      ))}
    </div>
  )
}
```

### Client Components

Use for:
- Interactivity (onClick, onChange)
- Browser APIs (localStorage, window)
- React hooks (useState, useEffect)
- Event listeners

```typescript
// components/features/vote-button.tsx
'use client'

import { useState } from 'react'
import { ArrowUp, ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

interface VoteButtonProps {
  votableType: 'claim' | 'response' | 'comment'
  votableId: string
  initialScore: number
  initialUserVote?: number
}

export function VoteButton({
  votableType,
  votableId,
  initialScore,
  initialUserVote,
}: VoteButtonProps) {
  const [score, setScore] = useState(initialScore)
  const [userVote, setUserVote] = useState(initialUserVote)
  const [isLoading, setIsLoading] = useState(false)

  async function handleVote(vote: 1 | -1) {
    setIsLoading(true)
    try {
      const supabase = createClient()
      
      // Toggle vote if same, otherwise change vote
      const newVote = userVote === vote ? 0 : vote
      
      if (newVote === 0) {
        await supabase
          .from('votes')
          .delete()
          .match({ votable_type: votableType, votable_id: votableId })
      } else {
        await supabase
          .from('votes')
          .upsert({
            votable_type: votableType,
            votable_id: votableId,
            vote: newVote,
          })
      }

      setUserVote(newVote || undefined)
      setScore((prev) => prev + (newVote - (userVote || 0)))
    } catch (error) {
      console.error('Vote error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => handleVote(1)}
        disabled={isLoading}
        className={cn(userVote === 1 && 'text-orange-500')}
      >
        <ArrowUp className="h-5 w-5" />
      </Button>
      <span className="text-sm font-semibold">{score}</span>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => handleVote(-1)}
        disabled={isLoading}
        className={cn(userVote === -1 && 'text-blue-500')}
      >
        <ArrowDown className="h-5 w-5" />
      </Button>
    </div>
  )
}
```

## File Structure

```
components/
├── ui/                          # shadcn/ui base components
│   ├── button.tsx
│   ├── card.tsx
│   ├── dialog.tsx
│   └── ...
├── features/                    # Feature-specific components
│   ├── claims/
│   │   ├── claim-card.tsx      # Display claim
│   │   ├── claim-form.tsx      # Create/edit claim
│   │   ├── claim-list.tsx      # List of claims
│   │   └── claim-filters.tsx   # Filter UI
│   ├── responses/
│   │   ├── response-card.tsx
│   │   ├── response-form.tsx
│   │   └── source-list.tsx
│   └── voting/
│       ├── vote-button.tsx
│       └── vote-count.tsx
└── layout/                      # Layout components
    ├── header.tsx
    ├── footer.tsx
    ├── sidebar.tsx
    └── nav.tsx
```

## Naming Conventions

### Files
- Components: `kebab-case.tsx` (e.g., `claim-card.tsx`)
- Utilities: `kebab-case.ts` (e.g., `format-date.ts`)
- Types: `types.ts` or inline with component

### Components
- PascalCase for component names
- Descriptive, not generic (e.g., `ClaimCard` not `Card`)
- Suffix with type if needed (e.g., `ClaimForm`, `ClaimList`)

### Props
- Interface name matches component + `Props`
- Use descriptive names
- Optional props have `?`
- Required props first, optional last

```typescript
interface ClaimCardProps {
  claim: ClaimWithDetails        // Required
  showActions?: boolean          // Optional
  onDelete?: (id: string) => void
  className?: string
}
```

## Component Patterns

### 1. Composition Pattern

Build complex components from simple ones:

```typescript
// components/features/claims/claim-card.tsx
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card'
import { VoteButton } from '@/components/features/voting/vote-button'
import { TagList } from '@/components/features/tags/tag-list'
import { UserAvatar } from '@/components/features/users/user-avatar'
import type { ClaimWithDetails } from '@/types'

interface ClaimCardProps {
  claim: ClaimWithDetails
}

export function ClaimCard({ claim }: ClaimCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row gap-4">
        <VoteButton
          votableType="claim"
          votableId={claim.id}
          initialScore={claim.score}
          initialUserVote={claim.user_vote}
        />
        <div className="flex-1">
          <h3 className="text-xl font-semibold">{claim.title}</h3>
          {claim.description && (
            <p className="mt-2 text-muted-foreground">{claim.description}</p>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <TagList tags={claim.tags} />
      </CardContent>
      <CardFooter className="justify-between">
        <UserAvatar user={claim.user} showReputation />
        <div className="text-sm text-muted-foreground">
          {claim.response_count} responses • {claim.comment_count} comments
        </div>
      </CardFooter>
    </Card>
  )
}
```

### 2. Form Pattern

Use React Hook Form + Zod for type-safe forms:

```typescript
// components/features/claims/claim-form.tsx
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { CONTENT_LIMITS } from '@/lib/constants'

const claimSchema = z.object({
  title: z
    .string()
    .min(CONTENT_LIMITS.CLAIM_TITLE_MIN, 'Title too short')
    .max(CONTENT_LIMITS.CLAIM_TITLE_MAX, 'Title too long'),
  description: z
    .string()
    .max(CONTENT_LIMITS.CLAIM_DESCRIPTION_MAX, 'Description too long')
    .optional(),
  tags: z
    .array(z.string())
    .min(1, 'At least one tag required')
    .max(CONTENT_LIMITS.MAX_TAGS, 'Too many tags'),
})

type ClaimFormData = z.infer<typeof claimSchema>

interface ClaimFormProps {
  onSubmit: (data: ClaimFormData) => Promise<void>
  defaultValues?: Partial<ClaimFormData>
}

export function ClaimForm({ onSubmit, defaultValues }: ClaimFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ClaimFormData>({
    resolver: zodResolver(claimSchema),
    defaultValues,
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Input
          {...register('title')}
          placeholder="Enter the religious claim..."
          disabled={isSubmitting}
        />
        {errors.title && (
          <p className="mt-1 text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div>
        <Textarea
          {...register('description')}
          placeholder="Where is this claim commonly used? (optional)"
          disabled={isSubmitting}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit Claim'}
      </Button>
    </form>
  )
}
```

### 3. Loading Pattern

Use Suspense boundaries with fallbacks:

```typescript
// app/claims/page.tsx
import { Suspense } from 'react'
import { ClaimList } from '@/components/features/claims/claim-list'
import { ClaimListSkeleton } from '@/components/features/claims/claim-list-skeleton'

export default function ClaimsPage() {
  return (
    <div className="container py-8">
      <h1 className="mb-8 text-3xl font-bold">Trending Claims</h1>
      <Suspense fallback={<ClaimListSkeleton />}>
        <ClaimList sort="trending" />
      </Suspense>
    </div>
  )
}
```

```typescript
// components/features/claims/claim-list-skeleton.tsx
import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export function ClaimListSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Card key={i}>
          <CardHeader>
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-4 w-1/2" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
```

### 4. Error Boundary Pattern

```typescript
// components/error-boundary.tsx
'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardContent } from '@/components/ui/card'

interface ErrorBoundaryProps {
  error: Error & { digest?: string }
  reset: () => void
}

export function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error('Error:', error)
  }, [error])

  return (
    <Card className="mx-auto max-w-lg">
      <CardHeader>
        <h2 className="text-xl font-semibold">Something went wrong</h2>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">
          {error.message || 'An unexpected error occurred'}
        </p>
        <Button onClick={reset}>Try again</Button>
      </CardContent>
    </Card>
  )
}
```

### 5. Modal Pattern

```typescript
// components/features/claims/claim-dialog.tsx
'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { ClaimForm } from './claim-form'

export function ClaimDialog() {
  const [open, setOpen] = useState(false)

  async function handleSubmit(data: ClaimFormData) {
    // Submit logic
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Submit Claim</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Submit a New Claim</DialogTitle>
        </DialogHeader>
        <ClaimForm onSubmit={handleSubmit} />
      </DialogContent>
    </Dialog>
  )
}
```

## Data Fetching Patterns

### Server Component Data Fetching

```typescript
// app/claims/[id]/page.tsx
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ClaimDetail } from '@/components/features/claims/claim-detail'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()
  
  const { data: claim } = await supabase
    .from('claims')
    .select('title, description')
    .eq('id', id)
    .single()

  return {
    title: claim?.title || 'Claim Not Found',
    description: claim?.description,
  }
}

export default async function ClaimPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()
  
  const { data: claim, error } = await supabase
    .from('claims')
    .select('*, user:users(*), tags(*), responses(*)')
    .eq('id', id)
    .single()

  if (error || !claim) notFound()

  return <ClaimDetail claim={claim} />
}
```

### Client Component Data Fetching

Use React Query for client-side data:

```typescript
// hooks/use-claims.ts
'use client'

import { useQuery } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import type { ClaimWithDetails } from '@/types'

export function useClaims(sort: 'trending' | 'new' | 'top' = 'trending') {
  return useQuery({
    queryKey: ['claims', sort],
    queryFn: async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('claims')
        .select('*, user:users(*), tags(*)')
        .eq('status', 'approved')
        .order('score', { ascending: false })

      if (error) throw error
      return data as ClaimWithDetails[]
    },
  })
}
```

## Styling Patterns

### Tailwind Utilities

```typescript
// Use cn() for conditional classes
import { cn } from '@/lib/utils'

<Button
  className={cn(
    'rounded-lg',
    isActive && 'bg-primary',
    isDisabled && 'opacity-50 cursor-not-allowed'
  )}
/>
```

### Responsive Design

```typescript
// Mobile-first approach
<div className="
  grid 
  grid-cols-1 
  gap-4 
  md:grid-cols-2 
  lg:grid-cols-3
">
  {items.map(item => <Card key={item.id} />)}
</div>
```

### Dark Mode

```typescript
// Use CSS variables for theme-aware colors
<div className="bg-background text-foreground">
  <h1 className="text-primary">Title</h1>
  <p className="text-muted-foreground">Description</p>
</div>
```

## Performance Patterns

### 1. Lazy Loading

```typescript
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(
  () => import('@/components/features/heavy-component'),
  { loading: () => <Skeleton /> }
)
```

### 2. Memoization

```typescript
'use client'

import { useMemo } from 'react'

export function ExpensiveList({ items }: { items: Item[] }) {
  const sortedItems = useMemo(
    () => items.sort((a, b) => b.score - a.score),
    [items]
  )

  return <>{sortedItems.map(item => <ItemCard key={item.id} item={item} />)}</>
}
```

### 3. Optimistic Updates

```typescript
'use client'

import { useOptimistic } from 'react'

export function VoteButton({ initialScore }: { initialScore: number }) {
  const [optimisticScore, setOptimisticScore] = useOptimistic(initialScore)

  async function handleVote(vote: number) {
    setOptimisticScore(optimisticScore + vote)
    await submitVote(vote)
  }

  return <span>{optimisticScore}</span>
}
```

## Testing Patterns

```typescript
// __tests__/components/claim-card.test.tsx
import { render, screen } from '@testing-library/react'
import { ClaimCard } from '@/components/features/claims/claim-card'

describe('ClaimCard', () => {
  it('renders claim title', () => {
    const claim = {
      id: '1',
      title: 'Test Claim',
      score: 100,
    }

    render(<ClaimCard claim={claim} />)
    expect(screen.getByText('Test Claim')).toBeInTheDocument()
  })
})
```

## Accessibility Patterns

```typescript
// Always include proper ARIA labels
<Button
  aria-label="Upvote claim"
  onClick={handleUpvote}
>
  <ArrowUp />
</Button>

// Use semantic HTML
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/claims">Claims</a></li>
  </ul>
</nav>

// Keyboard navigation
<div
  role="button"
  tabIndex={0}
  onKeyDown={(e) => e.key === 'Enter' && handleClick()}
  onClick={handleClick}
>
  Click me
</div>
```

## Anti-Patterns to Avoid

❌ **Don't use Client Components unnecessarily**
```typescript
// Bad - doesn't need 'use client'
'use client'
export function StaticCard({ title }: { title: string }) {
  return <div>{title}</div>
}
```

❌ **Don't fetch data in Client Components when Server Components can do it**
```typescript
// Bad
'use client'
export function ClaimList() {
  const [claims, setClaims] = useState([])
  useEffect(() => {
    fetch('/api/claims').then(r => r.json()).then(setClaims)
  }, [])
  // ...
}

// Good - use Server Component
export async function ClaimList() {
  const claims = await getClaims()
  // ...
}
```

❌ **Don't use inline styles**
```typescript
// Bad
<div style={{ marginTop: '20px', color: 'red' }}>

// Good
<div className="mt-5 text-destructive">
```

❌ **Don't ignore TypeScript errors**
```typescript
// Bad
// @ts-ignore
const result = dangerousFunction()

// Good - fix the type issue
const result: ExpectedType = dangerousFunction()
```

## Summary

- **Default to Server Components** - only use Client when needed
- **Compose small, focused components** - easier to test and maintain
- **Type everything** - leverage TypeScript fully
- **Use shadcn/ui** - consistent, accessible components
- **Performance matters** - lazy load, memoize, optimize
- **Accessibility first** - ARIA labels, semantic HTML, keyboard nav
- **Test critical paths** - unit tests for logic, integration for flows
