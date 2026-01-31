# Ultimate Facts

> Community-driven responses to religious claims, backed by evidence.

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Latest-green)](https://supabase.com/)

## 🎯 What is Ultimate Facts?

A Reddit-style platform where users submit common religious claims and the community provides factual, sourced responses. The best answers rise to the top through community voting.

**Example:**
- **Claim:** "Prayer heals the sick"
- **Reality:** Large clinical trials show no measurable benefit of intercessory prayer
- **Source:** STEP Trial (2006), American Heart Association

## ✨ Features

- 🗳️ Reddit-style voting and leaderboards
- 📚 Source requirements for all responses
- 🤖 AI-powered content moderation (Groq)
- 🏷️ Tag-based filtering and discovery
- 👥 Reputation system for quality contributions
- 🔒 Row Level Security with Supabase
- ⚡ Real-time updates
- 📱 Mobile-responsive design

## 🚀 Tech Stack

- **Framework:** Next.js 16 (App Router, React 19)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** Supabase (PostgreSQL)
- **AI:** Groq (fast LLM inference)
- **Deployment:** Vercel
- **Testing:** Vitest + Playwright

## 📦 Quick Start

### Prerequisites

- Node.js 18+
- npm or pnpm
- Supabase account
- Groq API key (optional)

### Installation

```bash
# Clone repository
git clone https://github.com/organicnz/ultimate-facts.git
cd ultimate-facts

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your Supabase and Groq credentials

# Run database migrations
npm run db:migrate

# Seed initial data
npm run db:seed

# Start development server (with Turbopack)
npm run dev
```

Visit `http://localhost:3000`

## 📁 Project Structure

```
ultimatefacts/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Auth routes
│   │   ├── (main)/            # Main app routes
│   │   ├── api/               # API routes
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Homepage
│   ├── components/
│   │   ├── ui/               # shadcn/ui components
│   │   ├── features/         # Feature components
│   │   └── layout/           # Layout components
│   ├── lib/
│   │   ├── supabase/         # Supabase clients
│   │   ├── ai/               # AI integrations
│   │   ├── utils.ts          # Utilities
│   │   └── constants.ts      # Constants
│   ├── types/                # TypeScript types
│   ├── hooks/                # Custom hooks
│   └── test/                 # Test setup
├── supabase/
│   ├── migrations/           # Database migrations
│   └── seed.sql             # Seed data
├── docs/                     # Documentation
└── public/                   # Static assets
```

## 🛠️ Development

```bash
# Development with Turbopack
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format

# Run tests
npm run test

# E2E tests
npm run test:e2e

# Build for production
npm run build
```

## 📚 Documentation

- [Architecture](docs/ARCHITECTURE.md) - System design and data model
- [API Documentation](docs/API.md) - Endpoint reference
- [Component Patterns](docs/component-patterns.md) - Component best practices
- [Setup Guide](docs/SETUP.md) - Local development setup
- [Deployment](docs/DEPLOYMENT.md) - Production deployment
- [Content Strategy](docs/CONTENT_STRATEGY.md) - Launch content
- [Contributing](docs/CONTRIBUTING.md) - Contribution guidelines
- [Roadmap](docs/ROADMAP.md) - Feature timeline

## 🎨 Design Philosophy

### Content Tone
- Attack claims, not people
- Sources beat sarcasm
- Calm confidence over rage
- Let facts do the damage

### Technical Approach
- Server-first with React Server Components
- Type-safe with TypeScript
- Secure with Row Level Security
- Fast with Groq AI
- Scalable with Supabase

## 🔒 Security

- Row Level Security (RLS) enabled on all tables
- Environment variables secured
- Rate limiting on API routes
- Input validation with Zod
- SQL injection prevention
- XSS protection

## 📊 Database Schema

8 core tables:
- `users` - User profiles with reputation
- `claims` - Religious claims to be answered
- `responses` - Evidence-based answers
- `sources` - Citations for responses
- `votes` - Community voting (polymorphic)
- `comments` - Discussion threads
- `tags` - Content categorization
- `claim_tags` - Many-to-many relationship

See [ARCHITECTURE.md](docs/ARCHITECTURE.md) for full schema.

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines.

### Quick Contribution Guide

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Run tests: `npm run test`
5. Commit: `git commit -m "feat: add feature"`
6. Push: `git push origin feature/your-feature`
7. Create a Pull Request

## 📈 Roadmap

### Phase 1: MVP (Weeks 1-4)
- ✅ Project structure
- ✅ Database schema
- ✅ Documentation
- ⏳ Authentication
- ⏳ Core features (claims, responses, voting)

### Phase 2: Community (Weeks 5-8)
- Comments system
- User profiles
- Notifications
- Moderation tools

### Phase 3: Growth (Weeks 9-12)
- Search functionality
- Trending algorithm
- Content discovery
- Email digests

See [ROADMAP.md](docs/ROADMAP.md) for full timeline.

## 🌟 Key Features

### Voting System
Reddit-style upvote/downvote with reputation weighting. High-reputation users (>1000) get 1.5x vote weight.

### Source Requirements
All responses must include at least one reputable source. Peer-reviewed journals, government agencies, and academic institutions preferred.

### Auto-Moderation
AI-powered content moderation filters personal attacks, hate speech, and unsourced claims.

### Real-time Updates
Live vote counts, new claims, and comment updates using Supabase real-time subscriptions.

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Database by [Supabase](https://supabase.com/)
- AI by [Groq](https://groq.com/)
- Deployed on [Vercel](https://vercel.com/)

## 📞 Contact

- Repository: [github.com/organicnz/ultimate-facts](https://github.com/organicnz/ultimate-facts)
- Issues: [github.com/organicnz/ultimate-facts/issues](https://github.com/organicnz/ultimate-facts/issues)

---

**Status:** 🚧 In Development
**Version:** 0.1.0
**Last Updated:** January 31, 2026
