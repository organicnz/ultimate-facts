# Deployment Guide

## Prerequisites

- Vercel account
- Supabase project
- GitHub repository

## Supabase Setup

### 1. Create Project

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Create new project
3. Save your credentials:
   - Project URL
   - Anon/Public key
   - Service role key

### 2. Run Migrations

```bash
# Install Supabase CLI
npm install -g supabase

# Link to your project
supabase link --project-ref your-project-ref

# Push migrations
supabase db push

# Seed data
supabase db seed
```

### 3. Configure Authentication

1. Go to Authentication → Providers
2. Enable Email provider
3. Configure email templates (optional)
4. Set up OAuth providers (optional)

## Vercel Deployment

### 1. Connect Repository

1. Go to [Vercel Dashboard](https://vercel.com)
2. Import your GitHub repository
3. Select Next.js framework preset

### 2. Environment Variables

Add these in Vercel project settings:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

### 3. Deploy

```bash
# Automatic deployment on push to main
git push origin main

# Or manual deployment
vercel --prod
```

## Custom Domain (Optional)

1. Go to Vercel project → Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. Update `NEXT_PUBLIC_APP_URL` environment variable

## Post-Deployment

### 1. Verify Database

- Check tables are created
- Verify RLS policies are active
- Test authentication flow

### 2. Seed Initial Content

- Create admin user
- Add initial tags
- Submit first few claims

### 3. Monitor

- Check Vercel Analytics
- Monitor Supabase Dashboard
- Set up error tracking (optional)

## Environment-Specific Configuration

### Development
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### Production
```env
NEXT_PUBLIC_APP_URL=https://ultimatefacts.com
NODE_ENV=production
```

## Troubleshooting

### Build Fails
- Check TypeScript errors: `npm run type-check`
- Verify environment variables are set
- Check build logs in Vercel

### Database Connection Issues
- Verify Supabase credentials
- Check RLS policies
- Ensure migrations ran successfully

### Authentication Problems
- Verify auth provider is enabled
- Check redirect URLs in Supabase
- Confirm environment variables

## Rollback

```bash
# Revert to previous deployment
vercel rollback

# Or redeploy specific commit
vercel --prod --force
```

## Monitoring

### Vercel Analytics
- Page views
- Performance metrics
- Error rates

### Supabase Dashboard
- Database metrics
- API usage
- Auth statistics

## Backup Strategy

### Database Backups
- Supabase provides automatic daily backups
- Manual backup: `supabase db dump > backup.sql`

### Code Backups
- GitHub repository serves as code backup
- Tag releases: `git tag v1.0.0`

## Security Checklist

- [ ] Environment variables are set correctly
- [ ] RLS policies are enabled
- [ ] Service role key is kept secret
- [ ] CORS is configured properly
- [ ] Rate limiting is enabled
- [ ] SSL/HTTPS is active

## Performance Optimization

- Enable Vercel Edge Network
- Configure ISR for popular pages
- Optimize images with Next.js Image
- Enable database connection pooling
- Add CDN for static assets

## Cost Optimization

### Vercel
- Free tier: 100GB bandwidth
- Pro: $20/month for more resources

### Supabase
- Free tier: 500MB database, 2GB bandwidth
- Pro: $25/month for more resources

Monitor usage and upgrade as needed.
