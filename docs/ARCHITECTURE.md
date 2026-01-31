# Architecture

## System Overview

Ultimate Facts is a full-stack web application built on Next.js and Supabase, designed for high performance and scalability.

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Shadcn/ui** - Component library
- **React Query** - Data fetching and caching

### Backend
- **Supabase** - Backend-as-a-Service
  - PostgreSQL database
  - Row Level Security (RLS)
  - Real-time subscriptions
  - Authentication
  - Storage for images

### Deployment
- **Vercel** - Frontend hosting
- **Supabase Cloud** - Database and backend services

## Data Model

### Tables

#### `claims`
```sql
id              uuid PRIMARY KEY
title           text NOT NULL
description     text
created_at      timestamp
user_id         uuid REFERENCES users(id)
status          enum('pending', 'approved', 'flagged')
score           integer DEFAULT 0
view_count      integer DEFAULT 0
```

#### `responses`
```sql
id              uuid PRIMARY KEY
claim_id        uuid REFERENCES claims(id)
reality_check   text NOT NULL
punchline       text
created_at      timestamp
user_id         uuid REFERENCES users(id)
score           integer DEFAULT 0
is_accepted     boolean DEFAULT false
```

#### `sources`
```sql
id              uuid PRIMARY KEY
response_id     uuid REFERENCES responses(id)
url             text NOT NULL
source_type     enum('journal', 'book', 'government', 'academic', 'other')
title           text
```

#### `votes`
```sql
id              uuid PRIMARY KEY
votable_type    enum('claim', 'response', 'comment')
votable_id      uuid NOT NULL
user_id         uuid REFERENCES users(id)
vote            integer CHECK (vote IN (-1, 1))
created_at      timestamp
UNIQUE(votable_type, votable_id, user_id)
```

#### `comments`
```sql
id              uuid PRIMARY KEY
response_id     uuid REFERENCES responses(id)
user_id         uuid REFERENCES users(id)
content         text NOT NULL
score           integer DEFAULT 0
created_at      timestamp
parent_id       uuid REFERENCES comments(id)
```

#### `users`
```sql
id              uuid PRIMARY KEY
username        text UNIQUE NOT NULL
email           text UNIQUE NOT NULL
reputation      integer DEFAULT 0
role            enum('user', 'moderator', 'admin')
created_at      timestamp
avatar_url      text
```

#### `tags`
```sql
id              uuid PRIMARY KEY
name            text UNIQUE NOT NULL
slug            text UNIQUE NOT NULL
description     text
```

#### `claim_tags`
```sql
claim_id        uuid REFERENCES claims(id)
tag_id          uuid REFERENCES tags(id)
PRIMARY KEY (claim_id, tag_id)
```

## Scoring Algorithm

```typescript
score = (upvotes * 1.2) - downvotes + (comments * 0.3) + freshness_boost

freshness_boost = age < 24h ? 50 : age < 7d ? 20 : 0
```

High-reputation users (>1000) get 1.5x vote weight.

## Security

### Row Level Security (RLS)
- Users can only edit their own content
- Moderators can flag/remove content
- Admins have full access

### Rate Limiting
- 10 claims per day per user
- 50 responses per day per user
- 100 votes per hour per user

### Content Moderation
- Auto-mod filters for banned words
- Minimum source requirement (1 reputable source)
- Community flagging system
- Moderator review queue

## Performance Optimizations

- Server-side rendering for SEO
- Incremental Static Regeneration for popular claims
- Database indexes on score, created_at, user_id
- CDN caching for static assets
- Image optimization with Next.js Image

## Real-time Features

- Live vote counts (Supabase real-time)
- New claim notifications
- Comment threads update live

## API Routes

All API routes are in `src/app/api/`:

- `POST /api/claims` - Create claim
- `GET /api/claims` - List claims (with filters)
- `GET /api/claims/[id]` - Get claim details
- `POST /api/responses` - Create response
- `POST /api/votes` - Cast vote
- `POST /api/comments` - Add comment
- `GET /api/leaderboard` - Get top claims

## Deployment Architecture

```
User → Vercel Edge Network → Next.js App → Supabase
                                        ↓
                                   PostgreSQL
```

## Monitoring

- Vercel Analytics for performance
- Supabase Dashboard for database metrics
- Error tracking with Sentry (optional)
