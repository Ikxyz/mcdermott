# Worker Dashboard Development Blueprint

## Document Overview
**Project**: McDermott Investor Platform - Worker Dashboard
**Version**: 1.0
**Date**: August 29, 2025
**Status**: Development Blueprint

This document serves as the **source of truth** for Worker Dashboard development, tracking implementation progress, testing requirements, and completion criteria.

---

## Current State Analysis

### Existing Implementation
- ✅ **Basic Worker Dashboard**: `/src/app/dashboard/worker/page.tsx`
- ✅ **Dashboard Layout**: Shared layout component with role-based navigation
- ✅ **UI Components**: Complete Shadcn/ui component library
- ✅ **Mock Data Structure**: Worker data models with basic information
- ✅ **Authentication Flow**: Role-based login system

### Current Worker Features (Static/Mock)
- Dashboard overview with project and task metrics
- Current projects display with progress tracking
- Today's tasks list with status indicators
- Quick action buttons (non-functional)
- Statistics cards (Active Projects, Completed Tasks, Hours, Team Members)

---

## Development Roadmap

## Phase 1: Project & Task Management System ❌
**Priority**: High
**Estimated Time**: 4-5 days

### 1.1 Project Management Interface
**Status**: ❌ Not Started
**Priority**: High
**Estimated Time**: 2-3 days

#### Implementation Tasks
- [ ] **Projects Dashboard Page** (`/dashboard/worker/projects`)
  - [ ] Comprehensive project list with filtering (Active, Completed, On Hold)
  - [ ] Project detail cards with progress bars and key metrics
  - [ ] Project timeline visualization
  - [ ] Assignment and deadline tracking
  - [ ] Status update capabilities

- [ ] **Individual Project Detail Modal/Page**
  - [ ] Complete project information (timeline, milestones, team)
  - [ ] Task breakdown structure within projects
  - [ ] File upload and document management
  - [ ] Progress reporting interface
  - [ ] Communication thread with project managers

- [ ] **Project Actions System**
  - [ ] Update project status and progress
  - [ ] Request assistance or resources
  - [ ] Submit completion reports
  - [ ] Flag blockers and issues

#### Testing Requirements
- [ ] **Unit Tests**: Project filtering, status updates, progress calculations
- [ ] **Integration Tests**: Project data management
- [ ] **E2E Tests**: Complete project management workflow (10-12 tests)
  - [ ] Project list display and filtering
  - [ ] Project detail modal interactions
  - [ ] Status update functionality
  - [ ] Progress tracking accuracy
  - [ ] Action button functionality

---

### 1.2 Task Management System
**Status**: ❌ Not Started
**Priority**: High
**Estimated Time**: 2 days

#### Implementation Tasks
- [ ] **Task Dashboard Enhancement** (`/dashboard/worker/tasks`)
  - [ ] Comprehensive task list with priority sorting
  - [ ] Task filtering (Today, This Week, Overdue, Completed)
  - [ ] Task assignment and delegation tracking
  - [ ] Time logging and hour tracking
  - [ ] Task completion workflow

- [ ] **Task Detail System**
  - [ ] Individual task detail modals
  - [ ] Task dependency tracking
  - [ ] Attachment and note management
  - [ ] Time tracking and logging
  - [ ] Approval and review workflow

- [ ] **Daily/Weekly Task Planning**
  - [ ] Task scheduling calendar view
  - [ ] Workload capacity planning
  - [ ] Priority matrix visualization
  - [ ] Deadline reminder system

#### Testing Requirements
- [ ] **Unit Tests**: Task sorting, filtering, time calculations
- [ ] **Integration Tests**: Task assignment and completion workflow
- [ ] **E2E Tests**: Complete task management workflow (8-10 tests)
  - [ ] Task list display and filtering
  - [ ] Task completion and status updates
  - [ ] Time logging functionality
  - [ ] Calendar integration
  - [ ] Priority management

---

## Phase 2: Time Tracking & Reporting System ❌
**Priority**: High
**Estimated Time**: 3-4 days

