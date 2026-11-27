# MAULI WEB CO.
### Premium International Web Design & Development Agency
**Web Design. Development. Digital Growth.**

---

## 1. Agency Overview & Strategic Positioning

**MAULI WEB CO.** is a modern, international digital agency engineering websites and web applications for visionary brands worldwide across North America, Europe, the United Kingdom, and Asia-Pacific.

Unlike traditional dev shops that dogmatically push custom code or template agencies that force restrictive builders onto complex architectures, **Mauli Web Co. operates on vendor-neutral platform craftsmanship**. The agency delivers three core development approaches:

1. **Custom-Coded Web Applications & SaaS**: Built from scratch using Next.js 14 App Router, TypeScript, Tailwind CSS, and MongoDB for companies requiring bespoke business logic, unique computational pipelines, and sub-100ms response times.
2. **Wix Studio Development**: High-impact fluid responsive web layouts, custom Velo JavaScript logic, integrated Wix Stores e-commerce, and appointment booking systems with total client management autonomy.
3. **Squarespace Design & Portfolios**: Curated editorial elegance, pristine typography pairs, Fluid Engine customization, and maintenance-free infrastructure for architects, boutique studios, consultants, and luxury brands.

---

## 2. Technology Stack

- **Framework**: Next.js 14 (App Router, Server Actions & Server Components)
- **Language**: TypeScript (Strict mode enabled)
- **Styling**: Tailwind CSS with custom agency design system tokens (Navy `#102A56`, Royal Blue `#2563EB`, Sky Blue `#60A5FA`, Light Background `#F8FAFC`)
- **Typography**: Manrope for headings, Inter for body copy
- **Database**: MongoDB Native Driver with auto-reconnecting client and resilient local offline storage
- **Authentication**: Secure HTTP-only signed JWT session cookies with bcrypt password hashing
- **Validation**: React Hook Form with Zod schemas
- **Image Management**: Cloudinary image upload API with local base64 fallback
- **SEO & Performance**: Dynamic Open Graph metadata, dynamic XML sitemap (`/sitemap.xml`), and `robots.txt`

---

## 3. Public Website Pages

- **Homepage (`/`)**:
  - Hero section with headline: *"Websites That Turn Your Vision Into Digital Reality."*
  - Supporting text: *"We design and develop exceptional digital experiences for businesses worldwide — from custom-coded applications to beautiful Wix and Squarespace websites."*
  - Project inquiry CTAs (*"Explore Our Work"* & *"Start Your Project"*)
  - Trusted technology and platform section
  - Services overview
  - Featured portfolio showcase
  - Why Choose Mauli Web Co.
  - Development Process (5-phase transparent delivery methodology)
  - Platform comparison matrix: Custom vs. Wix vs. Squarespace
  - Editable starting-point pricing section
  - Verified client testimonial policy & showcase
  - Frequently Asked Questions (FAQ) accordion
  - High-conversion final CTA
  - Professional international footer
- **Services (`/services`)**: Comprehensive deep dive into Custom Web Applications, Wix Studio, Squarespace Design, and Platform Selection Advisory with full comparison matrix.
- **Portfolio (`/portfolio`)**: Dynamic showcase with live category and platform filtering (*All Projects, Custom Development, Wix, Squarespace, E-commerce, Business, Portfolio, Web Applications*) and search.
- **Project Case Study Details (`/portfolio/[slug]`)**: Rich editorial project pages featuring platform badges, challenge and solution narratives, key features checklist, tech stack chips, and image galleries.
- **About Us (`/about`)**: Agency founding story, platform-agnostic craftsmanship philosophy, international reach, and client guarantees.
- **Contact & Client Acquisition (`/contact`)**: Multi-step project inquiry form collecting client name, work email, company, website type, preferred platform (Custom Development, Wix, Squarespace, or *"Not Sure — Recommend the Best Platform"*), project description, budget range, deadline, and reference URL.
- **Privacy Policy (`/privacy`)** & **Terms & Conditions (`/terms`)**.

---

## 4. Admin Dashboard & CMS (`/admin`)

Protected by secure authentication (`/admin/login`).

### Pre-configured Administrator Credentials:
- **Email**: `admin@mauliweb.co`
- **Password**: `AdminMauli2026!`

### Admin Modules:
1. **Overview & Analytics (`/admin`)**:
   - Total Leads, New Leads, Won Projects pipeline tracking
   - Total Projects, Published Projects, Draft Concepts
   - Platform balance breakdown (Custom Code vs. Wix vs. Squarespace)
   - Recent client inquiries feed with quick status pills
2. **Portfolio Management (`/admin/portfolio`)**:
   - Full CRUD table with image thumbnails, platform badges, category, featured toggles, draft/published quick toggles, placeholder indicators, and deletion confirmation dialog.
3. **Add Project (`/admin/portfolio/new`) & Edit Project (`/admin/portfolio/[id]/edit`)**:
   - Title, Auto-Slug generator, Short description, Full case study, Industry, Category, Platform selector
   - Image upload with instant preview (Cloudinary with local fallback)
   - Gallery image manager (add/remove multiple images)
   - Live website URL, Technologies tags manager, Key features checklist manager
   - Project duration, Display order, Featured toggle, Draft/Published toggle
   - Placeholder checkbox clearly marking concept showcases
   - SEO metadata title & description
4. **Client Inquiries & Lead CRM (`/admin/inquiries`)**:
   - Status pipeline tabs: `New`, `Contacted`, `Qualified`, `Proposal Sent`, `Won`, `Lost`
   - Real-time inline status dropdown updater
   - Full detail modal displaying client specs, budget, deadline, reference URL
   - Internal Agency Notes editor saving communication logs back to MongoDB
5. **Pricing Management (`/admin/pricing`)**: Edit starting prices, turnaround times, and deliverables.
6. **Services Management (`/admin/services`)**: Edit service descriptions and platform tags.
7. **Website Settings & SEO (`/admin/settings`)**: Agency contact email, phone, international office locations, and default SEO metadata.

---

## 5. Initial Editable DRAFT Showcase Entries

As required, four initial draft showcase projects are pre-seeded in the database:
1. **Maison Élora** — Luxury Fashion E-commerce — *Wix Studio*
2. **Atelier North** — Architecture Portfolio — *Squarespace*
3. **Verde Living** — Wellness & Lifestyle — *Wix Studio*
4. **FlowPilot** — SaaS Dashboard — *Custom Next.js Development*

*Note: In accordance with agency integrity rules, these entries are unpublished concepts by default (`status: draft`) and clearly flagged as `isPlaceholder: true` in the admin dashboard so administrators can customize or replace them with real client case studies at will.*

---

## 6. Development & Production Run Commands

### Installation:
```bash
npm install
```

### Production Build:
```bash
npm run build
```

### Production Run:
```bash
npm run start
```

### Development Server:
```bash
npm run dev
```

### Verification & E2E Test Suite:
```bash
node test-e2e.js
```
