# Frontend Development Guidelines: Todo App

**Project**: Phase II Todo Web App
**Created**: 2026-02-07
**Status**: Active

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Authentication**: Better Auth with JWT plugin
- **State Management**: React hooks, Context API if needed
- **Animations**: Framer Motion (for complex animations) or Tailwind animations
- **Icons**: Lucide React or Radix Icons (compatible with shadcn/ui)

## UI Guidelines

### 1. Component Library Priority
- **Primary**: Use shadcn/ui components for all standard UI elements
- **Rationale**: Pixel-perfect, accessible, customizable components with beautiful defaults
- **Installation**: `npx shadcn-ui@latest init`
- **Required components**: button, card, input, textarea, dialog, dropdown-menu, sheet, badge, checkbox, toast, avatar, separator, tabs, skeleton, tooltip

### 2. Color Palette (Premium Feel)
- **Primary**: indigo-600 / indigo-500 (or violet-600 for modern vibe)
- **Accent**: emerald-500 or teal-500 for completed tasks
- **Background**: slate-50 / slate-900 (light/dark)
- **Text**: slate-900 / slate-100
- **Borders & Shadows**: Use shadcn's default shadows, minimal elevation
- **Gradients**: Subtle bg-gradient-to-br where appropriate (e.g., hero sections or primary buttons)

### 3. Typography & Spacing
- **Font**: Use Geist (Vercel's font) or Inter — install via next/font
- **Headings**: font-bold, tracking-tight
- **Body**: text-base, leading-6
- **Spacing**: Use 4px scale consistently (p-4, gap-6, space-y-8, etc.)
- **Rounded corners**: md (default shadcn) or lg for cards

### 4. Layout Structure (Dashboard Style)
- **Root layout**: Sidebar (collapsible on mobile) + Top navbar + Main content area
- **Sidebar**:
  - Logo/App name at top
  - Navigation links: Dashboard, All Tasks, Completed, Pending
  - Prominent "Add New Task" button
  - User avatar + logout at bottom
- **Navbar**:
  - App name
  - Theme toggle (sun/moon icons)
  - User menu (profile, settings, logout)
- **Main content**:
  - Header: "My Tasks" + Add Task button
  - Task list: Grid or stacked cards
  - Each task: Card with checkbox (left), title (bold), description (muted), status badge, action icons (hover only)

### 5. Animations & Micro-interactions
- **Page load**: Fade-in animation (framer-motion or Tailwind animate)
- **Cards**: Hover scale 1.02 + shadow-md
- **Checkboxes**: Smooth scale + color change on toggle
- **Notifications**: Toast notifications for success/error (using sonner or shadcn toast)
- **Transitions**: Smooth theme transitions

### 6. Responsiveness
- **Mobile**: Sidebar becomes sheet/drawer (triggered by hamburger menu)
- **Tablet/Desktop**: Sidebar fixed or collapsible
- **All components**: Mobile-first approach via Tailwind

### 7. Extra Polish Features
- **Dark mode**: Toggle with smooth transition
- **Loading states**: Skeleton screens for task lists
- **Confetti**: Optional celebration on task completion (canvas-confetti)
- **Progress indicator**: Circular progress showing % tasks completed in header

## Development Rules

### Code Structure
- **Server components**: Default for all components unless interactivity is needed
- **Client components**: Only where interactivity is required, marked with `'use client'`
- **API calls**: All requests go through `/lib/api.ts` with JWT header
- **No inline styles**: Everything via Tailwind classes + shadcn/ui
- **Comments**: Use `// why this class / structure` to explain non-obvious decisions

### Implementation Order
1. Install shadcn/ui + required components
2. Set up fonts (Geist/Inter) + dark mode (next-themes)
3. Create root layout with Sidebar + Navbar + main content wrapper
4. Build Auth pages first: Login & Signup (centered cards with shadcn forms)
5. Build Dashboard / Tasks page (protected route)
6. Create TaskCard component
7. Create TaskForm (in Dialog for add/edit)
8. Implement empty state + Add button logic
9. Add theme toggle + user menu
10. Polish: animations, toasts, skeletons

### Quality Checks
- After each major component/page: "Finished [X]. Looks professional? Ready for next?"
- Ensure all components follow the design system
- Verify responsive behavior on different screen sizes
- Test accessibility features
- Confirm all API interactions work with JWT authentication

## API Integration
- All API calls must include Authorization header with JWT token
- Handle 401/403/404 errors appropriately
- Show loading states during API operations
- Implement proper error handling with user-friendly messages

## Performance
- Optimize component rendering
- Implement proper loading states
- Use appropriate caching strategies
- Minimize bundle size