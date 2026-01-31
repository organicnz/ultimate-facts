# Performance Optimization Guide

## Overview

Ultimate Facts is optimized for Core Web Vitals and fast user experience through strategic use of Next.js 16 features.

## Key Optimizations

### 1. React Server Components (RSC)

**Default to Server Components:**
- Zero JavaScript sent to client
- Direct database access
- Automatic code splitting

```typescript
// Server Component (default)
export async function ClaimList() {
  const claims = await getClaims() // Direct DB query
  return <div>{claims.map(...)}</div>
}
```

### 2. React Cache for Deduplication

Prevents duplicate queries in a single request:

```typescript
import { cache } from 'react'

export const getClaims = cache(async (sort: string) => {
  // This query is deduplicated across the request
  return await supabase.from('claims').select()
})
```

### 3. Parallel Data Fetching

```typescript
// Bad: Sequential (slow)
const claim = await getClaimById(id)
const responses = await getResponsesByClaimId(id)

// Good: Parallel (fast)
const [claim, responses] = await Promise.all([
  getClaimById(id),
  getResponsesByClaimId(id),
])
```

### 4. Streaming with Suspense

```typescript
<Suspense fallback={<Skeleton />}>
  <ClaimList /> {/* Streams when ready */}
</Suspense>
```

### 5. Incremental Static Regeneration (ISR)

```typescript
// Revalidate every hour
export const revalidate = 3600

export default async function Page() {
  const claims = await getClaims()
  return <ClaimList claims={claims} />
}
```

### 6. Image Optimization

```typescript
import Image from 'next/image'

<Image
  src="/avatar.jpg"
  alt="User"
  width={40}
  height={40}
  loading="lazy"
/>
```

### 7. Font Optimization

```typescript
import { Inter } from 'next/font/google'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap', // Prevent layout shift
})
```

### 8. Database Indexing

```sql
-- Critical indexes
CREATE INDEX idx_claims_score ON claims(score DESC);
CREATE INDEX idx_claims_created_at ON claims(created_at DESC);
CREATE INDEX idx_responses_claim_id ON responses(claim_id);
CREATE INDEX idx_votes_votable ON votes(votable_type, votable_id);
```

### 9. Query Optimization

```typescript
// Bad: N+1 queries
const claims = await getClaims()
for (const claim of claims) {
  const user = await getUser(claim.user_id) // N queries!
}

// Good: Single query with join
const claims = await supabase
  .from('claims')
  .select('*, user:users(*)')
```

### 10. Client-Side Caching

```typescript
// React Query with stale-while-revalidate
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      cacheTime: 5 * 60 * 1000, // 5 minutes
    },
  },
})
```

## Performance Budgets

### Core Web Vitals Targets

- **LCP (Largest Contentful Paint):** < 2.5s
- **FID (First Input Delay):** < 100ms
- **CLS (Cumulative Layout Shift):** < 0.1

### Bundle Size Targets

- **First Load JS:** < 100KB
- **Route JS:** < 50KB per route
- **Total Page Weight:** < 500KB

## Monitoring

### Vercel Analytics

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### Performance Metrics

```typescript
// lib/analytics.ts
export function reportWebVitals(metric: NextWebVitalsMetric) {
  console.log(metric)
  // Send to analytics service
}
```

## Optimization Checklist

### Build Time
- [ ] Enable Turbopack for faster builds
- [ ] Use SWC for minification
- [ ] Enable experimental features

### Runtime
- [ ] Use Server Components by default
- [ ] Implement React cache for queries
- [ ] Add Suspense boundaries
- [ ] Lazy load heavy components

### Database
- [ ] Add indexes on frequently queried columns
- [ ] Use connection pooling
- [ ] Implement query result caching
- [ ] Optimize N+1 queries

### Assets
- [ ] Optimize images (WebP, AVIF)
- [ ] Use Next.js Image component
- [ ] Implement lazy loading
- [ ] Enable CDN caching

### Network
- [ ] Enable HTTP/2
- [ ] Use compression (gzip/brotli)
- [ ] Implement service worker
- [ ] Add resource hints

## Advanced Patterns

### 1. Partial Prerendering (PPR)

```typescript
// next.config.js
module.exports = {
  experimental: {
    ppr: true,
  },
}
```

### 2. Server Actions for Mutations

```typescript
'use server'

export async function createClaim(formData: FormData) {
  // Runs on server, no API route needed
  const result = await supabase.from('claims').insert(...)
  revalidatePath('/claims')
  return result
}
```

### 3. Optimistic Updates

```typescript
'use client'

import { useOptimistic } from 'react'

export function VoteButton({ initialScore }) {
  const [optimisticScore, setOptimisticScore] = useOptimistic(initialScore)
  
  async function handleVote(vote: number) {
    setOptimisticScore(optimisticScore + vote) // Instant UI update
    await submitVote(vote) // Actual mutation
  }
  
  return <span>{optimisticScore}</span>
}
```

### 4. Route Prefetching

```typescript
import Link from 'next/link'

// Automatically prefetches on hover
<Link href="/claims/123" prefetch={true}>
  View Claim
</Link>
```

### 5. Dynamic Imports

```typescript
import dynamic from 'next/dynamic'

const HeavyChart = dynamic(() => import('./heavy-chart'), {
  loading: () => <Skeleton />,
  ssr: false, // Client-only
})
```

## Performance Testing

### Lighthouse CI

```yaml
# .github/workflows/lighthouse.yml
name: Lighthouse CI
on: [push]
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm ci && npm run build
      - run: npx @lhci/cli@0.12.x autorun
```

### Load Testing

```bash
# Using k6
k6 run load-test.js
```

## Common Issues

### Issue: Slow Initial Load
**Solution:** Implement ISR, optimize bundle size, use code splitting

### Issue: High Time to Interactive
**Solution:** Reduce JavaScript, use Server Components, lazy load

### Issue: Layout Shift
**Solution:** Reserve space for dynamic content, use skeleton loaders

### Issue: Slow Database Queries
**Solution:** Add indexes, optimize joins, implement caching

## Resources

- [Next.js Performance](https://nextjs.org/docs/app/building-your-application/optimizing)
- [Web Vitals](https://web.dev/vitals/)
- [React Performance](https://react.dev/learn/render-and-commit)
- [Supabase Performance](https://supabase.com/docs/guides/database/performance)
