# Premium Todo Frontend Documentation

## Overview
This is a premium Todo application frontend built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui components. The application features a professional dashboard-style UI with authentication, task management, and a polished user experience.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with Tailwind CSS Animate
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Notifications**: Sonner
- **Forms**: React Hook Form with Zod validation
- **Authentication**: Better Auth
- **Fonts**: Geist
- **Themes**: Next Themes

## Project Structure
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

## Features
1. **Authentication**: Secure login and signup using Better Auth
2. **Responsive Design**: Works on mobile, tablet, and desktop
3. **Dark/Light Mode**: Theme toggle with smooth transitions
4. **Task Management**: Create, read, update, and delete tasks
5. **Premium UI**: Professional dashboard interface with subtle animations
6. **Toast Notifications**: User feedback using Sonner
7. **Form Validation**: Robust validation using Zod and React Hook Form
8. **Loading States**: Enhanced skeleton screens for better UX

## Components
- **Dashboard Layout**: Responsive layout with sidebar and navbar
- **Task Cards**: Interactive cards with completion toggles
- **Task Forms**: Modal dialogs for creating and editing tasks
- **Empty States**: Friendly illustrations for empty task lists
- **Navigation**: Consistent sidebar and top navigation

## API Integration
The frontend is prepared for backend integration with:
- API client library in `lib/api.ts`
- JWT token handling from Better Auth
- Standardized error handling
- Type-safe API contracts based on the documented API specification

## Development
To run the application locally:
1. Install dependencies: `npm install`
2. Set up environment variables in `.env.local`
3. Start the development server: `npm run dev`
4. Visit `http://localhost:3000`

## Environment Variables
- `NEXT_PUBLIC_API_URL`: The URL of the backend API

## Deployment
The application is ready for deployment to Vercel, Netlify, or any platform supporting Next.js applications.