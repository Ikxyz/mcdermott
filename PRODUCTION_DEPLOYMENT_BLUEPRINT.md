# McDermott Investment Platform - Production Deployment Blueprint

## Document Overview
**Project**: McDermott Investment Platform - Complete Production Deployment
**Version**: 1.0
**Date**: August 29, 2025
**Status**: Production Deployment Roadmap

This document serves as the **definitive guide** for transitioning the McDermott Investment Platform from mock data to a production-ready Supabase-connected application.

---

## Current Implementation Status

### ✅ **COMPLETED WORK - DO NOT RECREATE**
- **Admin Dashboard**: Phase 3 COMPLETED - Full admin functionality with reports and analytics
- **Investor Dashboard**: Phase 1 & 2.1 COMPLETED - Investment management and user interface
- **Worker Dashboard**: UI blueprint created, basic dashboard exists
- **UI Components**: Complete Shadcn/ui component library
- **Authentication Flow**: Role-based login system
- **Playwright Testing**: Comprehensive E2E tests for admin and investor features

### 🔄 **TRANSITION REQUIRED**
- **Data Layer**: Currently using mock data in `/src/lib/mock-data.ts`
- **API Layer**: No real API integration - all data is static
- **Database**: No Supabase connection - needs complete setup
- **Authentication**: Mock authentication - needs Supabase Auth integration

---

## Production Deployment Phases

## Phase 1: Supabase Foundation Setup ⚠️
**Priority**: CRITICAL
**Estimated Time**: 3-4 days
**Status**: ❌ Not Started

### 1.1 Supabase Project & Database Setup
**Estimated Time**: 1 day

#### Implementation Tasks
- [ ] **Create Supabase Project**
  - [ ] Set up new Supabase project for McDermott Investment Platform
  - [ ] Configure project settings and security policies
  - [ ] Set up environment variables (SUPABASE_URL, SUPABASE_ANON_KEY)
  - [ ] Install and configure Supabase client in Next.js application

- [ ] **Database Schema Implementation**
  - [ ] Create `profiles` table (extends Supabase auth.users)
  - [ ] Create `investment_tiers` table
  - [ ] Create `investments` table
  - [ ] Create `withdrawal_requests` table
  - [ ] Create `projects` table (for worker functionality)
  - [ ] Create `tasks` table (for worker functionality)
  - [ ] Create `time_entries` table (for worker functionality)
  - [ ] Create all remaining worker-specific tables from worker blueprint

- [ ] **Row Level Security (RLS) Policies**
  - [ ] Set up RLS for all tables
  - [ ] Configure admin access policies (full access)
  - [ ] Configure investor access policies (own data only)
  - [ ] Configure worker access policies (assigned data only)

#### Testing Requirements
- [ ] **Database Tests**: Verify all tables created correctly
- [ ] **RLS Tests**: Verify security policies work correctly
- [ ] **Connection Tests**: Verify Next.js can connect to Supabase

---

### 1.2 Authentication System Integration
**Estimated Time**: 2 days

#### Implementation Tasks
- [ ] **Supabase Auth Setup**
  - [ ] Replace mock authentication with Supabase Auth
  - [ ] Update login page to use Supabase Auth
  - [ ] Implement user registration flow
  - [ ] Set up role-based authentication (admin, investor, worker)

- [ ] **Profile Management System**
  - [ ] Create profile creation trigger for new users
  - [ ] Implement role assignment system
  - [ ] Update dashboard routing based on real user roles
  - [ ] Create profile update functionality

- [ ] **Session Management**
  - [ ] Implement proper session handling
  - [ ] Add authentication guards to all protected routes
  - [ ] Handle authentication state across the application
  - [ ] Implement logout functionality

#### Testing Requirements
- [ ] **Auth Tests**: Login/logout functionality
- [ ] **Role Tests**: Verify role-based dashboard routing
- [ ] **Security Tests**: Verify protected routes are secure

---

## Phase 2: API Layer Implementation ⚠️
**Priority**: CRITICAL
**Estimated Time**: 4-5 days
**Status**: ❌ Not Started

### 2.1 Admin API Integration
**Estimated Time**: 2 days

#### Implementation Tasks
- [ ] **User Management APIs**
  - [ ] Replace mock investor data with Supabase queries in `/dashboard/admin/investors`
  - [ ] Replace mock worker data with Supabase queries in `/dashboard/admin/workers`
  - [ ] Update search and filtering to use database queries
  - [ ] Implement real user creation/editing/deletion

- [ ] **Investment Management APIs**
  - [ ] Replace mock investment tiers with Supabase queries in `/dashboard/admin/investments/tiers`
  - [ ] Replace mock active investments with Supabase queries in `/dashboard/admin/investments/active`
  - [ ] Update ROI calculations to use database data
  - [ ] Implement real tier creation/editing functionality