### 2.1 Time Tracking System
**Status**: ❌ Not Started
**Priority**: High
**Estimated Time**: 2 days

#### Implementation Tasks
- [ ] **Time Logging Interface** (`/dashboard/worker/timesheet`)
  - [ ] Daily time entry with project/task breakdown
  - [ ] Timer functionality for active work tracking
  - [ ] Time approval and submission workflow
  - [ ] Overtime tracking and alerts
  - [ ] Time correction and edit capabilities

- [ ] **Timesheet Management**
  - [ ] Weekly/monthly timesheet views
  - [ ] Bulk time entry capabilities
  - [ ] Time validation and error checking
  - [ ] Manager approval workflow
  - [ ] Time reporting and export

- [ ] **Integration with Project/Task System**
  - [ ] Automatic time attribution to projects
  - [ ] Task-based time tracking
  - [ ] Progress calculation based on logged hours
  - [ ] Billable vs non-billable hour categorization

#### Testing Requirements
- [ ] **Unit Tests**: Time calculations, validation rules, overtime alerts
- [ ] **Integration Tests**: Time logging with project/task integration
- [ ] **E2E Tests**: Complete time tracking workflow (8-10 tests)
  - [ ] Time entry and editing
  - [ ] Timer functionality
  - [ ] Timesheet submission
  - [ ] Approval workflow
  - [ ] Reporting accuracy

---

### 2.2 Performance Reporting System
**Status**: ❌ Not Started
**Priority**: Medium
**Estimated Time**: 2 days

#### Implementation Tasks
- [ ] **Personal Performance Dashboard** (`/dashboard/worker/performance`)
  - [ ] Key performance indicators (KPIs) display
  - [ ] Productivity metrics and trends
  - [ ] Goal tracking and achievement visualization
  - [ ] Performance history and analytics
  - [ ] Comparative performance analysis

- [ ] **Report Generation System**
  - [ ] Weekly/monthly performance reports
  - [ ] Project completion reports
  - [ ] Time utilization reports
  - [ ] Custom report builder
  - [ ] PDF export functionality

- [ ] **Goal Setting and Tracking**
  - [ ] Personal goal creation and management
  - [ ] Progress tracking against objectives
  - [ ] Achievement milestone celebrations
  - [ ] Performance improvement recommendations

#### Testing Requirements
- [ ] **Unit Tests**: Performance calculations, goal tracking, report generation
- [ ] **Integration Tests**: Performance data aggregation
- [ ] **E2E Tests**: Complete performance reporting workflow (6-8 tests)
  - [ ] Performance dashboard display
  - [ ] Goal creation and tracking
  - [ ] Report generation and export
  - [ ] Analytics accuracy

---

## Phase 3: Communication & Collaboration System ❌
**Priority**: Medium
**Estimated Time**: 3-4 days

### 3.1 Team Communication Interface
**Status**: ❌ Not Started
**Priority**: Medium
**Estimated Time**: 2 days

#### Implementation Tasks
- [ ] **Message Center** (`/dashboard/worker/messages`)
  - [ ] Internal messaging system with team members
  - [ ] Group chat functionality for projects
  - [ ] Message threads and conversation history
  - [ ] File sharing capabilities
  - [ ] Notification and alert system

- [ ] **Announcement System**
  - [ ] Company-wide announcements display
  - [ ] Team-specific notifications
  - [ ] Urgent alert handling
  - [ ] Announcement history and archive
  - [ ] Read receipt tracking

- [ ] **Collaboration Tools**
  - [ ] Shared workspace for project collaboration
  - [ ] Document sharing and version control
  - [ ] Real-time collaboration indicators
  - [ ] Comment and feedback system

#### Testing Requirements
- [ ] **Unit Tests**: Message delivery, notification triggers, file handling
- [ ] **Integration Tests**: Multi-user communication flows
- [ ] **E2E Tests**: Complete communication workflow (8-10 tests)
  - [ ] Message sending and receiving
  - [ ] Group chat functionality
  - [ ] File sharing
  - [ ] Notification system
  - [ ] Announcement display

