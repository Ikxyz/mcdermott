# McDermott Investor Platform - Execution Plan

## Project Overview
Building a comprehensive investment platform for McDermott International Limited with investor-facing frontend and admin/worker/investor dashboards.

## Current Status
- ✅ Next.js 15 project initialized with Tailwind CSS
- ✅ Basic project structure in place
- ❌ No features implemented yet

## Phase 1: Frontend (Investor-Facing Platform) - Priority 1

### Step 1: Project Foundation & Setup
- [x] Update project metadata and branding
- [x] Set up proper folder structure following Next.js localized development
- [x] Install additional dependencies (Supabase, authentication, etc.)
- [x] Create base components and layout system
- [x] Set up routing structure
- [x] Convert landing page to splash screen with animated logo
- [x] Create login page with role-based authentication tabs

### Step 2: Company Information Pages
- [x] About the Company Page
- [ ] News & Insights Section (List + Detail views)
- [ ] Our Team Page with profiles
- [ ] Our History Page with timeline
- [ ] Our Commitments Page
- [ ] Governance Page
- [ ] Objectives Page
- [ ] Careers Page with job listings

### Step 3: Solutions & Investment Section
- [ ] "Our Solutions" Overview Page
- [ ] Energy Transition Section
- [ ] Onshore & Offshore Work
- [ ] Invest with McDermott Page
- [ ] Why Invest With Us Page
- [x] Investment Plans Display (8 tiers with ROI)

### Step 4: Additional Frontend Sections
- [ ] Sustainability Section
- [ ] Broker Information Display
- [ ] Media Gallery (slideshows)
- [ ] Contact Us with live chat integration

## Phase 2: Backend & Authentication - Priority 2

### Step 5: Authentication System
- [ ] Set up Supabase integration
- [ ] Implement role-based authentication (Admin, Worker, Investor)
- [ ] Create login pages for each user type
- [ ] Set up protected routes

### Step 6: Admin Portal
- [ ] Admin Dashboard
- [ ] Worker Profile Management (CRUD operations)
- [ ] Investor Profile Management (CRUD operations)
- [ ] Investment Plan Management
- [ ] PDF Statement Generator
- [ ] Token Management System

### Step 7: Worker Portal
- [ ] Worker Dashboard
- [ ] Profile View (read-only)
- [ ] Contract Information Display

### Step 8: Investor Portal
- [ ] Investor Dashboard
- [ ] Investment Plan Overview
- [ ] ROI Tracking
- [ ] Withdrawal Request System
- [ ] Status Tracking

## Technical Implementation Details

### Dependencies to Add
- `@supabase/supabase-js` - Backend and authentication
- `@supabase/auth-helpers-nextjs` - Next.js auth helpers
- `react-hook-form` - Form handling
- `zod` - Form validation
- `@tanstack/react-query` - Data fetching
- `react-pdf` or `@react-pdf/renderer` - PDF generation
- `framer-motion` - Animations
- `react-hot-toast` - Notifications

### Database Schema (Supabase)
- Users table (with role-based access)
- Workers table
- Investors table
- Investment Plans table
- Withdrawal Requests table
- Investment Statements table

### Folder Structure
```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   ├── register/
│   │   └── dashboard/
│   ├── about/
│   ├── news/
│   ├── team/
│   ├── solutions/
│   ├── invest/
│   ├── sustainability/
│   ├── contact/
│   └── admin/
├── components/
│   ├── ui/
│   ├── layout/
│   └── forms/
├── lib/
│   ├── supabase/
│   ├── utils/
│   └── validations/
└── types/
```

## Next Steps
1. **Confirm this plan** - Do you want to proceed with this approach?
2. **Priority clarification** - Should we start with Phase 1 (frontend) or Phase 2 (backend)?
3. **Design preferences** - Any specific design requirements or brand guidelines?
4. **Dependencies** - Should I proceed with installing the additional dependencies?

## Success Criteria
- MVP deployed within 6-8 weeks
- 100+ verified investors within first 3 months
- PDF generation accuracy: 100%
- 99% uptime and accessibility

## Questions for Clarification
1. Do you have brand assets (logos, colors, fonts) for McDermott?
2. Any specific design preferences or should I create a modern, professional design?
3. Should we implement the live chat widget immediately or later?
4. Any specific PDF generation requirements beyond basic statements?
5. Should we implement real-time updates for withdrawal status or polling?

**Ready to proceed with Step 1: Project Foundation & Setup?**