- [ ] **Withdrawal Management APIs**
  - [ ] Replace mock withdrawal data with Supabase queries in `/dashboard/admin/withdrawals`
  - [ ] Implement real withdrawal approval/rejection workflow
  - [ ] Implement token generation and storage
  - [ ] Update withdrawal status management

- [ ] **Reports & Analytics APIs**
  - [ ] Connect existing admin reports to real database data
  - [ ] Update all statistics calculations to use database queries
  - [ ] Implement real-time data updates where applicable

#### Testing Requirements
- [ ] **API Tests**: All admin API endpoints work correctly
- [ ] **Data Tests**: Verify data integrity and calculations
- [ ] **Update Existing Playwright Tests**: Modify tests to work with real data instead of mock data

---

### 2.2 Investor API Integration
**Estimated Time**: 1.5 days

#### Implementation Tasks
- [ ] **Investment Dashboard APIs**
  - [ ] Replace mock investment data in investor dashboard
  - [ ] Connect investment creation flow to database
  - [ ] Update portfolio calculations to use real data
  - [ ] Implement real investment tracking

- [ ] **Transaction History APIs**
  - [ ] Replace mock transaction data with database queries
  - [ ] Implement real transaction creation on investments/withdrawals
  - [ ] Update transaction history display

- [ ] **Withdrawal Request APIs**
  - [ ] Connect withdrawal request form to database
  - [ ] Implement real withdrawal request tracking
  - [ ] Update withdrawal status display

#### Testing Requirements
- [ ] **Investor API Tests**: All investor functionality works with real data
- [ ] **Update Existing Playwright Tests**: Modify investor tests for real data

---

### 2.3 Worker API Integration
**Estimated Time**: 1.5 days

#### Implementation Tasks
- [ ] **Worker Dashboard APIs**
  - [ ] Connect basic worker dashboard to real database
  - [ ] Replace mock project/task data with database queries
  - [ ] Implement time tracking functionality
  - [ ] Connect worker-specific data display

- [ ] **Core Worker Functionality**
  - [ ] Implement project assignment and tracking
  - [ ] Create task creation and management system
  - [ ] Set up time logging functionality
  - [ ] Basic performance metrics display

#### Testing Requirements
- [ ] **Worker API Tests**: Core worker functionality works
- [ ] **Create Basic Playwright Tests**: For essential worker features

---

## Phase 3: Data Migration & Mock Data Removal ⚠️
**Priority**: HIGH
**Estimated Time**: 2-3 days
**Status**: ❌ Not Started

### 3.1 Database Seeding & Initial Data
**Estimated Time**: 1 day

#### Implementation Tasks
- [ ] **Create Database Seed Scripts**
  - [ ] Convert useful mock data to database seed data
  - [ ] Create initial investment tiers in database
  - [ ] Set up initial admin users
  - [ ] Create sample projects and tasks for workers

- [ ] **Data Migration Scripts**
  - [ ] Create scripts to populate database with realistic data
  - [ ] Implement data validation and integrity checks
  - [ ] Set up development vs production data strategies

#### Testing Requirements
- [ ] **Data Validation**: Verify all seeded data is correct
- [ ] **Integrity Tests**: Ensure referential integrity

---

### 3.2 Mock Data Elimination
**Estimated Time**: 1-2 days

#### Implementation Tasks
- [ ] **Remove Mock Data Dependencies**
  - [ ] Delete `/src/lib/mock-data.ts` file completely
  - [ ] Remove all imports of mock data throughout application
  - [ ] Update all components to use API calls instead of mock data
  - [ ] Remove hardcoded user roles and use database roles

- [ ] **API Client Implementation**
  - [ ] Create centralized API client using Supabase
  - [ ] Implement error handling for all API calls
  - [ ] Add loading states for all data fetching
  - [ ] Implement proper caching strategies

- [ ] **Component Updates**
  - [ ] Update all existing components to use real API calls
  - [ ] Remove mock data props and hardcoded values
  - [ ] Implement proper error boundaries
  - [ ] Add loading skeletons for all data displays

#### Testing Requirements
- [ ] **Integration Tests**: Verify no mock data dependencies remain
- [ ] **E2E Tests**: Update all Playwright tests to work with database
- [ ] **Error Handling Tests**: Verify graceful error handling

---

## Phase 4: Production Optimization & Deployment ⚠️
**Priority**: MEDIUM
**Estimated Time**: 2-3 days
**Status**: ❌ Not Started

### 4.1 Performance Optimization
**Estimated Time**: 1-2 days

