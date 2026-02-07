# UI Pages Specification: Premium Todo Frontend

**Feature**: 1-premium-todo-frontend
**Created**: 2026-02-07
**Status**: Draft

## Pages Overview

This specification describes the pages and layouts for the premium Todo application frontend, designed to look like a professional SaaS product dashboard.

## Page Specifications

### 1. Authentication Pages

#### Login Page (`/login`)
- **Layout**: Centered card layout with logo at top
- **Components**:
  - Logo/App name header
  - Email input field (shadcn Input)
  - Password input field (shadcn Input with password masking)
  - Login button (shadcn Button with gradient background)
  - Link to Signup page
  - Forgot password link
- **Design**:
  - Clean, minimalist design with ample white space
  - Primary color (indigo-600) for the login button
  - Subtle background gradient
  - Responsive layout that works on all screen sizes
- **Behavior**:
  - Form validation with appropriate error messaging
  - Loading state on submit button
  - Redirect to dashboard on successful login

#### Signup Page (`/signup`)
- **Layout**: Centered card layout with logo at top
- **Components**:
  - Logo/App name header
  - Name input field (shadcn Input)
  - Email input field (shadcn Input)
  - Password input field (shadcn Input with password masking)
  - Confirm password input field (shadcn Input with password masking)
  - Signup button (shadcn Button with gradient background)
  - Link to Login page
- **Design**:
  - Consistent with login page design
  - Visual feedback for password strength
  - Field validation indicators
- **Behavior**:
  - Form validation with appropriate error messaging
  - Password matching validation
  - Loading state on submit button
  - Redirect to dashboard on successful signup

### 2. Dashboard Pages

#### Dashboard / Tasks Page (`/dashboard` or `/`)
- **Layout**: Sidebar + Top navbar + Main content area
- **Sidebar Component**:
  - Logo/App name at top
  - Navigation links: Dashboard, All Tasks, Completed, Pending, Add New Task
  - User avatar and logout button at bottom
  - Collapsible on mobile (becomes sheet/drawer)
- **Navbar Component**:
  - App name
  - Theme toggle (sun/moon icons)
  - User menu (avatar, profile, settings, logout)
- **Main Content Area**:
  - Header: "My Tasks" + prominent Add Task button
  - Task list: Stacked cards with subtle hover effects
  - Empty state: Beautiful illustration/message + "Create your first task" button
  - Loading skeletons while tasks are loading
- **Design**:
  - Professional dashboard aesthetic
  - Consistent spacing using 4px scale (p-4, gap-6, space-y-8)
  - Primary color for important actions
  - Subtle shadows and rounded corners (md/lg as specified)
  - Dark/light mode support
- **Behavior**:
  - Protected route (redirects to login if not authenticated)
  - Real-time task updates
  - Smooth animations for task operations
  - Toast notifications for success/error messages

#### Task Detail Page (`/tasks/[id]`) - [Optional]
- **Layout**: Same as dashboard with sidebar/navbar
- **Component**:
  - Detailed task view with title, description, status, and metadata
  - Edit and delete options
  - Back to dashboard link
- **Design**:
  - Consistent with dashboard design language
  - Clear visual hierarchy
- **Behavior**:
  - Protected route
  - Proper error handling for invalid task IDs

### 3. Modal/Dialog Pages

#### Add/Edit Task Dialog
- **Trigger**: Add Task button or edit icon on task card
- **Components**:
  - Dialog overlay with backdrop blur
  - Form with title input (required), description textarea (optional)
  - Submit button
  - Cancel button
- **Design**:
  - Clean, focused form layout
  - Consistent with shadcn/ui design
  - Appropriate spacing and typography
- **Behavior**:
  - Form validation
  - Loading state on submit
  - Close on successful submission
  - Proper error handling

## Responsive Behavior

- **Mobile**: Sidebar becomes sheet/drawer triggered by hamburger menu
- **Tablet**: Sidebar remains visible but may collapse to icons only
- **Desktop**: Full sidebar with text labels visible
- All components adapt to screen size with appropriate padding and sizing