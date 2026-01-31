---
inclusion: fileMatch
fileMatchPattern: '**/api/**/*'
---

# API Development Patterns

## Next.js API Routes

### Route Handler Structure
```typescript
// app/api/facts/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = createClient()
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get('limit') || '10'
    
    const { data, error } = await supabase
      .from('facts')
      .select('*')
      .limit(parseInt(limit))
    
    if (error) throw error
    
    return NextResponse.json({ data }, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch facts' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    const body = await request.json()
    
    // Validate input
    if (!body.content) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      )
    }
    
    const { data, error } = await supabase
      .from('facts')
      .insert(body)
      .select()
      .single()
    
    if (error) throw error
    
    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create fact' },
      { status: 500 }
    )
  }
}
```

## Authentication

### Protected Routes
```typescript
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabase = createClient()
  
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }
  
  // Continue with authenticated logic
}
```

## AI Integration Routes

### Groq Integration
```typescript
// app/api/ai/generate/route.ts
import { NextRequest, NextResponse } from 'next/server'
import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json()
    
    const completion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'mixtral-8x7b-32768',
      temperature: 0.7,
      max_tokens: 1024
    })
    
    return NextResponse.json({
      data: completion.choices[0]?.message?.content
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'AI generation failed' },
      { status: 500 }
    )
  }
}
```

### Streaming Responses
```typescript
export async function POST(request: NextRequest) {
  const { prompt } = await request.json()
  
  const stream = await groq.chat.completions.create({
    messages: [{ role: 'user', content: prompt }],
    model: 'mixtral-8x7b-32768',
    stream: true
  })
  
  const encoder = new TextEncoder()
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const text = chunk.choices[0]?.delta?.content || ''
        controller.enqueue(encoder.encode(text))
      }
      controller.close()
    }
  })
  
  return new Response(readable, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    }
  })
}
```

## Error Handling

### Standard Error Response
```typescript
interface ErrorResponse {
  error: string
  details?: string
  code?: string
}

function handleError(error: unknown): NextResponse<ErrorResponse> {
  console.error('API Error:', error)
  
  if (error instanceof Error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
  
  return NextResponse.json(
    { error: 'Internal server error' },
    { status: 500 }
  )
}
```

## Rate Limiting

### Basic Rate Limiting
```typescript
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '10 s')
})

export async function POST(request: NextRequest) {
  const ip = request.ip ?? '127.0.0.1'
  const { success } = await ratelimit.limit(ip)
  
  if (!success) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429 }
    )
  }
  
  // Continue with request
}
```

## Validation

### Input Validation with Zod
```typescript
import { z } from 'zod'

const FactSchema = z.object({
  content: z.string().min(10).max(500),
  category: z.string().optional(),
  tags: z.array(z.string()).optional()
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = FactSchema.parse(body)
    
    // Use validated data
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }
    throw error
  }
}
```

## CORS Headers

### Enable CORS
```typescript
export async function GET(request: NextRequest) {
  const response = NextResponse.json({ data: 'example' })
  
  response.headers.set('Access-Control-Allow-Origin', '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  
  return response
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    }
  })
}
```

## Best Practices

1. **Always validate input** - Use Zod or similar
2. **Handle errors gracefully** - Return proper status codes
3. **Implement authentication** - Protect sensitive routes
4. **Add rate limiting** - Prevent abuse
5. **Use TypeScript** - Type all requests/responses
6. **Log errors** - Use proper logging (not just console.log)
7. **Return consistent responses** - Standard format for success/error
8. **Set proper headers** - CORS, caching, content-type
9. **Optimize performance** - Cache when possible
10. **Document endpoints** - Add comments or OpenAPI specs