#### Implementation Tasks
- [ ] **Database Optimization**
  - [ ] Add proper indexes for all frequently queried columns
  - [ ] Optimize Supabase queries for performance
  - [ ] Implement query caching where appropriate
  - [ ] Add database connection pooling

- [ ] **Frontend Optimization**
  - [ ] Implement React Query for efficient data fetching
  - [ ] Add proper loading states and skeleton screens
  - [ ] Optimize bundle size and code splitting
  - [ ] Implement image optimization

- [ ] **Caching Strategy**
  - [ ] Set up Redis/caching for frequently accessed data
  - [ ] Implement proper cache invalidation
  - [ ] Add CDN configuration for static assets

#### Testing Requirements
- [ ] **Performance Tests**: Lighthouse scores > 90
- [ ] **Load Tests**: Database handles expected traffic
- [ ] **Stress Tests**: Application handles peak loads

---

### 4.2 Security Hardening
**Estimated Time**: 1 day

#### Implementation Tasks
- [ ] **Security Audit**
  - [ ] Review all Supabase RLS policies
  - [ ] Audit API endpoints for security vulnerabilities
  - [ ] Implement rate limiting on sensitive endpoints
  - [ ] Add CSRF protection

- [ ] **Environment Security**
  - [ ] Secure all environment variables
  - [ ] Set up proper CORS configuration
  - [ ] Implement API key rotation strategy
  - [ ] Add security headers

- [ ] **Data Protection**
  - [ ] Implement encryption for sensitive data
  - [ ] Set up backup and recovery procedures
  - [ ] Add audit logging for sensitive operations
  - [ ] Implement GDPR compliance measures

#### Testing Requirements
- [ ] **Security Tests**: Vulnerability scanning
- [ ] **Penetration Tests**: Security audit
- [ ] **Compliance Tests**: Data protection verification

---

## Phase 5: Deployment & Launch Preparation ⚠️
**Priority**: MEDIUM
**Estimated Time**: 2 days
**Status**: ❌ Not Started

### 5.1 Deployment Infrastructure
**Estimated Time**: 1 day

#### Implementation Tasks
- [ ] **Production Environment Setup**
  - [ ] Set up Vercel/production hosting
  - [ ] Configure production Supabase project
  - [ ] Set up domain and SSL certificates
  - [ ] Configure environment variables for production

- [ ] **CI/CD Pipeline**
  - [ ] Set up GitHub Actions for automated deployment
  - [ ] Configure automated testing in CI pipeline
  - [ ] Set up staging environment
  - [ ] Implement deployment rollback procedures

- [ ] **Monitoring & Logging**
  - [ ] Set up application monitoring (Vercel Analytics)
  - [ ] Implement error tracking (Sentry)
  - [ ] Configure database monitoring
  - [ ] Set up alerting for critical issues

#### Testing Requirements
- [ ] **Deployment Tests**: Verify production deployment works
- [ ] **Environment Tests**: All environments configured correctly
- [ ] **Monitoring Tests**: All monitoring systems functional

---

### 5.2 Go-Live Preparation
**Estimated Time**: 1 day

#### Implementation Tasks
- [ ] **Final Testing**
  - [ ] Complete end-to-end testing in production environment
  - [ ] User acceptance testing with real scenarios
  - [ ] Performance testing under realistic load
  - [ ] Security verification in production

- [ ] **Documentation & Training**
  - [ ] Update all technical documentation
  - [ ] Create user guides for all three roles
  - [ ] Prepare admin training materials
  - [ ] Document operational procedures

- [ ] **Launch Checklist**
  - [ ] Verify all features work without mock data
  - [ ] Confirm all tests pass in production
  - [ ] Validate performance benchmarks
  - [ ] Complete security checklist

#### Testing Requirements
- [ ] **Final E2E Tests**: Complete application workflow testing
- [ ] **User Acceptance Tests**: Real user scenario testing
- [ ] **Production Readiness**: All systems operational

---

## Critical Database Schema

