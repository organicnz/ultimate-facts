# Secrets Management

## Overview
This project uses a multi-layered approach to secrets management for security and separation of concerns.

## Secrets Storage Strategy

### 1. Vercel Environment Variables
**Purpose**: Initial Supabase connection secrets for Next.js application

**Stored in Vercel**:
- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`
- `DATABASE_URL`

**How to Add**:
1. Go to Vercel Dashboard → Project Settings → Environment Variables
2. Add variables for Production, Preview, and Development environments
3. Redeploy to apply changes

### 2. Supabase Vault
**Purpose**: Secure storage for sensitive application secrets

**Stored in Supabase Vault**:
- Third-party API keys (Groq, z.ai, etc.)
- Service credentials
- Encryption keys
- OAuth secrets
- Payment gateway keys

**How to Use**:
```sql
-- Store a secret
SELECT vault.create_secret('groq_api_key', 'your-api-key-here');

-- Retrieve a secret in SQL
SELECT decrypted_secret 
FROM vault.decrypted_secrets 
WHERE name = 'groq_api_key';
```

**Access from Application**:
```typescript
// Use Supabase RPC to access vault secrets
const { data, error } = await supabase.rpc('get_secret', {
  secret_name: 'groq_api_key'
});
```

### 3. Supabase Edge Function Secrets
**Purpose**: Environment variables for Edge Functions

**Stored as Edge Function Secrets**:
- Function-specific API keys
- Service endpoints
- Configuration values

**How to Set**:
```bash
# Set a secret for edge functions
supabase secrets set GROQ_API_KEY=your-key-here

# List all secrets
supabase secrets list

# Unset a secret
supabase secrets unset GROQ_API_KEY
```

**Access in Edge Functions**:
```typescript
// In your edge function
const groqApiKey = Deno.env.get('GROQ_API_KEY');
```

## Security Best Practices

### Never Commit Secrets
- Add `.env` to `.gitignore`
- Use `.env.example` for documentation
- Never hardcode secrets in code

### Rotate Secrets Regularly
- Update API keys periodically
- Rotate database credentials
- Update OAuth secrets

### Use Appropriate Storage
- **Vercel**: Frontend/Next.js app secrets
- **Supabase Vault**: Database-accessed secrets
- **Edge Function Secrets**: Function-specific secrets

### Access Control
- Limit who can access Vercel environment variables
- Use Supabase RLS policies for vault access
- Restrict edge function secret access

## Environment Setup for Contributors

### Local Development
1. Copy `.env.example` to `.env`
2. Request access to secrets from maintainers
3. Never commit your `.env` file

### Required Secrets for Local Development
```bash
# Supabase (get from Vercel or project maintainer)
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
DATABASE_URL=

# AI Services (store in Supabase Vault in production)
GROQ_API_KEY=
Z_AI_API_KEY=

# Other services as needed
```

## Production Deployment Checklist

- [ ] All Supabase secrets added to Vercel
- [ ] Third-party API keys stored in Supabase Vault
- [ ] Edge function secrets configured via Supabase CLI
- [ ] `.env` file in `.gitignore`
- [ ] `.env.example` updated with required variables
- [ ] Secrets rotation schedule established
- [ ] Access control policies reviewed