---

### 3.2 Issue Reporting & Support System
**Status**: ❌ Not Started
**Priority**: Medium
**Estimated Time**: 1-2 days

#### Implementation Tasks
- [ ] **Issue Reporting Interface** (`/dashboard/worker/support`)
  - [ ] Issue/bug reporting form with categorization
  - [ ] Equipment malfunction reporting
  - [ ] Safety incident reporting
  - [ ] Priority level assignment
  - [ ] Attachment and photo upload

- [ ] **Support Ticket Tracking**
  - [ ] Ticket status tracking and updates
  - [ ] Communication thread with support team
  - [ ] Resolution timeline tracking
  - [ ] Follow-up and feedback system
  - [ ] Issue history and knowledge base

- [ ] **Emergency Reporting System**
  - [ ] Emergency contact integration
  - [ ] Urgent issue escalation
  - [ ] Safety protocol activation
  - [ ] Incident documentation

#### Testing Requirements
- [ ] **Unit Tests**: Issue categorization, priority assignment, escalation rules
- [ ] **Integration Tests**: Support workflow integration
- [ ] **E2E Tests**: Complete support system workflow (6-8 tests)
  - [ ] Issue submission
  - [ ] Ticket tracking
  - [ ] Emergency reporting
  - [ ] Resolution workflow

---

## Phase 4: Schedule & Resource Management System ❌
**Priority**: Low-Medium
**Estimated Time**: 3-4 days

### 4.1 Schedule Management
**Status**: ❌ Not Started
**Priority**: Medium
**Estimated Time**: 2 days

#### Implementation Tasks
- [ ] **Personal Calendar Interface** (`/dashboard/worker/schedule`)
  - [ ] Personal work schedule display
  - [ ] Shift planning and management
  - [ ] Vacation and leave request system
  - [ ] Meeting and appointment scheduling
  - [ ] Calendar integration with projects/tasks

- [ ] **Team Schedule Coordination**
  - [ ] Team availability visibility
  - [ ] Shift swapping requests
  - [ ] Meeting room booking
  - [ ] Resource scheduling coordination
  - [ ] Schedule conflict resolution

- [ ] **Mobile-Responsive Schedule View**
  - [ ] Mobile-optimized calendar interface
  - [ ] Quick schedule updates
  - [ ] Push notifications for schedule changes
  - [ ] Offline schedule access

#### Testing Requirements
- [ ] **Unit Tests**: Schedule calculations, conflict detection, availability checks
- [ ] **Integration Tests**: Team schedule coordination
- [ ] **E2E Tests**: Complete schedule management workflow (8-10 tests)
  - [ ] Schedule viewing and editing
  - [ ] Leave request submission
  - [ ] Team coordination features
  - [ ] Mobile responsiveness

---

### 4.2 Resource & Equipment Management
**Status**: ❌ Not Started
**Priority**: Low
**Estimated Time**: 1-2 days

#### Implementation Tasks
- [ ] **Equipment Assignment Tracking** (`/dashboard/worker/equipment`)
  - [ ] Personal equipment inventory
  - [ ] Equipment checkout/checkin system
  - [ ] Maintenance request submission
  - [ ] Equipment status tracking
  - [ ] Usage history and documentation

- [ ] **Resource Request System**
  - [ ] Material and supply requests
  - [ ] Equipment booking and reservation
  - [ ] Resource approval workflow
  - [ ] Inventory level visibility
  - [ ] Request tracking and fulfillment

#### Testing Requirements
- [ ] **Unit Tests**: Equipment tracking, resource calculations
- [ ] **Integration Tests**: Resource request workflow
- [ ] **E2E Tests**: Complete resource management workflow (4-6 tests)
  - [ ] Equipment assignment
  - [ ] Resource requests
  - [ ] Maintenance reporting

---

## Phase 5: Mobile Optimization & Offline Capabilities ❌
**Priority**: High (for field workers)
**Estimated Time**: 2-3 days