### Complete Schema Implementation Required
```sql
-- Core user profiles (extends Supabase auth)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  address TEXT,
  origin TEXT,
  role TEXT NOT NULL CHECK (role IN ('admin', 'investor', 'worker')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  join_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Investment tiers
CREATE TABLE investment_tiers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tier INTEGER UNIQUE NOT NULL,
  name TEXT NOT NULL,
  min_investment DECIMAL(15,2) NOT NULL,
  max_investment DECIMAL(15,2) NOT NULL,
  duration_days INTEGER NOT NULL,
  roi_percentage DECIMAL(5,2) NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User investments
CREATE TABLE investments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  investor_id UUID REFERENCES profiles(id),
  tier_id UUID REFERENCES investment_tiers(id),
  amount DECIMAL(15,2) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'pending', 'withdrawn')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Withdrawal requests
CREATE TABLE withdrawal_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  investor_id UUID REFERENCES profiles(id),
  amount DECIMAL(15,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'rejected')),
  payment_method TEXT CHECK (payment_method IN ('bank', 'crypto')),
  bank_details JSONB,
  crypto_details JSONB,
  token TEXT UNIQUE,
  request_date DATE DEFAULT CURRENT_DATE,
  processed_date DATE,
  processed_by UUID REFERENCES profiles(id),
  reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Transaction history
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  type TEXT CHECK (type IN ('investment', 'withdrawal', 'roi_payout')),
  amount DECIMAL(15,2) NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed')),
  reference_id UUID, -- Links to investment or withdrawal
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects (for workers)
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'on_hold')),
  start_date DATE NOT NULL,
  end_date DATE,
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  assigned_workers UUID[],
  project_manager_id UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tasks (for workers)
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id),
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  assigned_to UUID REFERENCES profiles(id),
  due_date DATE,
  estimated_hours INTEGER,
  actual_hours INTEGER DEFAULT 0,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Time entries (for workers)
CREATE TABLE time_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id UUID REFERENCES profiles(id),
  project_id UUID REFERENCES projects(id),
  task_id UUID REFERENCES tasks(id),
  hours_logged DECIMAL(5,2) NOT NULL,
  work_date DATE NOT NULL,
  description TEXT,
  is_billable BOOLEAN DEFAULT true,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  approved_by UUID REFERENCES profiles(id),
  approved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

## API Integration Architecture

### API Client Structure
```typescript
// lib/supabase/client.ts - Central Supabase client
export const supabase = createClient(url, key);

// lib/api/ - API functions organized by domain
/lib/api/
├── admin/
│   ├── users.ts           # User management APIs
│   ├── investments.ts     # Investment management APIs
│   └── withdrawals.ts     # Withdrawal management APIs
├── investor/
│   ├── portfolio.ts       # Portfolio APIs
│   ├── investments.ts     # Investment creation APIs
│   └── transactions.ts    # Transaction APIs
└── worker/
    ├── projects.ts        # Project APIs
    ├── tasks.ts           # Task APIs
    └── time.ts            # Time tracking APIs
```

---

## Critical Success Metrics

### Deployment Readiness Checklist
- [ ] **Zero Mock Data Dependencies**: All data comes from Supabase
- [ ] **Authentication Works**: Real user login/logout/role assignment
- [ ] **All Features Functional**: Admin, Investor, Worker dashboards fully operational
- [ ] **Security Implemented**: RLS policies, proper authentication guards
- [ ] **Performance Optimized**: < 3 second load times, proper caching
- [ ] **Tests Updated**: All Playwright tests work with real data
- [ ] **Production Environment**: Fully configured and operational

### Go-Live Requirements
- [ ] **Database Migration Complete**: All data properly seeded
- [ ] **API Integration Complete**: No hardcoded or mock data
- [ ] **Security Audit Passed**: All security requirements met
- [ ] **Performance Benchmarks Met**: Application performs to requirements
- [ ] **User Acceptance Testing**: Real users can complete all workflows
- [ ] **Monitoring Active**: All production monitoring in place

---

## Risk Management

### Critical Risks
1. **Data Migration Issues**: Risk of data loss or corruption during mock-to-database transition
2. **Authentication Problems**: Users unable to access system after auth integration
3. **Performance Degradation**: Database queries slower than mock data
4. **Security Vulnerabilities**: Improper RLS policies exposing sensitive data

### Mitigation Strategies
- Complete database backup before any migration
- Staged rollout starting with admin users
- Performance testing at each phase
- Security audit before production deployment
- Comprehensive testing of all user scenarios

---

## Timeline Summary

**Total Estimated Time**: 13-17 days

- **Phase 1**: Supabase Foundation (3-4 days)
- **Phase 2**: API Integration (4-5 days)
- **Phase 3**: Data Migration (2-3 days)
- **Phase 4**: Optimization (2-3 days)
- **Phase 5**: Deployment (2 days)

**Critical Path**: Phases 1-3 must be completed in sequence. Phases 4-5 can be partially parallelized.

---

## Conclusion

This blueprint focuses exclusively on production deployment requirements, leveraging all existing UI work. The goal is a fully functional, Supabase-connected application ready for real-world deployment with zero mock data dependencies.

**Immediate Next Step**: Begin Phase 1.1 - Supabase Project Setup

---

**Document Status**: Production Deployment Blueprint
**Last Updated**: August 29, 2025
**Next Review**: Daily during implementation