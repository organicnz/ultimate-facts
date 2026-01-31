# Ultimate Facts

**Religious claims, answered by reality.**

A community-driven platform for fact-checking religious claims with sourced, peer-reviewed responses. Think Reddit meets Stack Overflow for evidence-based discourse.

## Core Concept

Users submit common religious claims and the community provides factual, well-sourced responses. The best answers rise to the top through community voting.

### Example Flow

**CLAIM:** "Prayer heals the sick"

**REALITY:** Large clinical trials show no measurable benefit of intercessory prayer on patient outcomes.

**SOURCES:** STEP Trial (2006), American Heart Association

**PUNCHLINE:** Turns out recovery prefers medicine.

## Key Features

- Reddit-style voting and leaderboard
- Mandatory source citations (peer-reviewed preferred)
- Community moderation with reputation system
- Tag-based filtering (Science, History, Ethics, Christianity, etc.)
- Claim-response format (not standalone facts)
- Humor encouraged, personal attacks banned

## Tech Stack

- **Frontend:** Next.js 14+ (App Router), React, TypeScript, Tailwind CSS
- **Backend:** Supabase (PostgreSQL + Auth + Realtime)
- **Deployment:** Vercel
- **Analytics:** Plausible or PostHog

## Documentation

- [Architecture](./ARCHITECTURE.md) - System design and data model
- [Setup Guide](./SETUP.md) - Local development setup
- [Content Strategy](./CONTENT_STRATEGY.md) - Launch content and moderation rules
- [UI Specifications](./UI_SPECS.md) - Component designs and UX patterns
- [API Documentation](./API.md) - Endpoint specifications

## Quick Start

```bash
# Clone and install
git clone <repo-url>
cd ultimatefacts
npm install

# Setup environment
cp .env.example .env
# Add your Supabase credentials

# Run migrations
npm run db:migrate

# Seed initial data
npm run db:seed

# Start dev server
npm run dev
```

## Community Guidelines

1. **Attack claims, not people** - Focus on ideas, not individuals
2. **Sources beat sarcasm** - Evidence-based responses win
3. **Calm > rage** - Maintain intellectual tone
4. **No religious slurs** - Critique beliefs, respect believers

## Project Status

🚧 **In Development** - Core features being implemented

## License

MIT
