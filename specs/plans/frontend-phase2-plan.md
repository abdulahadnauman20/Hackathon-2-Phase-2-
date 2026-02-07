# Frontend Implementation Plan – Phase II Todo App

## 1. Overview & Goals

This plan outlines the technical implementation of the premium Todo application frontend. The goal is to create a professional, high-quality dashboard-style UI that rivals SaaS products like Linear or Notion.

### High-level Summary
- Build a Next.js 16+ App Router application with TypeScript and Tailwind CSS
- Implement a professional dashboard UI using shadcn/ui components
- Create authentication flow with Better Auth
- Develop responsive layout with sidebar and navbar
- Implement task management features with polished UX
- Prepare for backend API integration with JWT authentication

### Success Criteria
- Clean, professional UI that looks like a premium SaaS product
- Fully responsive design working on mobile, tablet, and desktop
- Smooth animations and micro-interactions
- Proper authentication flow with protected routes
- Ready-to-integrate API client layer for backend communication
- All components following the specified design system (colors, typography, spacing)

## 2. Prerequisites & Setup

### Folder Structure Reminders
```
frontend/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages (login, signup)
│   ├── (dashboard)/       # Protected dashboard routes
│   │   ├── layout.tsx     # Dashboard layout with sidebar/navbar
│   │   └── page.tsx       # Main dashboard page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page (redirects to dashboard if logged in)
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui components
│   ├── dashboard/        # Dashboard-specific components
│   └── auth/             # Authentication components
├── lib/                  # Utility functions
│   └── api.ts            # API client with JWT handling
├── hooks/                # Custom React hooks
├── types/                # TypeScript type definitions
├── providers/            # React context providers
└── ...
```

### Required Installations
```bash
# Core dependencies
npm install next@latest react react-dom typescript

# Styling
npm install tailwindcss postcss autoprefixer

# UI Components
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card input textarea dialog dropdown-menu sheet badge checkbox toast avatar separator tabs skeleton tooltip

# Fonts
npm install next/font

# Theme management
npm install next-themes

# Icons
npm install lucide-react

# Form handling
npm install react-hook-form zod @hookform/resolvers

# Better Auth
npm install better-auth @better-auth/react

# API utilities
npm install axios

# Animations (optional)
npm install framer-motion

# Notifications
npm install sonner

# Environment variables
npm install dotenv
```

### Environment Setup
Create `.env.local` in the frontend directory:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 3. Phase 1 – Foundation & Theming

### 3.1 Root Layout Setup
- Create `app/layout.tsx` with proper HTML structure
- Set up Providers wrapper (ThemeProvider, AuthProvider)
- Configure viewport meta tag for responsive design

### 3.2 Font Integration
- Install and configure Geist or Inter font via `next/font`
- Apply globally in root layout
- Ensure font loading strategy for performance

### 3.3 Dark Mode / Theme Provider
- Implement ThemeProvider using `next-themes`
- Configure default theme settings
- Add theme toggle functionality

### 3.4 Global CSS & Tailwind Config
- Configure Tailwind CSS with the specified color palette:
  - Primary: indigo-600 / indigo-500 (or violet-600)
  - Accent: emerald-500 or teal-500
  - Background: slate-50 / slate-900
  - Text: slate-900 / slate-100
- Add custom spacing scale (4px increments)
- Configure borderRadius (md/lg as specified)

### 3.5 Base Component Wrappers
- Create base component wrappers that follow the design system
- Ensure consistent spacing and styling across the app

**Milestone complete. UI should have basic foundation with proper theming, fonts, and global styles. Ready for code implementation of this phase?**

## 4. Phase 2 – Authentication UI

### 4.1 Better Auth Installation & Configuration
- Install Better Auth with JWT plugin
- Configure authentication provider in root layout
- Set up session management

### 4.2 Login Page Implementation
- Create `app/(auth)/login/page.tsx`
- As per @specs/ui/pages.md → use centered card layout with shadcn components
- Include email input, password input, login button
- Add link to signup page
- Implement form validation with react-hook-form and Zod

### 4.3 Signup Page Implementation
- Create `app/(auth)/signup/page.tsx`
- As per @specs/ui/pages.md → use centered card layout with shadcn components
- Include name, email, password, confirm password inputs
- Add link to login page
- Implement form validation with react-hook-form and Zod

### 4.4 Protected Route Middleware
- Create middleware to protect dashboard routes
- Redirect unauthenticated users to login
- Verify session validity

### 4.5 Session Context
- Set up React context to manage user session
- Create hooks to access session data throughout the app

**Milestone complete. UI should have complete authentication flow with protected routes. Ready for code implementation of this phase?**

## 5. Phase 3 – Shell & Navigation

### 5.1 Dashboard Layout Structure
- Create `app/(dashboard)/layout.tsx`
- Implement sidebar + navbar + main content structure
- As per @specs/ui/pages.md → use responsive layout with collapsible sidebar

### 5.2 Sidebar Component
- Create `components/dashboard/sidebar.tsx`
- As per @specs/ui/components.md → use shadcn Sheet for mobile
- Include logo/app name, navigation links, "Add New Task" button, user avatar/logout
- Implement collapsible functionality for desktop

### 5.3 Navbar Component
- Create `components/dashboard/navbar.tsx`
- Include app name, theme toggle, user menu
- As per @specs/ui/components.md → use shadcn DropdownMenu for user menu
- Implement theme toggle with sun/moon icons

