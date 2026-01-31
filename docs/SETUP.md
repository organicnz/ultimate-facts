# Setup Guide

## Prerequisites

- Node.js 18+ and npm
- Supabase account
- Git

## Local Development Setup

### 1. Clone and Install

```bash
git clone <repository-url>
cd ultimatefacts
npm install
```

### 2. Environment Variables

Create `.env.local`:

```bash
cp .env.example .env.local
```

Add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 3. Database Setup

#### Option A: Using Supabase CLI (Recommended)

```bash
# Install Supabase CLI
npm install -g supabase

# Link to your project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push

# Seed data
npm run db:seed
```

#### Option B: Manual Setup

1. Go to Supabase Dashboard → SQL Editor
2. Run the migration files in `supabase/migrations/` in order
3. Run the seed file `supabase/seed.sql`

### 4. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

## Project Structure

```
ultimatefacts/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Auth routes
│   │   ├── (main)/            # Main app routes
│   │   ├── api/               # API routes
│   │   └── layout.tsx         # Root layout
│   ├── components/            # React components
│   │   ├── ui/               # Base UI components
│   │   ├── claims/           # Claim-related components
│   │   ├── responses/        # Response components
│   │   └── layout/           # Layout components
│   ├── lib/                   # Utilities
│   │   ├── supabase/         # Supabase client
│   │   ├── utils.ts          # Helper functions
│   │   └── constants.ts      # App constants
│   ├── types/                 # TypeScript types
│   └── hooks/                 # Custom React hooks
├── supabase/
│   ├── migrations/            # Database migrations
│   └── seed.sql              # Seed data
├── public/                    # Static assets
├── docs/                      # Documentation
└── tests/                     # Test files
```

## Available Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run start           # Start production server

# Database
npm run db:migrate      # Run migrations
npm run db:seed         # Seed database
npm run db:reset        # Reset database

# Testing
npm run test            # Run unit tests
npm run test:e2e        # Run E2E tests
npm run test:watch      # Watch mode

# Code Quality
npm run lint            # Lint code
npm run format          # Format with Prettier
npm run type-check      # TypeScript check
```

## Common Issues

### Supabase Connection Error
- Verify your `.env.local` credentials
- Check if Supabase project is active
- Ensure RLS policies are set up correctly

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

### Database Migration Issues
- Check migration order
- Verify Supabase CLI is linked correctly
- Try manual migration via SQL Editor

## Development Workflow

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make changes and test locally
3. Run linting: `npm run lint`
4. Run tests: `npm run test`
5. Commit with conventional commits: `git commit -m "feat: add feature"`
6. Push and create PR

## Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Manual Testing Checklist
- [ ] Create a claim
- [ ] Add a response with sources
- [ ] Vote on claims/responses
- [ ] Add comments
- [ ] Filter by tags
- [ ] Check leaderboard
- [ ] Test authentication flow

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Manual Deployment

```bash
npm run build
npm run start
```

## Next Steps

- Read [Architecture](ARCHITECTURE.md) to understand the system
- Check [Content Strategy](CONTENT_STRATEGY.md) for launch content
- Review [Contributing](CONTRIBUTING.md) guidelines
