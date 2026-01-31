---
inclusion: fileMatch
fileMatchPattern: '**/components/**/*'
---

# Component Development Patterns

## Component Types

### Server Components (Default)
```typescript
// components/fact-list.tsx
import { createClient } from '@/lib/supabase/server'
import { FactCard } from './fact-card'

export async function FactList() {
  const supabase = createClient()
  const { data: facts } = await supabase
    .from('facts')
    .select('*')
    .order('created_at', { ascending: false })
  
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {facts?.map((fact) => (
        <FactCard key={fact.id} fact={fact} />
      ))}
    </div>
  )
}
```

### Client Components
```typescript
'use client'

// components/fact-form.tsx
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface FactFormProps {
  onSubmit: (content: string) => Promise<void>
}

export function FactForm({ onSubmit }: FactFormProps) {
  const [content, setContent] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      await onSubmit(content)
      setContent('')
    } finally {
      setIsLoading(false)
    }
  }
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Enter a fact..."
        required
      />
      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Submitting...' : 'Submit'}
      </Button>
    </form>
  )
}
```

## shadcn/ui Integration

### Using shadcn Components
```typescript
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function FactCard({ fact }: { fact: Fact }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Fact #{fact.id}</span>
          <Badge>{fact.category}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{fact.content}</p>
        <Button variant="outline" size="sm" className="mt-4">
          Learn More
        </Button>
      </CardContent>
    </Card>
  )
}
```

## Form Handling

### React Hook Form + Zod
```typescript
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const factSchema = z.object({
  content: z.string().min(10, 'Content must be at least 10 characters'),
  category: z.string().min(1, 'Category is required'),
  tags: z.array(z.string()).optional()
})

type FactFormValues = z.infer<typeof factSchema>

export function FactForm() {
  const form = useForm<FactFormValues>({
    resolver: zodResolver(factSchema),
    defaultValues: {
      content: '',
      category: '',
      tags: []
    }
  })
  
  async function onSubmit(values: FactFormValues) {
    const response = await fetch('/api/facts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values)
    })
    
    if (response.ok) {
      form.reset()
    }
  }
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Content</FormLabel>
              <FormControl>
                <Input placeholder="Enter fact content..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <FormControl>
                <Input placeholder="Category..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Submitting...' : 'Submit'}
        </Button>
      </form>
    </Form>
  )
}
```

## Loading States

### Suspense Boundaries
```typescript
import { Suspense } from 'react'
import { FactList } from '@/components/fact-list'
import { FactListSkeleton } from '@/components/fact-list-skeleton'

export default function FactsPage() {
  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Facts</h1>
      <Suspense fallback={<FactListSkeleton />}>
        <FactList />
      </Suspense>
    </div>
  )
}
```

### Skeleton Components
```typescript
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export function FactListSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i}>
          <CardHeader>
            <Skeleton className="h-6 w-3/4" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-5/6" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
```

## Error Handling

### Error Boundaries
```typescript
'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])
  
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
      <h2 className="text-2xl font-bold">Something went wrong!</h2>
      <p className="text-muted-foreground">{error.message}</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  )
}
```

## Custom Hooks

### Data Fetching Hook
```typescript
'use client'

import { useEffect, useState } from 'react'

export function useFacts() {
  const [facts, setFacts] = useState<Fact[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  
  useEffect(() => {
    fetch('/api/facts')
      .then((res) => res.json())
      .then((data) => setFacts(data.data))
      .catch(setError)
      .finally(() => setIsLoading(false))
  }, [])
  
  return { facts, isLoading, error }
}
```

## Responsive Design

### Mobile-First Approach
```typescript
export function ResponsiveGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {children}
    </div>
  )
}
```

## Accessibility

### Semantic HTML and ARIA
```typescript
export function AccessibleButton({ onClick, children }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-primary text-primary-foreground rounded-md"
      aria-label="Submit form"
      type="button"
    >
      {children}
    </button>
  )
}
```

## Best Practices

1. **Use Server Components by default** - Only use 'use client' when needed
2. **Colocate related components** - Keep components near where they're used
3. **Extract reusable logic** - Create custom hooks
4. **Type all props** - Use TypeScript interfaces
5. **Handle loading states** - Use Suspense and skeletons
6. **Handle errors gracefully** - Use error boundaries
7. **Make components accessible** - Use semantic HTML and ARIA
8. **Keep components small** - Single responsibility principle
9. **Use composition** - Prefer composition over props drilling
10. **Test components** - Write tests for critical components
