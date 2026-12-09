# SORA — Proactive Academic Companion

**SORA** is a proactive academic companion web application built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. It unifies campus schedules and assignment deadlines, delivers proactive reminders, and prepares AI morning briefings using a Bring-Your-Own-Key (BYOK) workflow.

This repository includes **both color palette variants** of the landing page for side-by-side previewing:
- **`/` (Green Palette):** Default botanical green theme (`#f5f9f4` / `#2e7d5b`).
- **`/blue` (Blue Palette):** Alice Blue to Maya Blue theme (`#E5F0FA` / `#D1E8FC` / `#BDE0FE` / `#A2D2FF` / `#8FC9FF` with `#1D6FB8` accent).

---

## 1. Key Features

- **Animated Hero (`ColdEmailCrowdHero`):** Interactive Open Peeps crowd animation (`20` human characters including local SVGs in `public/peeps/`) with real-time HTML5 `<canvas>` signal/reminder arcs, EN/ID language switcher, and interactive modals for **Sign in / Sign up**, **See how it works**, and navigation previews (`Schedule Sync`, `Reminders`, `AI Briefing`, `BYOK`, `About`).
- **Smart Academic Workflow (`InkOrbitFeatures`):** Interactive 3-card bento featuring the **Unified Campus Sync** & **AI Morning Briefing** flow diagram, **Academic & AI Hub**, and **On-Time Momentum** scrubbable chart.
- **Dual Theme Support (`accent="green" | "blue"`):** Switch seamlessly between the default green theme on `/` and the blue theme on `/blue`.

---

## 2. Tech Stack

- **Framework:** Next.js `16.5.1` (App Router + Turbopack)
- **UI & Language:** React `19.3.1`, TypeScript `^5`
- **Styling & Components:** Tailwind CSS `4.3.3`, shadcn (`base-nova`), `@base-ui/react`, `lucide-react`
- **Animations:** `motion` (`^12` / `15.x`)

---

## 3. System Prerequisites

- **Node.js:** `v20.x` or newer (LTS recommended)
- **npm:** `v10.x` or newer (or `pnpm` / `yarn` / `bun`)
- **Git:** For cloning the repository

---

## 4. Environment Variables

No `.env` file is required to run the landing page preview locally.

---

## 5. Getting Started

Clone the repository, install dependencies, and start the development server:

```bash
git clone https://github.com/raja-yami/Sora-academic-reminder.git
cd Sora-academic-reminder
npm install
npm run dev
```

> **Windows Note:** If `npm install` or `npm run build` encounters a TLS certificate verification error behind a local proxy, set `NODE_OPTIONS=--use-system-ca` before running the command.

---

## 6. Usage & Preview Routes

Once the development server is running, open your browser to:

- **Green Palette (Default):** [http://localhost:3000](http://localhost:3000) (`app/page.tsx`)
- **Blue Palette Preview:** [http://localhost:3000/blue](http://localhost:3000/blue) (`app/blue/page.tsx`)

### Available Scripts

```bash
npm run dev     # Start local development server
npm run build   # Build production bundle
npm run start   # Run production server
npm run lint    # Run ESLint
npx tsc --noEmit # Run TypeScript type check
```

---

## 7. Project Structure

```text
├── app/
│   ├── blue/page.tsx        # Blue palette landing page preview (/blue)
│   ├── globals.css          # Tailwind CSS v4 & theme variables
│   ├── layout.tsx           # Root layout & metadata
│   └── page.tsx             # Default green landing page (/)
├── components/ui/
│   ├── button.tsx
│   ├── cold-email-crowd-hero.tsx
│   ├── demo.tsx             # Shared DemoOne wrapper accepting accent="green" | "blue"
│   └── ink-orbit-features.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── peeps/               # Local monochrome Open Peeps SVG assets
├── components.json          # shadcn configuration
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 8. Demo Credentials

The authentication modal (`Sign in` / `Sign up`) currently runs in client-side preview mode—you can test it with any valid email format and an 8+ character password, or use the **Google** / **GitHub** demo buttons.

---

## 9. License & Acknowledgments

- **Open Peeps** character illustrations by Pablo Stanley (CC0).
- Built with Next.js, Tailwind CSS, shadcn/ui, Lucide Icons, and Motion.