### 5.1 Mobile-First Enhancements
**Status**: ❌ Not Started
**Priority**: High
**Estimated Time**: 2 days

#### Implementation Tasks
- [ ] **Mobile-Optimized Interface**
  - [ ] Touch-friendly UI components
  - [ ] Responsive design for all screen sizes
  - [ ] Fast loading on mobile networks
  - [ ] Gesture-based navigation
  - [ ] Quick action shortcuts

- [ ] **Progressive Web App (PWA) Features**
  - [ ] Offline capability for essential features
  - [ ] App-like installation on mobile devices
  - [ ] Push notification support
  - [ ] Background sync capabilities
  - [ ] Cached data management

- [ ] **Field Work Optimizations**
  - [ ] Quick task status updates
  - [ ] Photo capture and upload
  - [ ] GPS location tagging
  - [ ] Barcode/QR code scanning
  - [ ] Voice note recording

#### Testing Requirements
- [ ] **Mobile Testing**: Cross-device compatibility testing
- [ ] **Performance Testing**: Mobile network performance
- [ ] **E2E Tests**: Mobile user workflows (6-8 tests)
  - [ ] Mobile navigation
  - [ ] Offline functionality
  - [ ] Photo upload
  - [ ] Quick actions

---

## Technical Implementation Guidelines

### Architecture Standards
- **State Management**: TanStack Query for server state, React hooks for local state
- **Forms**: React Hook Form + Zod validation
- **Styling**: Tailwind CSS with Shadcn/ui components
- **Data Fetching**: RESTful API with Supabase
- **Authentication**: Supabase Auth with role-based access control
- **Real-time Updates**: Supabase Realtime for live updates

### Code Quality Requirements
- **TypeScript**: Strict typing for all components
- **Testing**: 85%+ code coverage requirement
- **Documentation**: JSDoc comments for all public functions
- **Performance**: Core Web Vitals compliance
- **Accessibility**: WCAG 2.1 AA compliance
- **Mobile Performance**: Lighthouse mobile score > 90

### File Structure Convention
```
src/
├── app/dashboard/worker/
│   ├── projects/                 # Project management pages
│   ├── tasks/                    # Task management pages
│   ├── timesheet/               # Time tracking pages
│   ├── performance/             # Performance reporting
│   ├── messages/                # Communication pages
│   ├── support/                 # Issue reporting
│   ├── schedule/                # Schedule management
│   └── equipment/               # Resource management
├── components/worker/           # Worker-specific components
│   ├── project/                 # Project components
│   ├── task/                    # Task components
│   ├── time/                    # Time tracking components
│   ├── communication/           # Message components
│   └── mobile/                  # Mobile-specific components
├── lib/worker/                  # Worker utilities
│   ├── api/                     # API functions
│   ├── utils/                   # Helper functions
│   ├── hooks/                   # Custom hooks
│   └── validations/             # Form schemas
└── types/worker.ts              # Worker-specific types
```

---

## Database Schema Requirements

