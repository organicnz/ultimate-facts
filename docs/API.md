# API Documentation

## Base URL
```
Development: http://localhost:3000/api
Production: https://ultimatefacts.com/api
```

## Authentication

All authenticated endpoints require a valid Supabase JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Endpoints

### Claims

#### List Claims
```http
GET /api/claims
```

**Query Parameters:**
- `sort` - `trending` | `new` | `top` | `controversial` (default: `trending`)
- `tag` - Filter by tag slug
- `limit` - Number of results (default: 20, max: 100)
- `offset` - Pagination offset

**Response:**
```json
{
  "claims": [
    {
      "id": "uuid",
      "title": "Prayer heals the sick",
      "description": "Commonly used to justify faith healing",
      "score": 14200,
      "response_count": 12,
      "comment_count": 612,
      "created_at": "2024-01-15T10:30:00Z",
      "user": {
        "id": "uuid",
        "username": "skeptic123",
        "reputation": 1250
      },
      "tags": ["Christianity", "Miracles", "Medicine"],
      "top_response": {
        "id": "uuid",
        "reality_check": "Large clinical trials show...",
        "punchline": "Turns out recovery prefers medicine.",
        "score": 8500,
        "source_count": 3
      }
    }
  ],
  "total": 150,
  "has_more": true
}
```

#### Get Claim
```http
GET /api/claims/:id
```

**Response:**
```json
{
  "id": "uuid",
  "title": "Prayer heals the sick",
  "description": "Commonly used to justify faith healing",
  "score": 14200,
  "view_count": 45000,
  "created_at": "2024-01-15T10:30:00Z",
  "user": {
    "id": "uuid",
    "username": "skeptic123",
    "reputation": 1250,
    "avatar_url": "https://..."
  },
  "tags": ["Christianity", "Miracles", "Medicine"],
  "responses": [...],
  "user_vote": 1
}
```

#### Create Claim
```http
POST /api/claims
```

**Authentication:** Required

**Body:**
```json
{
  "title": "Prayer heals the sick",
  "description": "Commonly used to justify faith healing",
  "tags": ["Christianity", "Miracles", "Medicine"]
}
```

**Response:**
```json
{
  "id": "uuid",
  "title": "Prayer heals the sick",
  "status": "pending",
  "created_at": "2024-01-15T10:30:00Z"
}
```

**Validation:**
- Title: 10-200 characters
- Description: Optional, max 1000 characters
- Tags: 1-5 tags required
- Rate limit: 10 claims per day

---

### Responses

#### Create Response
```http
POST /api/responses
```

**Authentication:** Required

**Body:**
```json
{
  "claim_id": "uuid",
  "reality_check": "Large clinical trials show no measurable benefit...",
  "punchline": "Turns out recovery prefers medicine.",
  "sources": [
    {
      "url": "https://www.ahajournals.org/...",
      "title": "STEP Trial Results",
      "source_type": "journal"
    }
  ]
}
```

**Response:**
```json
{
  "id": "uuid",
  "claim_id": "uuid",
  "reality_check": "...",
  "punchline": "...",
  "score": 0,
  "created_at": "2024-01-15T10:30:00Z",
  "sources": [...]
}
```

**Validation:**
- Reality check: 50-2000 characters
- Punchline: Optional, max 200 characters
- Sources: Minimum 1 required
- Rate limit: 50 responses per day

#### Get Response
```http
GET /api/responses/:id
```

**Response:**
```json
{
  "id": "uuid",
  "claim_id": "uuid",
  "reality_check": "...",
  "punchline": "...",
  "score": 8500,
  "is_accepted": true,
  "created_at": "2024-01-15T10:30:00Z",
  "user": {...},
  "sources": [...],
  "comments": [...],
  "user_vote": 1
}
```

---

### Votes

#### Cast Vote
```http
POST /api/votes
```

**Authentication:** Required

**Body:**
```json
{
  "votable_type": "claim" | "response" | "comment",
  "votable_id": "uuid",
  "vote": 1 | -1
}
```

**Response:**
```json
{
  "success": true,
  "new_score": 14201,
  "user_vote": 1
}
```

**Rules:**
- One vote per user per item
- Changing vote updates the score
- Rate limit: 100 votes per hour
- High reputation users (>1000) get 1.5x weight

---

### Comments

#### Create Comment
```http
POST /api/comments
```

**Authentication:** Required

**Body:**
```json
{
  "response_id": "uuid",
  "content": "Great point! Here's an additional source...",
  "parent_id": "uuid" // Optional, for replies
}
```

**Response:**
```json
{
  "id": "uuid",
  "response_id": "uuid",
  "content": "...",
  "score": 0,
  "created_at": "2024-01-15T10:30:00Z",
  "user": {...}
}
```

**Validation:**
- Content: 10-2000 characters
- Rate limit: 100 comments per hour

#### List Comments
```http
GET /api/comments?response_id=uuid
```

**Response:**
```json
{
  "comments": [
    {
      "id": "uuid",
      "content": "...",
      "score": 45,
      "created_at": "2024-01-15T10:30:00Z",
      "user": {...},
      "replies": [...]
    }
  ]
}
```

---

### Leaderboard

#### Get Leaderboard
```http
GET /api/leaderboard
```

**Query Parameters:**
- `type` - `trending` | `all-time` | `controversial` (default: `trending`)
- `timeframe` - `day` | `week` | `month` | `year` | `all` (default: `week`)
- `limit` - Number of results (default: 20, max: 100)

**Response:**
```json
{
  "claims": [
    {
      "id": "uuid",
      "title": "Prayer heals the sick",
      "score": 14200,
      "response_count": 12,
      "tags": [...],
      "top_response": {...}
    }
  ],
  "updated_at": "2024-01-15T10:30:00Z"
}
```

---

### Tags

#### List Tags
```http
GET /api/tags
```

**Response:**
```json
{
  "tags": [
    {
      "id": "uuid",
      "name": "Christianity",
      "slug": "christianity",
      "description": "Claims related to Christian beliefs",
      "claim_count": 45
    }
  ]
}
```

---

### Users

#### Get User Profile
```http
GET /api/users/:username
```

**Response:**
```json
{
  "id": "uuid",
  "username": "skeptic123",
  "reputation": 1250,
  "created_at": "2024-01-01T00:00:00Z",
  "avatar_url": "https://...",
  "stats": {
    "claims_submitted": 15,
    "responses_submitted": 48,
    "comments_posted": 120,
    "total_upvotes": 2500
  }
}
```

#### Update Profile
```http
PATCH /api/users/me
```

**Authentication:** Required

**Body:**
```json
{
  "avatar_url": "https://...",
  "bio": "Skeptic and science enthusiast"
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Title must be between 10 and 200 characters",
    "details": {
      "field": "title",
      "constraint": "length"
    }
  }
}
```

**Common Error Codes:**
- `VALIDATION_ERROR` - Invalid input
- `UNAUTHORIZED` - Missing or invalid auth token
- `FORBIDDEN` - Insufficient permissions
- `NOT_FOUND` - Resource not found
- `RATE_LIMIT_EXCEEDED` - Too many requests
- `DUPLICATE_VOTE` - Already voted
- `INSUFFICIENT_REPUTATION` - Not enough reputation

## Rate Limits

- Claims: 10 per day
- Responses: 50 per day
- Comments: 100 per hour
- Votes: 100 per hour
- API requests: 1000 per hour

Rate limit headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642252800
```

## Webhooks (Future)

Coming soon: Real-time webhooks for new claims, responses, and moderation events.
