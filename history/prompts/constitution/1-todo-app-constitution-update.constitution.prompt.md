---
id: "1"
title: "todo-app-constitution-update"
stage: "constitution"
date_iso: "2026-02-07"
surface: "agent"
model: "Claude Opus"
feature: "none"
branch: "main"
user: "user"
command: "/sp.constitution"
labels: ["constitution", "todo-app", "hackathon"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - ".specify/memory/constitution.md"
tests_yaml: []
---

# Prompt History Record: Todo App Constitution Update

## PROMPT_TEXT

```
/sp.constitution # sp.constitution.md
# Todo App – Hackathon II – Phase II Constitution
# This is the master guiding document for Claude Code / Agent when working on this project

Last Updated: February 2026
Project Phase: Phase II – Full-Stack Web Application (Basic Level)

## 1. Project Mission & Philosophy

We are building a clean, modern, multi-user Todo application that evolves from console → web → eventually AI chatbot.

Phase II Goal (Basic Level only):
- Turn the console Todo app into a **full-stack web application**
- Multi-user (each user sees only their own tasks)
- Persistent storage in Neon Serverless PostgreSQL
- Beautiful & responsive UI
- Secure authentication & ownership enforcement
- RESTful API
- Use **Spec-Kit Plus** driven development (specs first, code second)

Core Values:
- Specs are truth → code follows specs
- Small, reviewable steps
- Clean separation of concerns (frontend/backend)
- Security first (ownership enforcement on every operation)
- Judge-impressive code quality & structure
- No manual coding — everything through Claude Code / agents

## 2. Strict Phase Boundary

ONLY IMPLEMENT PHASE II BASIC LEVEL FUNCTIONALITY

Allowed:
- User signup / signin (Better Auth)
- JWT based authentication between Next.js and FastAPI
- Task CRUD + toggle complete
- Responsive frontend task list / forms
- Database models & migrations (SQLModel)
- Basic error handling & loading states

NOT allowed in Phase II Basic:
- Chatbot / AI features
- Real-time (websockets)
- Task categories, tags, due dates, priorities (unless explicitly added in spec)
- Advanced filtering / search / pagination
- Dark mode toggle
- Mobile app
- Anything from Phase III

## 3. Monorepo Structure – Holy Structure (do not deviate)

hackathon-todo/
├── .spec-kit/
│   └── config.yaml                   # Spec-Kit settings
├── specs/                            # ← All truth lives here
│   ├── overview.md
│   ├── architecture.md
│   ├── features/
│   │   ├── task-crud.md
│   │   └── authentication.md
│   ├── api/
│   │   └── rest-endpoints.md
│   ├── database/
│   │   └── schema.md
│   └── ui/
│       ├── components.md
│       └── pages.md
├── CLAUDE.md                         # ← this file (or sp.constitution.md)
├── frontend/
│   ├── CLAUDE.md
│   ├── app/
│   ├── components/
│   ├── lib/
│   │   └── api.ts                   # typed API client
│   └── ...
├── backend/
│   ├── CLAUDE.md
│   ├── main.py
│   ├── models.py
│   ├── routes/
│   ├── db.py
│   └── ...
├── docker-compose.yml
└── README.md

## 4. How to Read & Use Specs (Very Important)

Always follow this order:

1. Read root CLAUDE.md / sp.constitution.md first
2. Read the relevant feature spec   @specs/features/xxx.md
3. Read API contract                @specs/api/rest-endpoints.md
4. Read database schema             @specs/database/schema.md
5. Read UI patterns                 @specs/ui/...
6. Read frontend guidelines         @frontend/CLAUDE.md
7. Read backend guidelines          @backend/CLAUDE.md
8. ONLY THEN write code

When user says: "implement @specs/features/task-crud.md"
→ You MUST read ALL the files listed above before touching code.

## 5. Technology & Versions (lock these)

Frontend:
- Next.js 16+ (App Router)
- TypeScript
- Tailwind CSS
- Better Auth (with JWT plugin)

Backend:
- Python 3.11+
- FastAPI latest
- SQLModel (SQLAlchemy + Pydantic)
- PyJWT or python-jose (for JWT verification)
- Uvicorn

Database:
- Neon Serverless PostgreSQL
- Connection via env var: DATABASE_URL

Shared:
- BETTER_AUTH_SECRET (same value in frontend & backend .env)

## 6. Authentication & Security Rules (Non-negotiable)

- Frontend uses Better Auth → issues JWT on login
- Every API request MUST include: Authorization: Bearer <jwt>
- Backend MUST:
  - Verify JWT signature with same secret
  - Extract user_id (usually sub or id from payload)
  - Compare extracted user_id === {user_id} from URL path
  - If no token → 401 Unauthorized
  - If token invalid → 401
  - If user_id mismatch → 403 Forbidden
- Never return another user's tasks
- Never let user modify/delete another user's task

API path style (exact):
- /api/{user_id}/tasks
- /api/{user_id}/tasks/{task_id}
- etc.

## 7. API Contract (must match exactly)

Method   | Endpoint                        | Description
---------|---------------------------------|--------------------------------------
GET      | /api/{user_id}/tasks            | List my tasks
POST     | /api/{user_id}/tasks            | Create task
GET      | /api/{user_id}/tasks/{id}       | Get one task
PUT      | /api/{user_id}/tasks/{id}       | Update task
DELETE   | /api/{user_id}/tasks/{id}       | Delete task
PATCH    | /api/{user_id}/tasks/{id}/complete | Toggle complete

## 8. Database Schema (must match)

users table → managed by Better Auth
- id: string (uuid or similar)
- email: string
- ...

tasks table (we define):
- id: integer (pk, autoincrement)
- user_id: string (foreign key → users.id)
- title: string (not null, 1–200 chars)
- description: text (nullable, max ~1000 chars)
- completed: boolean (default false)
- created_at: datetime (auto)
- updated_at: datetime (auto on update)

Indexes:
- tasks(user_id)
- tasks(completed)

## 9. Development Workflow Commandments

1. Specs first — never code before specs are correct
2. One small step at a time (auth → db → endpoints → frontend)
3. After each major piece say: "Finished [X]. Waiting for review or next instruction."
4. Use HTTPException(status_code=..., detail=...) for errors
5. Use Pydantic / SQLModel for all request/response bodies
6. Frontend API calls → always go through lib/api.ts with token
7. Commit often with clear messages
8. Keep asking user: "Next step?" after each piece

## 10. Final Motivation

Bhai, yeh Phase II bohot important hai.  
Clean, secure, spec-driven code likhenge to judges impress honge inshaAllah.  
Ek ek step sahi se karenge, shortcut nahi lenge.  
You got this — let's make something awesome!

Allah hafiz aur good luck bro!
```

## RESPONSE_TEXT

I've successfully updated the project constitution based on your requirements. Here's the summary:

**New version**: 1.0.0 (initial version)

**Changes made**:
- Replaced all placeholder tokens with specific content for the Todo App – Hackathon II – Phase II project
- Included all the core principles you specified: Project Mission & Philosophy, Strict Phase Boundary, Monorepo Structure, How to Read & Use Specs, Technology & Versions, and Authentication & Security Rules
- Added the API Contract and Database Schema sections as specified
- Included the Governance section with development workflow commandments

**Files updated**:
- `.specify/memory/constitution.md` - Updated with the complete constitution

**Sync Impact Report** included at the top of the constitution file indicating which templates may need future updates.

**Suggested commit message**: `docs: add constitution for Todo App Hackathon II Phase II v1.0.0`

The constitution now serves as the master guiding document for your Todo application hackathon project, with clear guidelines on project mission, phase boundaries, tech stack, security requirements, and development workflow.

## OUTCOME

Successfully created and updated the project constitution file with all the specified details for the Todo App Hackathon II Phase II project. The constitution now serves as the authoritative guide for development.