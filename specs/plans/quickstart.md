# Quickstart Guide: Todo App Frontend

## Getting Started

This guide will help you set up and run the Todo App frontend locally.

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <repository-directory>
```

2. Navigate to the frontend directory:
```bash
cd frontend
```

3. Install dependencies:
```bash
npm install
```

4. Set up environment variables:
Create a `.env.local` file in the frontend directory with the following content:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Running the Application

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to `http://localhost:3000`

### Project Structure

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

### Key Features

1. **Authentication**: Secure login and signup using Better Auth
2. **Responsive Design**: Works on mobile, tablet, and desktop
3. **Dark/Light Mode**: Theme toggle with smooth transitions
4. **Task Management**: Create, read, update, and delete tasks
5. **Premium UI**: Professional dashboard interface with subtle animations

### Development

- Make changes to components in the `app/` and `components/` directories
- Styles are managed through Tailwind CSS and global CSS
- API calls are abstracted in `lib/api.ts`
- All components follow the design system specified in the component docs

### Building for Production

To create a production build:

```bash
npm run build
```

To run the production build locally:

```bash
npm run start
```

### Troubleshooting

- If you encounter issues with shadcn/ui components, ensure you've run the initialization command:
```bash
npx shadcn-ui@latest init
```

- If authentication isn't working, verify your `.env.local` file has the correct API URL

- For styling issues, check that Tailwind CSS is properly configured in `tailwind.config.js`