# Ultimate Facts - Project Standards

## Tech Stack
- **Next.js 16** (latest) - App Router
- **React** (latest) - Server Components by default
- **TypeScript** - Strict mode enabled
- **Tailwind CSS** + **shadcn/ui** - Component styling
- **Supabase** - Database, Auth, Storage
- **Groq** - Fast AI inference
- **z.ai** - AI capabilities
- **Vercel** - Hosting and deployment

## Code Standards

### TypeScript
- Use strict TypeScript mode
- Define proper types, avoid `any`
- Use interfaces for object shapes
- Use type for unions and primitives
- Export types alongside components

### React & Next.js
- Prefer Server Components by default
- Use Client Components only when needed (`'use client'`)
- Use App Router conventions (`app/` directory)
- Implement proper loading and error states
- Use Next.js Image component for images
- Implement proper metadata for SEO

### Component Structure
```typescript
// components/example-component.tsx
import { type ComponentProps } from 'react'

interface ExampleComponentProps {
  title: string
  description?: string
}

export function ExampleComponent({ title, description }: ExampleComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">{title}</h2>
      {description && <p className="text-muted-foreground">{description}</p>}
    </div>
  )
}
```

### Styling
- Use Tailwind utility classes
- Follow shadcn/ui patterns
- Use CSS variables for theming
- Maintain consistent spacing scale
- Ensure responsive design (mobile-first)

### File Naming
- Components: `kebab-case.tsx` (e.g., `user-profile.tsx`)
- Utilities: `kebab-case.ts` (e.g., `format-date.ts`)
- Types: `kebab-case.ts` or `types.ts`
- Constants: `UPPER_SNAKE_CASE` in `constants.ts`

### Folder Structure
```
app/                    # Next.js App Router
├── (auth)/            # Route groups
├── api/               # API routes
├── [dynamic]/         # Dynamic routes
components/            # React components
├── ui/               # shadcn/ui components
├── features/         # Feature-specific components
lib/                  # Utilities and helpers
├── supabase/         # Supabase client and queries
├── ai/               # AI integrations (Groq, z.ai)
types/                # TypeScript types
hooks/                # Custom React hooks
```

## Database (Supabase)

### Queries
- Use Supabase client for queries
- Implement Row Level Security (RLS)
- Use TypeScript types from Supabase
- Handle errors properly
- Use transactions for multi-step operations

### Example Query
```typescript
import { createClient } from '@/lib/supabase/server'

export async function getFactById(id: string) {
  const supabase = createClient()
  
  const { data, error } = await supabase
    .from('facts')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data
}
```

## AI Integration

### Groq
- Use for fast LLM inference
- Implement proper error handling
- Add rate limiting
- Cache responses when appropriate

### z.ai
- Follow z.ai best practices
- Handle streaming responses
- Implement fallbacks

## Security

### Environment Variables
- Never commit `.env` files
- Use Vercel for Supabase secrets
- Use Supabase Vault for API keys
- Use Edge Function secrets for functions

### Authentication
- Use Supabase Auth
- Implement proper session management
- Protect API routes
- Use RLS policies

## Performance

### Optimization
- Use Next.js Image optimization
- Implement proper caching strategies
- Use React Server Components
- Lazy load heavy components
- Optimize bundle size

### Monitoring
- Use Vercel Analytics
- Implement error tracking (Sentry)
- Monitor Core Web Vitals
- Track API performance

## Testing
- Write tests for critical paths
- Test edge cases
- Mock external services
- Use React Testing Library for components

## Git Workflow
- Use conventional commits
- Use Lefthook for git hooks
- Keep commits atomic and focused
- Write descriptive commit messages

## Deployment
- Deploy via Vercel
- Use preview deployments for PRs
- Test in preview before merging
- Monitor production deployments

## Open Source
- Repository: https://github.com/organicnz/ultimate-facts.git
- Welcome community contributions
- Follow contribution guidelines
- Maintain clear documentation
