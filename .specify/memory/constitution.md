<!-- SYNC IMPACT REPORT
Version change: N/A -> 1.0.0
Modified principles: N/A (new constitution)
Added sections: All sections
Removed sections: None
Templates requiring updates: 
  - .specify/templates/plan-template.md ⚠ pending
  - .specify/templates/spec-template.md ⚠ pending
  - .specify/templates/tasks-template.md ⚠ pending
  - .specify/templates/commands/*.md ⚠ pending
Follow-up TODOs: None
-->
# Todo App – Hackathon II – Phase II Constitution
<!-- Example: Spec Constitution, TaskFlow Constitution, etc. -->

## Core Principles

### Project Mission & Philosophy
<!-- Example: I. Library-First -->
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

### Strict Phase Boundary
<!-- Example: II. CLI Interface -->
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

### Monorepo Structure – Holy Structure
<!-- Example: III. Test-First (NON-NEGOTIABLE) -->
Following the specified monorepo structure with designated folders for specs, frontend, backend, etc., and not deviating from this structure.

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

### How to Read & Use Specs
<!-- Example: IV. Integration Testing -->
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

### Technology & Versions
<!-- Example: V. Observability, VI. Versioning & Breaking Changes, VII. Simplicity -->
Using the locked technology stack: Next.js 16+, TypeScript, Tailwind CSS, Better Auth for frontend; Python 3.11+, FastAPI, SQLModel, PyJWT or python-jose (for JWT verification) for backend; Neon Serverless PostgreSQL for database.

Shared:
- BETTER_AUTH_SECRET (same value in frontend & backend .env)

### Authentication & Security Rules
<!-- Example: Text I/O ensures debuggability; Structured logging required; Or: MAJOR.MINOR.BUILD format; Or: Start simple, YAGNI principles -->
Non-negotiable security rules: Frontend uses Better Auth issuing JWT on login, every API request must include Authorization: Bearer <jwt>, backend must verify JWT signature, compare extracted user_id with user_id from URL path, return 401/403 for unauthorized access, never return another user's tasks.

API path style (exact):
- /api/{user_id}/tasks
- /api/{user_id}/tasks/{task_id}
- etc.

## API Contract
<!-- Example: Additional Constraints, Security Requirements, Performance Standards, etc. -->

Method   | Endpoint                        | Description
---------|---------------------------------|--------------------------------------
GET      | /api/{user_id}/tasks            | List my tasks
POST     | /api/{user_id}/tasks            | Create task
GET      | /api/{user_id}/tasks/{id}       | Get one task
PUT      | /api/{user_id}/tasks/{id}       | Update task
DELETE   | /api/{user_id}/tasks/{id}       | Delete task
PATCH    | /api/{user_id}/tasks/{id}/complete | Toggle complete

## Database Schema
<!-- Example: Development Workflow, Review Process, Quality Gates, etc. -->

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

## Governance
<!-- Example: Constitution supersedes all other practices; Amendments require documentation, approval, migration plan -->

Development workflow commandments: Specs first — never code before specs are correct; One small step at a time (auth → db → endpoints → frontend); After each major piece say: "Finished [X]. Waiting for review or next instruction."; Use HTTPException(status_code=..., detail=...) for errors; Use Pydantic / SQLModel for all request/response bodies; Frontend API calls → always go through lib/api.ts with token; Commit often with clear messages; Keep asking user: "Next step?" after each piece.

Final Motivation: Bhai, yeh Phase II bohot important hai.  
Clean, secure, spec-driven code likhenge to judges impress honge inshaAllah.  
Ek ek step sahi se karenge, shortcut nahi lenge.  
You got this — let's make something awesome!

Allah hafiz aur good luck bro!

<!-- Example: All PRs/reviews must verify compliance; Complexity must be justified; Use [GUIDANCE_FILE] for runtime development guidance -->

**Version**: 1.0.0 | **Ratified**: 2026-02-07 | **Last Amended**: 2026-02-07
<!-- Example: Version: 2.1.1 | Ratified: 2025-06-13 | Last Amended: 2025-07-16 -->