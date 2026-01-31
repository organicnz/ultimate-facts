# Fact Generation Feature - Design

## Architecture Overview

### Component Structure
```
app/
├── generate/
│   └── page.tsx                    # Main generation page
components/
├── features/
│   └── fact-generation/
│       ├── fact-generator.tsx      # Main generator component (Client)
│       ├── fact-display.tsx        # Display generated fact
│       ├── topic-input.tsx         # Topic input field
│       ├── category-select.tsx     # Category selector
│       └── save-fact-button.tsx    # Save functionality
lib/
├── ai/
│   └── groq.ts                     # Groq client and utilities
├── supabase/
│   └── queries/
│       └── facts.ts                # Database queries
└── utils/
    └── rate-limit.ts               # Rate limiting logic
```

## Component Design

### 1. FactGenerator (Client Component)
Main orchestrator component that manages state and user interactions.

```typescript
'use client'

interface FactGeneratorProps {
  userId?: string
}

export function FactGenerator({ userId }: FactGeneratorProps) {
  const [topic, setTopic] = useState('')
  const [category, setCategory] = useState('General')
  const [fact, setFact] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const handleGenerate = async () => {
    // Generation logic
  }
  
  return (
    <div className="space-y-6">
      <TopicInput value={topic} onChange={setTopic} />
      <CategorySelect value={category} onChange={setCategory} />
      <Button onClick={handleGenerate} disabled={isLoading}>
        {isLoading ? 'Generating...' : 'Generate Fact'}
      </Button>
      {fact && (
        <>
          <FactDisplay content={fact} />
          <div className="flex gap-2">
            <SaveFactButton fact={fact} userId={userId} />
            <Button variant="outline" onClick={handleGenerate}>
              Regenerate
            </Button>
          </div>
        </>
      )}
      {error && <ErrorMessage message={error} />}
    </div>
  )
}
```

### 2. API Route Design

#### POST /api/facts/generate
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { generateFact } from '@/lib/ai/groq'
import { checkRateLimit } from '@/lib/utils/rate-limit'
import { z } from 'zod'

const GenerateSchema = z.object({
  topic: z.string().min(3).max(100),
  category: z.string().optional()
})

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.ip ?? '127.0.0.1'
    const rateLimitResult = await checkRateLimit(ip)
    
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded' },
        { status: 429 }
      )
    }
    
    // Validate input
    const body = await request.json()
    const { topic, category } = GenerateSchema.parse(body)
    
    // Generate fact using Groq
    const fact = await generateFact(topic, category)
    
    return NextResponse.json({ data: fact })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: 'Failed to generate fact' },
      { status: 500 }
    )
  }
}
```

### 3. Groq Integration

```typescript
// lib/ai/groq.ts
import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

export async function generateFact(
  topic: string,
  category: string = 'General'
): Promise<string> {
  const prompt = `Generate an interesting and accurate fact about ${topic} in the ${category} category. 
The fact should be:
- Concise (1-2 sentences)
- Verifiable and accurate
- Engaging and interesting
- Appropriate for all audiences

Just provide the fact, no additional commentary.`

  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: 'You are a knowledgeable fact generator that provides accurate, interesting facts.'
      },
      {
        role: 'user',
        content: prompt
      }
    ],
    model: 'mixtral-8x7b-32768',
    temperature: 0.7,
    max_tokens: 200
  })
  
  const fact = completion.choices[0]?.message?.content?.trim()
  
  if (!fact) {
    throw new Error('Failed to generate fact')
  }
  
  return fact
}
```

### 4. Rate Limiting

```typescript
// lib/utils/rate-limit.ts
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const redis = Redis.fromEnv()

// Anonymous users: 5 per hour
const anonymousLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, '1 h'),
  prefix: 'ratelimit:anon'
})

// Authenticated users: 50 per hour
const authenticatedLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(50, '1 h'),
  prefix: 'ratelimit:auth'
})

export async function checkRateLimit(
  identifier: string,
  isAuthenticated: boolean = false
) {
  const limiter = isAuthenticated ? authenticatedLimiter : anonymousLimiter
  return await limiter.limit(identifier)
}
```

### 5. Database Schema

```sql
-- facts table
CREATE TABLE facts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  content TEXT NOT NULL,
  topic VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  user_id UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Prevent duplicate facts
  CONSTRAINT unique_user_fact UNIQUE(user_id, content)
);

-- Indexes
CREATE INDEX idx_facts_user_id ON facts(user_id);
CREATE INDEX idx_facts_category ON facts(category);
CREATE INDEX idx_facts_created_at ON facts(created_at DESC);

-- RLS Policies
ALTER TABLE facts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own facts"
  ON facts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own facts"
  ON facts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own facts"
  ON facts FOR DELETE
  USING (auth.uid() = user_id);
```

## UI/UX Design

### Layout
```
┌─────────────────────────────────────┐
│  Generate a Fact                    │
├─────────────────────────────────────┤
│  Topic: [________________]          │
│  Category: [General ▼]              │
│  [Generate Fact]                    │
├─────────────────────────────────────┤
│  Generated Fact:                    │
│  ┌───────────────────────────────┐ │
│  │ Your interesting fact appears │ │
│  │ here after generation...      │ │
│  └───────────────────────────────┘ │
│  [💾 Save] [🔄 Regenerate]         │
└─────────────────────────────────────┘
```

### States
1. **Initial**: Empty form, ready for input
2. **Loading**: Spinner/skeleton while generating
3. **Success**: Fact displayed with save/regenerate options
4. **Error**: Error message with retry option
5. **Rate Limited**: Clear message about limit and reset time

## Correctness Properties

### Property 1: Valid Input Handling
**Validates: Requirements 1.1, 1.2**
- For all valid topics (3-100 chars), the system should accept and process them
- For all invalid topics, the system should reject with appropriate error

### Property 2: Rate Limit Enforcement
**Validates: Requirements 5.1, 5.2**
- Anonymous users cannot exceed 5 requests per hour
- Authenticated users cannot exceed 50 requests per hour
- Rate limits reset after time window

### Property 3: Fact Uniqueness
**Validates: Requirements 3.5**
- A user cannot save the same fact content twice
- Database constraint prevents duplicate entries

### Property 4: Authentication Requirements
**Validates: Requirements 3.1**
- Only authenticated users can save facts
- Unauthenticated users can generate but not save

## Testing Strategy

### Unit Tests
- Test Groq client wrapper
- Test rate limiting logic
- Test input validation
- Test database queries

### Integration Tests
- Test API endpoint with valid/invalid inputs
- Test rate limiting across multiple requests
- Test authentication flow
- Test database operations

### Property-Based Tests
- Generate random valid topics and verify successful generation
- Generate random invalid inputs and verify rejection
- Test rate limiting with random request patterns

## Performance Considerations

### Optimization
- Cache category list (static data)
- Debounce topic input
- Optimistic UI updates for saving
- Connection pooling for database

### Monitoring
- Track generation success rate
- Monitor API response times
- Alert on high error rates
- Track rate limit hits

## Security Considerations

### Input Sanitization
- Validate topic length and content
- Prevent prompt injection attacks
- Sanitize before database storage

### API Security
- Rate limiting per IP and user
- CORS configuration
- Authentication checks
- Input validation with Zod

## Deployment Checklist

- [ ] Groq API key in Supabase Vault
- [ ] Rate limiting configured (Upstash Redis)
- [ ] Database migrations applied
- [ ] RLS policies enabled
- [ ] Environment variables set in Vercel
- [ ] Error tracking configured (Sentry)
- [ ] Performance monitoring enabled
- [ ] API endpoints tested in production