### 5.4 Main Content Wrapper
- Create `components/dashboard/main-content.tsx`
- Establish consistent padding and spacing
- Prepare for dynamic content insertion

### 5.5 Responsive Behavior
- Ensure sidebar becomes sheet/drawer on mobile
- Implement proper breakpoint handling
- Test across different screen sizes

**Milestone complete. UI should have complete dashboard shell with responsive navigation. Ready for code implementation of this phase?**

## 6. Phase 4 – Dashboard / Tasks View

### 6.1 Dashboard Page Structure
- Create `app/(dashboard)/page.tsx`
- Implement header with "My Tasks" title and Add Task button
- Set up task list container

### 6.2 TaskCard Component
- Create `components/dashboard/task-card.tsx`
- As per @specs/ui/components.md → use shadcn Card with checkbox, title, description, status badge, action icons
- Implement hover effects (scale 1.02 + shadow-md)
- Show completed tasks with line-through and emerald-500 accent
- Hide action icons until hover

### 6.3 Task List Container
- Create `components/dashboard/task-list.tsx`
- Implement grid or stacked layout for tasks
- Include loading skeletons while data is loading
- As per @specs/ui/components.md → use shadcn Skeleton for loading states

### 6.4 Empty State
- Create `components/dashboard/empty-state.tsx`
- Implement beautiful illustration or message
- Include "Create your first task" button

### 6.5 Progress Indicator (Optional)
- Create `components/dashboard/progress-indicator.tsx`
- Implement circular progress showing % tasks completed
- Position in header area

**Milestone complete. UI should display tasks with proper cards and empty state. Ready for code implementation of this phase?**

## 7. Phase 5 – Task CRUD Forms & Modals

### 7.1 TaskForm Component
- Create `components/dashboard/task-form.tsx`
- As per @specs/ui/components.md → use shadcn Dialog for form
- Include title input (required), description textarea (optional), submit/cancel buttons
- Implement form validation with react-hook-form and Zod

### 7.2 Add Task Dialog
- Integrate TaskForm into Add Task button
- Create `components/dashboard/add-task-dialog.tsx`
- Implement proper trigger mechanism

### 7.3 Edit Task Dialog
- Enhance TaskForm to handle editing existing tasks
- Pre-populate form with existing task data
- Create `components/dashboard/edit-task-dialog.tsx`

### 7.4 Delete Confirmation
- Create confirmation dialog for task deletion
- Use shadcn AlertDialog for confirmation
- Implement proper UX for irreversible action

### 7.5 Form Validation
- Implement proper validation for task creation/editing
- Title required (1-200 chars), description optional (max 1000 chars)
- Show appropriate error messages

**Milestone complete. UI should have complete task CRUD functionality with modals. Ready for code implementation of this phase?**

## 8. Phase 6 – API Client & Auth Integration Prep

### 8.1 API Client Library Creation
- Create `lib/api.ts`
- Implement base fetch wrapper with proper error handling
- Include JWT token attachment from Better Auth session

### 8.2 Authentication Token Handling
- Extract token from Better Auth session
- Attach Authorization header to all API requests
- Handle token expiration and refresh

### 8.3 Placeholder API Functions
- Create placeholder functions for:
  - `getTasks()` - fetch user's tasks
  - `createTask(taskData)` - create a new task
  - `updateTask(id, taskData)` - update an existing task
  - `deleteTask(id)` - delete a task
  - `toggleTaskComplete(id)` - toggle task completion status

### 8.4 Error Handling
- Implement proper error handling for API calls
- Show appropriate toast notifications for success/error
- Handle 401/403/404 responses appropriately

### 8.5 Integration Points Documentation
- Document how frontend components will connect to API functions
- Prepare for backend integration

**Milestone complete. UI should have API client ready for backend integration. Ready for code implementation of this phase?**

## 9. Phase 7 – Polish & Micro-interactions

### 9.1 Animations Implementation
- Add fade-in animation on page load using Framer Motion or Tailwind
- Implement smooth transitions for theme changes
- Add subtle animations to interactive elements

### 9.2 Toast Notifications
- Implement toast notifications using Sonner
- As per @specs/ui/components.md → use for success/error feedback
- Configure appropriate timing and positioning

### 9.3 Loading States
- Enhance loading skeletons for better UX
- Add loading states to buttons during form submissions
- Implement proper loading feedback for API operations

### 9.4 Accessibility Improvements
- Ensure all components are accessible with keyboard navigation
- Add proper ARIA labels and roles
- Test with screen readers

### 9.5 Optional Polish Features
- Add confetti celebration on task completion (using canvas-confetti)
- Fine-tune hover effects and transitions
- Optimize performance and bundle size

**Milestone complete. UI should have all polish and micro-interactions. Ready for code implementation of this phase?**

## 10. Final Checklist & Deployment Notes

### Manual Testing Checklist
- [ ] All pages load without errors
- [ ] Authentication flow works correctly
- [ ] Task CRUD operations function properly
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] Dark/light mode toggle works smoothly
- [ ] All animations and micro-interactions perform well
- [ ] API integration points are ready for backend connection
- [ ] Accessibility features work properly

### Running the Application
- Use `npm run dev` to start the development server
- Application will be available at http://localhost:3000
- Ensure backend is running at NEXT_PUBLIC_API_URL for full functionality

### Future Backend Connection Points
- API endpoints will connect through `lib/api.ts`
- JWT tokens from Better Auth will be attached automatically
- Error handling is prepared for backend responses