### New Tables Required
```sql
-- Projects table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'active',
  start_date DATE NOT NULL,
  end_date DATE,
  progress INTEGER DEFAULT 0,
  assigned_workers UUID[],
  project_manager_id UUID REFERENCES profiles(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tasks table
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  priority VARCHAR(20) DEFAULT 'medium',
  assigned_to UUID REFERENCES profiles(id),
  due_date TIMESTAMP,
  estimated_hours INTEGER,
  actual_hours INTEGER DEFAULT 0,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Time entries table
CREATE TABLE time_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id UUID REFERENCES profiles(id),
  project_id UUID REFERENCES projects(id),
  task_id UUID REFERENCES tasks(id),
  hours_logged DECIMAL(5,2) NOT NULL,
  work_date DATE NOT NULL,
  description TEXT,
  is_billable BOOLEAN DEFAULT true,
  status VARCHAR(50) DEFAULT 'pending',
  approved_by UUID REFERENCES profiles(id),
  approved_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Messages table
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES profiles(id),
  recipient_id UUID REFERENCES profiles(id),
  project_id UUID REFERENCES projects(id),
  subject VARCHAR(255),
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  message_type VARCHAR(50) DEFAULT 'direct',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Support tickets table
CREATE TABLE support_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id UUID REFERENCES profiles(id),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(100),
  priority VARCHAR(20) DEFAULT 'medium',
  status VARCHAR(50) DEFAULT 'open',
  assigned_to UUID REFERENCES profiles(id),
  resolved_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Equipment assignments table
CREATE TABLE equipment_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id UUID REFERENCES profiles(id),
  equipment_name VARCHAR(255) NOT NULL,
  equipment_id VARCHAR(100),
  assigned_date DATE NOT NULL,
  return_date DATE,
  status VARCHAR(50) DEFAULT 'assigned',
  condition_notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## Testing Strategy

### Testing Framework Setup
- **Unit Testing**: Jest + React Testing Library
- **Integration Testing**: Jest + MSW for API mocking
- **E2E Testing**: Playwright
- **Mobile Testing**: Playwright mobile emulation
- **Performance Testing**: Lighthouse CI

### Testing Requirements by Phase

#### Phase 1 Testing Checklist
- [ ] Project CRUD operations work correctly
- [ ] Task management and status updates function properly
- [ ] Progress tracking calculations are accurate
- [ ] Project/task filtering works correctly
- [ ] Modal interactions function smoothly
- [ ] File upload and document management work

#### Phase 2 Testing Checklist
- [ ] Time logging and calculations are accurate
- [ ] Timer functionality works correctly
- [ ] Timesheet submission and approval workflow functions
- [ ] Performance metrics calculations are correct
- [ ] Report generation produces accurate data
- [ ] Goal tracking updates properly

#### Phase 3 Testing Checklist
- [ ] Message sending and receiving work correctly
- [ ] Group chat functionality operates smoothly
- [ ] File sharing capabilities function properly
- [ ] Issue reporting and tracking work correctly
- [ ] Support ticket workflow functions properly
- [ ] Emergency reporting triggers correctly

#### Phase 4 Testing Checklist
- [ ] Schedule viewing and editing work correctly
- [ ] Leave request workflow functions properly
- [ ] Team coordination features work smoothly
- [ ] Equipment assignment tracking is accurate
- [ ] Resource request workflow functions correctly

#### Phase 5 Testing Checklist
- [ ] Mobile responsiveness across all devices
- [ ] Offline functionality works as expected
- [ ] PWA features function correctly
- [ ] Photo upload and GPS tagging work
- [ ] Performance meets mobile standards

---

## Quality Assurance Checklist

### Code Review Requirements
- [ ] TypeScript strict mode compliance
- [ ] Error handling implemented for all user actions
- [ ] Loading states for all async operations
- [ ] Proper permission checks on all worker functions
- [ ] Input validation on both client and server
- [ ] Audit logging for sensitive operations

### Performance Requirements
- [ ] Page load times < 3 seconds (2 seconds on desktop)
- [ ] Mobile performance scores > 90 in Lighthouse
- [ ] Table rendering with pagination for large datasets
- [ ] Optimistic updates for better UX
- [ ] Proper caching strategy for static data
- [ ] Image optimization for all assets

### Security Requirements
- [ ] Role-based access control enforced
- [ ] Worker data isolation (workers only see their data)
- [ ] SQL injection prevention
- [ ] XSS protection implemented
- [ ] CSRF protection enabled
- [ ] Sensitive data encryption
- [ ] Audit trail for worker actions

### Mobile & Accessibility Requirements
- [ ] Touch-friendly interface design
- [ ] Proper contrast ratios for outdoor visibility
- [ ] Screen reader compatibility
- [ ] Keyboard navigation support
- [ ] Voice input support where applicable
- [ ] Offline functionality for essential features

---

## Risk Management

### High-Risk Areas
1. **Time Tracking Accuracy**: Incorrect time logging affecting payroll
2. **Mobile Performance**: Poor performance on field devices
3. **Offline Functionality**: Data loss when connectivity is poor
4. **Equipment Tracking**: Misassignment or loss of equipment
5. **Safety Reporting**: Delayed or missed safety incident reporting

### Mitigation Strategies
- Comprehensive time validation and approval workflows
- Extensive mobile device testing across different network conditions
- Robust offline data sync and conflict resolution
- Regular equipment audit and tracking reports
- Emergency escalation protocols for critical safety issues

---

## Success Criteria & Metrics

### Functional Success Metrics
- [ ] All worker tasks can be completed without supervisor assistance
- [ ] Time logging accuracy > 95%
- [ ] Mobile app usage > 70% of total usage
- [ ] Task completion rate improvement > 30%
- [ ] Issue resolution time reduced by 40%

### Performance Success Metrics
- [ ] Worker dashboard loads in < 3 seconds on mobile
- [ ] 99.5% uptime for worker functions
- [ ] Mobile Lighthouse score > 90
- [ ] Worker satisfaction score > 4.2/5

### Business Success Metrics
- [ ] Worker productivity increase > 25%
- [ ] Administrative overhead reduced by 35%
- [ ] Equipment tracking accuracy > 98%
- [ ] Safety incident response time reduced by 50%
- [ ] Worker engagement score improvement > 20%

---

## Deployment & Rollout Plan

### Pre-Deployment Checklist
- [ ] All unit tests passing
- [ ] Integration tests passing
- [ ] E2E tests passing including mobile scenarios
- [ ] Performance benchmarks met on mobile devices
- [ ] Security audit completed
- [ ] Mobile device compatibility verified
- [ ] Documentation and training materials prepared

### Rollout Strategy
1. **Pilot Testing** (Select group of 5-10 workers)
2. **Office Workers First** (Less mobile dependency)
3. **Field Workers** (After mobile optimization verified)
4. **Full Production** (All workers)

### Training Requirements
- [ ] Worker onboarding videos
- [ ] Mobile app usage guide
- [ ] Troubleshooting documentation
- [ ] Manager training for approval workflows

---

## Maintenance & Support Plan

### Regular Maintenance Tasks
- Weekly mobile performance monitoring
- Monthly user feedback review
- Quarterly mobile device compatibility testing
- Semi-annual security audits

### Support Structure
- Primary developer: Technical issues and mobile optimization
- Product owner: Feature requirements and worker feedback
- Field support team: Mobile device and connectivity issues
- DevOps team: Infrastructure and deployment

---

## Conclusion

This blueprint provides a comprehensive roadmap for implementing a robust, mobile-optimized, and field-worker-friendly dashboard for the McDermott Investor Platform. The focus on mobile-first design and offline capabilities ensures workers can be productive regardless of connectivity conditions.

**Next Steps:**
1. Review and approve this blueprint with special attention to mobile requirements
2. Set up mobile testing infrastructure
3. Begin Phase 1 implementation with mobile-responsive design
4. Establish field testing protocols
5. Begin development sprints with continuous mobile testing

---

**Document Status**: Living Document - Updated as development progresses
**Last Updated**: August 29, 2025 - Initial Blueprint Creation
**Next Review**: September 5, 2025

---

## Development Notes

### Key Differentiators from Admin/Investor Dashboards
1. **Mobile-First Approach**: Essential for field workers
2. **Offline Capabilities**: Critical for remote work environments
3. **Time Tracking Integration**: Core business requirement
4. **Equipment Management**: Industry-specific need
5. **Safety Reporting**: Regulatory compliance requirement
6. **Real-time Communication**: Team coordination necessity

### Implementation Priorities
- Phase 1 (Project/Task Management) is critical for basic productivity
- Phase 2 (Time Tracking) is essential for payroll and billing
- Phase 5 (Mobile Optimization) should be integrated throughout, not left to end
- Communication features (Phase 3) important for team coordination
- Resource management (Phase 4) can be simplified initially

**Ready for Development**: This blueprint is ready for implementation with Phase 1 as the starting point, keeping mobile optimization as a continuous consideration throughout all phases.