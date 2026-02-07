---
id: "2"
title: "premium-todo-frontend-spec"
stage: "spec"
date_iso: "2026-02-07"
surface: "agent"
model: "Claude Opus"
feature: "premium-todo-frontend"
branch: "1-premium-todo-frontend"
user: "user"
command: "/sp.specify"
labels: ["frontend", "ui", "ux", "todo-app", "shadcn", "nextjs"]
links:
  spec: "../specs/1-premium-todo-frontend/spec.md"
  ticket: null
  adr: null
  pr: null
files_yaml:
  - "specs/1-premium-todo-frontend/spec.md"
  - "specs/ui/pages.md"
  - "specs/ui/components.md"
  - "frontend/CLAUDE.md"
  - "specs/1-premium-todo-frontend/checklists/requirements.md"
tests_yaml: []
---

# Prompt History Record: Premium Todo Frontend Specification

## PROMPT_TEXT

```
Create a premium, professional frontend for a Todo application using Next.js 16+, shadcn/ui, and following specific UI guidelines to create a high-quality dashboard-style interface that looks like a premium SaaS product. The implementation should follow these strict UI guidelines:

1. Use **shadcn/ui** as the component library (install via CLI: npx shadcn-ui@latest init) → Why? It gives pixel-perfect, accessible, customizable components with beautiful defaults. → Add these components first: button, card, input, textarea, dialog (modal), dropdown-menu, sheet (sidebar), badge, checkbox, toast, avatar, separator, tabs, skeleton (loading), tooltip, etc. → Theme: Use default shadcn dark/light mode support (via next-themes or built-in)

2. Color Palette (premium feel): - Primary: indigo-600 / indigo-500 (or violet-600 for modern vibe) - Accent: emerald-500 or teal-500 for completed tasks - Background: slate-50 / slate-900 (light/dark) - Text: slate-900 / slate-100 - Subtle borders & shadows: Use shadcn's card shadows, minimal elevation - Gradients: subtle bg-gradient-to-br where appropriate (e.g. hero or add button)

3. Typography & Spacing: - Font: Use Geist (Vercel's font) or Inter — install via next/font - Headings: font-bold tracking-tight - Body: text-base leading-6 - Consistent spacing: Use 4px scale (p-4, gap-6, space-y-8 etc.) - Rounded corners: md (default shadcn) or lg for cards

4. Layout & Structure (Dashboard Style): - Root layout: Sidebar (collapsible on mobile) + Top navbar + Main content area - Sidebar: - Logo / App name at top - Links: Dashboard, All Tasks, Completed, Pending, Add New Task (prominent button) - User avatar + logout at bottom - Navbar: App name, Theme toggle (sun/moon), User menu (profile, settings, logout) - Main content: - Header: "My Tasks" + Add Task button (floating or prominent) - Task list: Grid or stacked cards - Each task: Card with checkbox (left), title (bold), description (muted), due/completed badge, edit/delete icons (hover only) - Completed tasks: line-through + green accent - Empty state: Beautiful illustration or message + "Create your first task" - Add/Edit Task: Dialog/Modal with clean form (title required, description textarea, submit button)

5. Animations & Micro-interactions (subtle, not overdone): - Fade-in on page load (framer-motion or tailwind animate) - Hover scale 1.02 + shadow-md on cards - Checkbox toggle: smooth scale + color change - Toast notifications for success/error (using sonner or shadcn toast)

6. Responsiveness: - Mobile: Sidebar becomes sheet/drawer (triggered by hamburger) - Tablet/Desktop: Sidebar fixed or collapsible - All components mobile-first via Tailwind

7. Extra Polish (to make it stand out): - Dark mode toggle with smooth transition - Loading skeletons for task list - Confetti on completing a task (optional, using canvas-confetti) - Drag & drop reordering? (optional, but nice if time allows – dnd-kit) - Progress indicator: e.g. circular progress % tasks completed in header

Implementation Order – Small, Reviewable Steps: 1. Install shadcn/ui + required components (list them) 2. Set up fonts (Geist/Inter) + dark mode (next-themes) 3. Create root layout with Sidebar + Navbar + main content wrapper 4. Build Auth pages first: Login & Signup (beautiful centered cards, shadcn form) 5. Build Dashboard / Tasks page (protected) 6. Create TaskCard component 7. Create TaskForm (in Dialog for add/edit) 8. Empty state + Add button logic 9. Add theme toggle + user menu 10. Polish: animations, toasts, skeletons

Rules: - Server components by default, 'use client' only where interactivity needed - All API calls (later) go through /lib/api.ts with JWT header - No ugly inline styles — everything via Tailwind + shadcn - Comment code: // why this class / structure - After each major component/page: "Finished [X]. Looks professional? Ready for next?" 

Start NOW: First create/update these spec files to reflect premium UI vision: - @specs/ui/pages.md → describe pages & layouts (login, signup, dashboard, task detail if needed) - @specs/ui/components.md → list all shadcn + custom components with style notes - @frontend/CLAUDE.md → add UI guidelines section (colors, fonts, shadcn priority, polish rules)
```

## RESPONSE_TEXT

I have successfully created the feature specification and supporting UI documentation for the premium Todo frontend application:

1. Created the main feature specification at `specs/1-premium-todo-frontend/spec.md` with:
   - User stories for authentication, task management, and premium UI/UX
   - Functional requirements covering registration, login, task operations, and responsive design
   - Success criteria with measurable outcomes

2. Created the UI pages specification at `specs/ui/pages.md` with:
   - Detailed descriptions of authentication pages (login/signup)
   - Dashboard and task management pages
   - Modal/dialog specifications
   - Responsive behavior guidelines

3. Created the UI components specification at `specs/ui/components.md` with:
   - List of required shadcn/ui components
   - Custom components specifications (TaskCard, TaskForm, etc.)
   - Color palette and typography implementation guidelines
   - Animation and motion guidelines

4. Updated the frontend guidelines at `frontend/CLAUDE.md` with:
   - Tech stack recommendations
   - UI guidelines following the specified design system
   - Implementation order and quality checks
   - API integration requirements

5. Created a quality checklist at `specs/1-premium-todo-frontend/checklists/requirements.md` to validate the specification.

The specifications fully incorporate the requested design guidelines including shadcn/ui components, the specified color palette, typography standards, layout structure, animations, and responsiveness requirements. The implementation follows the recommended order for creating a professional, high-quality Todo application frontend.

## OUTCOME

Successfully created comprehensive specifications for a premium Todo frontend application following all the specified UI guidelines. The specifications are ready for the planning phase to begin implementation.