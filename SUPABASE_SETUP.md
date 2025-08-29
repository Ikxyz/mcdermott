# Supabase Setup Guide for McDermott Investment Platform

## Prerequisites
- A Supabase account (create one at https://supabase.com)
- Node.js and npm installed
- This project cloned locally

## Step 1: Create Supabase Project

1. Go to https://supabase.com/dashboard
2. Click "New Project"
3. Fill in:
   - Project name: `mcdermott-investment`
   - Database Password: (save this securely)
   - Region: Choose closest to you
4. Click "Create Project" and wait for setup

## Step 2: Get Your API Keys

1. In your Supabase project dashboard, go to Settings → API
2. Copy these values:
   - Project URL (looks like `https://xxxxx.supabase.co`)
   - Anon/Public Key (safe for client-side)
   - Service Role Key (keep secret, for server-side only)

## Step 3: Configure Environment Variables

1. Copy the `.env.example` file to `.env.local`:
```bash
cp .env.example .env.local
```

2. Edit `.env.local` and add your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

## Step 4: Set Up Database Schema

1. Go to your Supabase dashboard → SQL Editor
2. Create a new query and paste the contents of `/supabase/schema.sql`
3. Run the query to create all tables and indexes

## Step 5: Set Up RPC Functions

1. Still in SQL Editor, create another query
2. Paste the contents of `/supabase/functions.sql`
3. Run the query to create helper functions

## Step 6: Seed Initial Data

1. In SQL Editor, paste and run the investment tiers seed data:
```sql
INSERT INTO investment_tiers (tier, name, min_investment, max_investment, duration_days, roi_percentage, is_active) VALUES
(1, 'Starter', 5000, 10000, 30, 10, true),
(2, 'Bronze', 10000, 25000, 60, 15, true),
(3, 'Silver', 25000, 50000, 90, 20, true),
(4, 'Gold', 50000, 100000, 120, 25, true),
(5, 'Platinum', 100000, 250000, 180, 30, true),
(6, 'Diamond', 250000, 500000, 270, 35, true),
(7, 'Elite', 500000, 750000, 365, 40, true),
(8, 'Premier', 750000, 1000000, 365, 45, true);
```

## Step 7: Create Test Users

### Option A: Using Supabase Dashboard (Recommended for testing)

1. Go to Authentication → Users in your Supabase dashboard
2. Click "Add user" → "Create new user"
3. Create these test users:

**Admin User:**
- Email: `admin@mcdermott.com`
- Password: `Admin123!`

**Investor User:**
- Email: `investor@example.com`
- Password: `Investor123!`

**Worker User:**
- Email: `worker@mcdermott.com`
- Password: `Worker123!`

### Option B: Using SQL (After users are created)

After creating users through the dashboard, update their profiles:

```sql
-- Update Admin profile
UPDATE profiles SET
  first_name = 'Admin',
  last_name = 'User',
  phone = '+1234567890',
  address = '123 Admin St, Houston, TX',
  origin = 'USA',
  role = 'admin'
WHERE email = 'admin@mcdermott.com';

-- Update Investor profile
UPDATE profiles SET
  first_name = 'John',
  last_name = 'Smith',
  phone = '+1234567891',
  address = '456 Investor Ave, Dallas, TX',
  origin = 'USA',
  role = 'investor',
  total_invested = 0,
  current_balance = 100000,
  total_roi = 0
WHERE email = 'investor@example.com';

-- Update Worker profile
UPDATE profiles SET
  first_name = 'Mike',
  last_name = 'Johnson',
  phone = '+1234567892',
  address = '789 Worker Rd, Austin, TX',
  origin = 'USA',
  role = 'worker',
  username = 'mjohnson',
  contract_info = 'Full-time, Senior Technician'
WHERE email = 'worker@mcdermott.com';
```

## Step 8: Configure Row Level Security (Optional but Recommended)

The schema already includes RLS policies, but you may want to temporarily disable them for testing:

```sql
-- To disable RLS for testing (NOT for production!)
ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE investment_tiers DISABLE ROW LEVEL SECURITY;
ALTER TABLE investments DISABLE ROW LEVEL SECURITY;
ALTER TABLE withdrawal_requests DISABLE ROW LEVEL SECURITY;
ALTER TABLE transactions DISABLE ROW LEVEL SECURITY;
ALTER TABLE projects DISABLE ROW LEVEL SECURITY;
ALTER TABLE tasks DISABLE ROW LEVEL SECURITY;
ALTER TABLE time_entries DISABLE ROW LEVEL SECURITY;
```

## Step 9: Test the Application

1. Start the development server:
```bash
npm run dev
```

2. Navigate to http://localhost:3000

3. Test login with each user type:
   - Admin: Full access to all management features
   - Investor: Access to investment dashboard
   - Worker: Access to worker dashboard

## Step 10: Create Sample Data (Optional)

After logging in as admin, you can create sample data through the UI, or run these SQL queries:

```sql
-- Create sample projects
INSERT INTO projects (name, description, status, start_date, end_date, progress, budget) VALUES
('Offshore Platform A', 'Construction of new drilling platform', 'active', '2024-06-01', '2024-12-31', 75, 2500000),
('Pipeline Installation', 'Subsea pipeline installation', 'active', '2024-08-15', '2025-02-28', 45, 1800000);

-- Create sample investments (replace investor_id and tier_id with actual UUIDs)
-- First, get the IDs:
-- SELECT id FROM profiles WHERE role = 'investor';
-- SELECT id FROM investment_tiers WHERE tier = 3;
```

## Troubleshooting

### Common Issues:

1. **"Invalid API Key"**: Double-check your environment variables in `.env.local`

2. **"relation does not exist"**: Make sure you ran the schema.sql file completely

3. **"permission denied"**: Check RLS policies or temporarily disable them for testing

4. **Users can't see data**: Make sure profiles are created with correct roles

### Verify Setup:

Run this query in SQL Editor to check your setup:
```sql
SELECT 
  (SELECT COUNT(*) FROM investment_tiers) as tiers_count,
  (SELECT COUNT(*) FROM profiles) as users_count,
  (SELECT COUNT(*) FROM profiles WHERE role = 'admin') as admins,
  (SELECT COUNT(*) FROM profiles WHERE role = 'investor') as investors,
  (SELECT COUNT(*) FROM profiles WHERE role = 'worker') as workers;
```

You should see:
- tiers_count: 8
- users_count: 3 (or more)
- At least 1 admin, investor, and worker

## Next Steps

1. The application is now connected to Supabase
2. All CRUD operations work with real database
3. Data persists between sessions
4. Ready for production deployment

## Security Notes

- Never commit `.env.local` to version control
- Keep `SUPABASE_SERVICE_ROLE_KEY` secret
- Enable RLS policies in production
- Use environment variables for all sensitive data
- Regularly rotate API keys

## Support

For issues with:
- Supabase: Check their docs at https://supabase.com/docs
- This application: Check the PRODUCTION_DEPLOYMENT_BLUEPRINT.md