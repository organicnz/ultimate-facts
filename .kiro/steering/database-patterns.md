---
inclusion: fileMatch
fileMatchPattern: '**/lib/supabase/**/*'
---

# Database Patterns with Supabase

## Client Creation

### Server Components
```typescript
// lib/supabase/server.ts
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export function createClient() {
  const cookieStore = cookies()
  
  return createServerClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        }
      }
    }
  )
}
```

### Client Components
```typescript
// lib/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  )
}
```

## Query Patterns

### Basic CRUD Operations
```typescript
// lib/supabase/queries/facts.ts
import { createClient } from '@/lib/supabase/server'
import type { Database } from '@/types/supabase'

type Fact = Database['public']['Tables']['facts']['Row']
type FactInsert = Database['public']['Tables']['facts']['Insert']
type FactUpdate = Database['public']['Tables']['facts']['Update']

// Read
export async function getAllFacts(): Promise<Fact[]> {
  const supabase = createClient()
  
  const { data, error } = await supabase
    .from('facts')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}

export async function getFactById(id: string): Promise<Fact> {
  const supabase = createClient()
  
  const { data, error } = await supabase
    .from('facts')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data
}

// Create
export async function createFact(fact: FactInsert): Promise<Fact> {
  const supabase = createClient()
  
  const { data, error } = await supabase
    .from('facts')
    .insert(fact)
    .select()
    .single()
  
  if (error) throw error
  return data
}

// Update
export async function updateFact(id: string, updates: FactUpdate): Promise<Fact> {
  const supabase = createClient()
  
  const { data, error } = await supabase
    .from('facts')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data
}

// Delete
export async function deleteFact(id: string): Promise<void> {
  const supabase = createClient()
  
  const { error } = await supabase
    .from('facts')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}
```

### Advanced Queries
```typescript
// Filtering and pagination
export async function getFactsByCategory(
  category: string,
  page: number = 1,
  pageSize: number = 10
) {
  const supabase = createClient()
  const from = (page - 1) * pageSize
  const to = from + pageSize - 1
  
  const { data, error, count } = await supabase
    .from('facts')
    .select('*', { count: 'exact' })
    .eq('category', category)
    .range(from, to)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  
  return {
    data,
    pagination: {
      page,
      pageSize,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / pageSize)
    }
  }
}

// Full-text search
export async function searchFacts(query: string) {
  const supabase = createClient()
  
  const { data, error } = await supabase
    .from('facts')
    .select('*')
    .textSearch('content', query)
  
  if (error) throw error
  return data
}

// Joins
export async function getFactsWithAuthor() {
  const supabase = createClient()
  
  const { data, error } = await supabase
    .from('facts')
    .select(`
      *,
      author:profiles(id, username, avatar_url)
    `)
  
  if (error) throw error
  return data
}
```

## Row Level Security (RLS)

### Example Policies
```sql
-- Enable RLS
ALTER TABLE facts ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Facts are viewable by everyone"
ON facts FOR SELECT
USING (true);

-- Authenticated users can insert
CREATE POLICY "Authenticated users can create facts"
ON facts FOR INSERT
WITH CHECK (auth.uid() IS NOT NULL);

-- Users can update their own facts
CREATE POLICY "Users can update their own facts"
ON facts FOR UPDATE
USING (auth.uid() = user_id);

-- Users can delete their own facts
CREATE POLICY "Users can delete their own facts"
ON facts FOR DELETE
USING (auth.uid() = user_id);
```

## Real-time Subscriptions

### Subscribe to Changes
```typescript
'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Fact } from '@/types/supabase'

export function useRealtimeFacts() {
  const [facts, setFacts] = useState<Fact[]>([])
  const supabase = createClient()
  
  useEffect(() => {
    // Initial fetch
    supabase
      .from('facts')
      .select('*')
      .then(({ data }) => data && setFacts(data))
    
    // Subscribe to changes
    const channel = supabase
      .channel('facts-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'facts' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setFacts((prev) => [payload.new as Fact, ...prev])
          } else if (payload.eventType === 'UPDATE') {
            setFacts((prev) =>
              prev.map((fact) =>
                fact.id === payload.new.id ? (payload.new as Fact) : fact
              )
            )
          } else if (payload.eventType === 'DELETE') {
            setFacts((prev) =>
              prev.filter((fact) => fact.id !== payload.old.id)
            )
          }
        }
      )
      .subscribe()
    
    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase])
  
  return facts
}
```

## Transactions

### Using Transactions
```typescript
export async function transferCredits(
  fromUserId: string,
  toUserId: string,
  amount: number
) {
  const supabase = createClient()
  
  const { error } = await supabase.rpc('transfer_credits', {
    from_user_id: fromUserId,
    to_user_id: toUserId,
    amount
  })
  
  if (error) throw error
}

// SQL function for transaction
/*
CREATE OR REPLACE FUNCTION transfer_credits(
  from_user_id UUID,
  to_user_id UUID,
  amount INTEGER
)
RETURNS void AS $$
BEGIN
  UPDATE profiles
  SET credits = credits - amount
  WHERE id = from_user_id AND credits >= amount;
  
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Insufficient credits';
  END IF;
  
  UPDATE profiles
  SET credits = credits + amount
  WHERE id = to_user_id;
END;
$$ LANGUAGE plpgsql;
*/
```

## Storage

### File Upload
```typescript
export async function uploadFile(
  bucket: string,
  path: string,
  file: File
) {
  const supabase = createClient()
  
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false
    })
  
  if (error) throw error
  return data
}

export async function getPublicUrl(bucket: string, path: string) {
  const supabase = createClient()
  
  const { data } = supabase.storage
    .from(bucket)
    .getPublicUrl(path)
  
  return data.publicUrl
}
```

## Type Generation

### Generate TypeScript Types
```bash
# Install Supabase CLI
npm install -g supabase

# Generate types
supabase gen types typescript --project-id YOUR_PROJECT_ID > types/supabase.ts
```

### Use Generated Types
```typescript
import type { Database } from '@/types/supabase'

type Fact = Database['public']['Tables']['facts']['Row']
type FactInsert = Database['public']['Tables']['facts']['Insert']
type FactUpdate = Database['public']['Tables']['facts']['Update']
```

## Best Practices

1. **Always use RLS** - Secure your data at the database level
2. **Type everything** - Use generated types from Supabase
3. **Handle errors** - Always check for errors in responses
4. **Use transactions** - For multi-step operations
5. **Optimize queries** - Select only needed columns
6. **Index properly** - Add indexes for frequently queried columns
7. **Use connection pooling** - For production workloads
8. **Cache when possible** - Use React Query or SWR
9. **Validate input** - Before database operations
10. **Monitor performance** - Use Supabase dashboard
