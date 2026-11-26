# ⚡ Karishma Sahu — Senior Frontend Developer Portfolio

An attractive, high-performance, and responsive portfolio web application crafted with **React 19**, **Tailwind CSS v4**, and **Vite**, based on the executive resume of **Karishma Sahu**.

---

## 🌟 Highlights & Features

- **Modern Glassmorphic Dark UI**: Deep slate aesthetic (`#0b0f19`) with radiant gradient meshes, glowing neon accents, and backdrop blur.
- **Interactive Hero & Live Tech Config**: Features animated status indicators (*"Available for Senior Frontend Roles"*), quick stats (3+ Years Experience, 6+ Production Platforms, 82% MCA Distinction, NPTEL Top Performer), and an interactive code editor preview (`KarishmaSahu.config.ts`).
- **Core Pillars of Excellence**: Visual breakdown of End-to-End Delivery, Performance & Web Vitals, Cross-Platform Architecture (Web + React Native), and Enterprise/GovTech experience.
- **Interactive Experience Timeline**: Detailed career chronology with expandable roles, achievements, and technology tags for:
  - **IVTEX Corporate Solutions Pvt Ltd** — Senior Frontend Developer (Led Odisha Govt official portals & React Native apps)
  - **FinanceShastra Pvt Ltd** — Frontend Developer (FinTech product, memoization, Figma to code, shared UI component library)
  - **A4CONSERV Pvt Ltd** — Frontend Developer Intern (Responsive layouts, Material UI, agile sprints)
  - **FunctionUp** — Frontend Developer Trainee (7-month intensive bootcamp, 5+ production projects)
- **Interactive Projects Showcase with Filter Tabs**:
  - **AIGRAM** — Citizen Grievance-Redressal Platform with AI Chatbot and RBAC.
  - **NHM (National Health Mission)** — Digital Health Records & Appointment Platform with live link (`nhm.texoriai.com`).
  - **Kankadahad Website** — Regional Cultural Portal with live link (`www.kankadahad.in`).
  - **ASHAKARMI** — Maternal & Child Healthcare Mobile App (React Native).
  - **FinanceShastra Dashboard** — Real-time Financial Analytics Suite.
  - **Clones & Full-Stack Apps** — Twitter Clone, Kanban Board, Google Docs Clone.
  - Includes **Architecture Modals** breaking down full system features.
- **Searchable Skills Matrix**: Categorized across Languages, Frameworks, Groovy Ecosystem & Automation, APIs, Testing, Dev Tools, and Web Vitals, with a live instant search bar.
- **Academic & Certifications Showcase**: Highlights MCA (82% First Class with Distinction) and NPTEL Cloud Computing Top Performer (IIT Consortium).
- **Executive Resume Preview & Print Modal**: One-click printable resume modal formatted cleanly with `@media print` styling for instant PDF generation.
- **Direct Contact Section**: One-click copy email button, phone caller link, LinkedIn/GitHub links, and an interactive message inquiry form with quick inquiry templates.

---

## 🚀 Quick Start Guide

### 1. Run Development Server
From the root folder:
```bash
npm run dev
```
Or inside the `Portfolio` directory:
```bash
cd Portfolio
npm run dev
```

Then open the local URL shown in your terminal (typically `http://localhost:5173/`).

### 2. Build for Production
```bash
npm run build
```

### 3. Preview Production Build
```bash
npm run preview
```

---

## 📂 Project Structure

```
d:\MyPortfolio\
├── package.json                 # Root script runner
├── README.md                    # Documentation
└── Portfolio/
    ├── index.html               # HTML entry with Google Fonts (Plus Jakarta Sans)
    ├── vite.config.js           # Vite + Tailwind CSS v4 configuration
    ├── package.json             # Project dependencies (React 19, Tailwind v4, Lucide)
    └── src/
        ├── App.jsx              # Main application shell
        ├── index.css            # Tailwind CSS directives & scrollbar styling
        ├── data/
        │   └── portfolioData.js # Single source of truth for resume data
        └── components/
            ├── Navbar.jsx       # Sticky blur navigation & mobile drawer
            ├── Hero.jsx         # Hero section, stats, and code card
            ├── About.jsx        # Philosophy & 4 engineering pillars
            ├── Experience.jsx   # Interactive role chronology
            ├── Projects.jsx     # Filterable projects grid & modal
            ├── Skills.jsx       # Searchable skill matrix & category pills
            ├── Education.jsx    # Degrees & NPTEL IIT certification
            ├── Contact.jsx      # Contact cards & interactive form
            ├── ResumeModal.jsx  # Printable executive CV modal
            ├── Icons.jsx        # Custom brand SVG icons (GitHub, LinkedIn)
            └── Footer.jsx       # Footer with back-to-top button
```
