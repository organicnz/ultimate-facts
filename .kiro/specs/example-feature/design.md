# Example Feature - Design Document

## Architecture Overview

### Component Structure
```
app/
├── (feature)/
│   ├── page.tsx              # Main page (Server Component)
│   ├── loading.tsx           # Loading state
│   └── error.tsx             # Error boundary
components/
├── features/
│   └── example/
│       ├── example-list.tsx      # Server Component
│       ├── example-form.tsx      # Client Component
│       └── example-card.tsx      # Presentational
lib/
├── supabase/
│   └── queries/
│       └── example.ts        # Database queries
└── ai/
    └── example-ai.ts         # AI integration
```

## Database Schema

### Tables
```sql
CREATE TABLE example_table (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  category TEXT,
  tags TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_example_user_id ON example_table(user_id);
CREATE INDEX idx_example_category ON example_table(category);
CREATE INDEX idx_example_created_at ON example_table(created_at DESC);

-- RLS Policies
ALTER TABLE example_table ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access"
ON example_table FOR SELECT
USING (true);

CREATE POLICY "Authenticated users can insert"
ON example_table FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own records"
ON example_table FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own records"
ON example_table FOR DELETE
USING (auth.uid() = user_id);
```

## API Endpoints

### GET /api/example
**Purpose**: Fetch all examples  
**Auth**: Optional  
**Query Params**:
- `limit` (number): Max results (default: 10)
- `page` (number): Page number (default: 1)
- `category` (string): Filter by category

**Response**:
```typescript
{
  data: Example[],
  pagination: {
    page: number,
    pageSize: number,
    total: number,
    totalPages: number
  }
}
```

### POST /api/example
**Purpose**: Create new example  
**Auth**: Required  
**Body**:
```typescript
{
  content: string,
  category?: string,
  tags?: string[]
}
```

**Response**:
```typescript
{
  data: Example
}
```

## Component Specifications

### ExampleList (Server Component)
```typescript
// components/features/example/example-list.tsx
import { createClient } from '@/lib/supabase/server'
import { ExampleCard } from './example-card'

export async function ExampleList() {
  const supabase = createClient()
  const { data: examples } = await supabase
    .from('example_table')
    .select('*')
    .order('created_at', { ascending: false })
  
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {examples?.map((example) => (
        <ExampleCard key={example.id} example={example} />
      ))}
    </div>
  )
}
```

### ExampleForm (Client Component)
```typescript
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  content: z.string().min(10).max(500),
  category: z.string().optional(),
  tags: z.array(z.string()).optional()
})

export function ExampleForm() {
  const form = useForm({
    resolver: zodResolver(schema)
  })
  
  // Implementation
}
```

## AI Integration

### Groq Integration
```typescript
// lib/ai/example-ai.ts
import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

export async function generateExample(prompt: string) {
  const completion = await groq.chat.completions.create({
    messages: [{ role: 'user', content: prompt }],
    model: 'mixtral-8x7b-32768',
    temperature: 0.7,
    max_tokens: 1024
  })
  
  return completion.choices[0]?.message?.content
}
```

## State Management

### Server State
- Use React Server Components for initial data
- Use Supabase real-time for live updates
- Cache with Next.js built-in caching

### Client State
- Use React hooks for local state
- Use Context for shared state (if needed)
- Use TanStack Query for server state (if needed)

## Error Handling

### Client-Side Errors
- Use error boundaries
- Show user-friendly messages
- Log to error tracking service

### Server-Side Errors
- Return proper HTTP status codes
- Log errors with context
- Don't expose sensitive information

## Testing Strategy

### Unit Tests
- Test utility functions
- Test form validation
- Test data transformations

### Integration Tests
- Test API endpoints
- Test database queries
- Test authentication flows

### E2E Tests
- Test critical user flows
- Test form submissions
- Test error scenarios

## Performance Optimization

### Frontend
- Use Server Components by default
- Lazy load heavy components
- Optimize images with Next.js Image
- Implement proper caching

### Backend
- Index database columns
- Use connection pooling
- Implement rate limiting
- Cache API responses

## Security Considerations

### Input Validation
- Validate all user inputs
- Sanitize data before storage
- Use Zod schemas

### Authentication
- Use Supabase Auth
- Implement proper session management
- Protect API routes

### Authorization
- Implement RLS policies
- Check permissions on server
- Never trust client-side checks

## Deployment Checklist

- [ ] Environment variables configured in Vercel
- [ ] Database migrations applied
- [ ] RLS policies enabled
- [ ] API keys stored in Supabase Vault
- [ ] Error tracking configured
- [ ] Analytics configured
- [ ] Performance monitoring enabled
- [ ] Tests passing
- [ ] Documentation updated

## Correctness Properties

### Property 1: Data Integrity
**Property**: All created records must have valid user_id and content  
**Test Strategy**: Property-based testing with random inputs  
**Validates**: Requirements 1.1, 1.3

### Property 2: Authorization
**Property**: Users can only modify their own records  
**Test Strategy**: Test with different user contexts  
**Validates**: Requirements 1.3

### Property 3: Performance
**Property**: API responses must complete within 500ms  
**Test Strategy**: Load testing with various data sizes  
**Validates**: Requirements 1.2

## Future Enhancements
- Feature ideas for future iterations
- Technical debt to address
- Performance improvements to consider
