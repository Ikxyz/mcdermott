**Product Requirements Document (PRD)**

**Project Title:** McDermott Investor Platform

**Company:** McDermott International Limited

**Prepared by:** Tovia

**Date:** July 29, 2025

---

### **1. Objective**

To develop a comprehensive investment platform for McDermott International Limited that enables public-facing information display, streamlined investor onboarding, administrative management of investor and worker accounts, and investment plan management with ROI tracking.

---

### **2. Background & Rationale**

McDermott International Limited is expanding its digital infrastructure to provide investors with a transparent, accessible portal for understanding company operations and investment opportunities. The platform aims to:

* Present company information and values
* Offer attractive investment plans
* Enable investors to track their portfolio
* Allow internal staff (admin/workers) to manage data seamlessly

---

### **3. Scope**

#### **Phase 1: Frontend (Investor-Facing Platform)**

**Goal:** Display key company information, promote investment plans, and collect inquiries.

##### **Sections:**

* **Company Information:**
  * About, History, Our Team, Governance, Commitments, Objectives, Careers
* **Solutions Overview:**
  * Our Solutions, Energy Transition, Onshore & Offshore Work
  * Investment categories: Minor, Majority, Financial Independence
  * Why Invest With Us
  * Investment Plan Display with ROI
* **Sustainability Reports:**
  * Contract Reporting, Investor Impact, Global Economic Contributions
* **Broker Information:**
  * Broker list with investment options and ROI
* **Media Gallery:**
  * Slideshows of McDermott facilities and rigs
* **Contact Us:**
  * Static info and live chat widget

#### **Phase 2: Backend (Admin, Worker, and Investor Panels)**

**Goal:** Enable platform control, data input, and portfolio visibility for investors and staff.

##### **Admin Portal**

* Admin login & dashboard
* Worker profile creation and management
* Investor profile creation and management
* Investment plan definition (price, duration, ROI)
* PDF statement generator (1–3 yrs)
* Token generation and withdrawal status update

##### **Worker Portal**

* Sign-in with username/password
* Profile details view only (editable by admin only)

##### **Investor Portal**

* Sign-in with email/password
* View profile details
* View investment plans
* Track ROI
* Request withdrawal:
  * Enter amount
  * Provide banking or crypto wallet details
  * Enter required token from admin
* See withdrawal status (Processing, Pending, Can’t Withdraw, Complete)

---

### **4. Functional Requirements**

#### **Authentication & Authorization**

* Workers: Username/Password login
* Investors: Email/Password login
* Admin: Separate secure login

#### **Data Inputs**

* Workers: Name, origin, contract info, contact info, status
* Investors: Name, origin, address, investment details, ID, contact info
* Investment Plans: Tiered plan data with ROI logic

#### **PDF Generation**

* PDF download of investment statements for 1, 2, or 3 years

#### **Live Chat**

* Chat widget on contact page (e.g., Tawk.to or Intercom integration)

---

### **5. Non-Functional Requirements (NFRs)**

* Mobile responsive design
* Role-based access controls
* Minimal latency in dashboard stats updates
* Cloud storage for investor documents (e.g., Firebase, AWS S3)

---

### **6. Assumptions**

* Superbase will be used for authentication and backend data
* Admins can issue tokens manually
* PDF generation will use server-side rendering (e.g., Puppeteer/DocRaptor)

---

### **7. Success Metrics**

* MVP deployed within 6–8 weeks
* 100+ verified investors within first 3 months
* PDF generation accuracy: 100%
* 99% uptime and accessibility

---

### **8. Timeline**

| **Milestone**            | **Target Date** |
| ------------------------------ | --------------------- |
| MVP Feature Breakdown Complete | Aug 5, 2025           |
| Frontend Completion            | Aug 20, 2025          |
| Backend Completion             | Sept 10, 2025         |
| Internal Testing               | Sept 15–22, 2025     |
| Launch                         | Sept 30, 2025         |

---

### **9. Appendix**

**Investment Plans Table:**

| **Tier** | **Investment Amount** | **Duration** | **ROI** |
| -------------- | --------------------------- | ------------------ | ------------- |
| 1              | $5,000 – $10,000           | 30 Days            | 10%           |
| 2              | $10,000 – $25,000          | 60 Days            | 15%           |
| 3              | $25,000 – $50,000          | 90 Days            | 20%           |
| 4              | $50,000 – $100,000         | 150 Days           | 25%           |
| 5              | $100,000 – $500,000        | 210 Days           | 30%           |
| 6              | $500,000 – $1,000,000      | 300 Days           | 35%           |
| 7              | $1,000,000 – $5,000,000    | 365 Days           | 40%           |
| 8              | $5,000,000 – $10,000,000   | 510 Days           | 45%           |

---

**End of PRD**
