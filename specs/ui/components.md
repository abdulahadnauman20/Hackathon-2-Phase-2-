# UI Components Specification: Premium Todo Frontend

**Feature**: 1-premium-todo-frontend
**Created**: 2026-02-07
**Status**: Draft

## Component Overview

This specification lists all shadcn/ui and custom components to be used in the premium Todo application frontend, with style notes to achieve the professional, premium look and feel.

## Shadcn/UI Components

### 1. Basic Components
- **Button**:
  - Variants: primary (gradient background), secondary, ghost, outline
  - Size: default, sm, lg
  - Style notes: Primary buttons use subtle gradient (bg-gradient-to-br), rounded-md, font-medium
  - Loading state with spinner animation
  - Hover effects: scale 105% and slight shadow increase

- **Card**:
  - Composition: Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter
  - Style notes: Subtle shadow (shadow-sm), rounded-lg, border border-slate-200 (dark:border-slate-800)
  - Background: bg-white (dark:bg-slate-900)

- **Input**:
  - Style notes: Border with focus ring, rounded-md, padding consistent with spacing scale
  - Error state with red border and helper text

- **Textarea**:
  - Style notes: Similar to Input but with appropriate height for multi-line text
  - Auto-resizing functionality

### 2. Form Components
- **Label**:
  - Style notes: Font-medium, mb-1, text-sm
  - Associated with form fields for accessibility

- **Checkbox**:
  - Style notes: Size-appropriate, with smooth transition on state change
  - Visual feedback for checked state with primary color

### 3. Overlay Components
- **Dialog**:
  - Composition: Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription
  - Style notes: Smooth fade-in animation, backdrop blur, centered positioning
  - Used for Add/Edit Task forms

- **Sheet**:
  - Side panel for mobile sidebar
  - Style notes: Slide-in animation, backdrop blur
  - Used for mobile navigation

### 4. Navigation Components
- **Dropdown Menu**:
  - Composition: DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem
  - Style notes: Arrow indicator, subtle shadow, rounded-md content
  - Used for user menu and theme toggle

### 5. Display Components
- **Avatar**:
  - Style notes: Circular shape, appropriate fallback for initials
  - Used for user profile pictures

- **Badge**:
  - Variants: default, primary, secondary, destructive, outline
  - Style notes: Rounded-full, small text, appropriate colors for status
  - Used for task completion status

- **Separator**:
  - Style notes: Subtle color, appropriate thickness
  - Used to divide sections in sidebar and other layouts

### 6. Feedback Components
- **Toast**:
  - Style notes: Subtle shadow, rounded-md, appropriate colors for success/error/info
  - Used for notifications with sonner library
  - Auto-dismiss after appropriate time

- **Skeleton**:
  - Style notes: Animated shimmer effect
  - Used for loading states in task lists

### 7. Layout Components
- **Tabs**:
  - Composition: Tabs, TabsList, TabsTrigger, TabsContent
  - Style notes: Clean design with clear active state indication
  - Used for switching between task views (All, Completed, Pending)

## Custom Components

### 1. TaskCard
- **Composition**: Card with Checkbox, Title, Description, Status Badge, Action Icons
- **Props**: task object, onToggleComplete, onDelete, onEdit
- **Style notes**:
  - Hover effect: scale 1.02 with increased shadow (shadow-md)
  - Completed tasks: line-through text with emerald-500 accent
  - Action icons: Visible on hover only
  - Subtle transition for all interactive states

### 2. TaskForm
- **Composition**: Dialog with form elements (Input for title, Textarea for description, Submit button)
- **Props**: task object (optional for editing), onSubmit, onCancel
- **Style notes**:
  - Clean, focused layout
  - Appropriate validation feedback
  - Loading state on submit button

### 3. Sidebar
- **Composition**: Sheet (mobile) or static div (desktop) with navigation links
- **Props**: navigation items, user info, onLogout
- **Style notes**:
  - Fixed position on desktop
  - Slide-in on mobile
  - Consistent spacing and typography

### 4. Navbar
- **Composition**: Header with app name, theme toggle, user menu
- **Props**: appName, user info, onThemeChange
- **Style notes**:
  - Sticky positioning
  - Subtle shadow
  - Consistent with overall design language

### 5. ThemeToggle
- **Composition**: Button with sun/moon icons
- **Style notes**:
  - Smooth transition between themes
  - Appropriate icons for each state
  - Accessible labeling

## Color Palette Implementation
- Primary: indigo-600/indigo-500 (buttons, important actions)
- Accent: emerald-500/teal-500 (completed tasks, positive feedback)
- Background: slate-50/slate-900 (light/dark modes)
- Text: slate-900/slate-100 (light/dark modes)
- Borders: slate-200/slate-800 (light/dark modes)

## Typography Implementation
- Font: Geist or Inter (via next/font)
- Headings: font-bold, tracking-tight
- Body: text-base, leading-6
- Consistent sizing hierarchy

## Animation/Motion Guidelines
- Fade-in on page load (using framer-motion or Tailwind animate)
- Smooth transitions for theme changes
- Scale effects on interactive elements (hover/click)
- Toast slide-in animations
- Dialog fade-in with scale