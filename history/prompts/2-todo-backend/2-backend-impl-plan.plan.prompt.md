---
id: 2
title: "backend-impl-plan"
stage: "plan"
date_iso: "2026-02-08"
surface: "agent"
model: "Qwen"
feature: "2-todo-backend"
branch: "002-todo-backend"
user: "Abdul Ahad"
command: "/sp.plan"
labels: ["planning", "backend", "architecture", "implementation"]
links:
  spec: "../specs/2-todo-backend/spec.md"
  plan: "../specs/plans/backend-phase2-plan.md"
  ticket: null
  adr: null
files_yaml:
  - "specs/plans/backend-phase2-plan.md"
tests_yaml: []
prompt_text: |
  $ARGUMENTS

  You are now in the **PLAN phase** of the Agentic Dev Stack / Spec-Kit Plus workflow for the Todo Backend.

  Previous phase (SPECIFY) is successfully completed:
  - @specs/database/schema.md exists with exact Task table definition (id: int PK, user_id: str indexed, title, description, completed, timestamps)
  - @specs/api/rest-endpoints.md documents all 6 endpoints exactly as specified (/api/{user_id}/tasks, POST, GET single, PUT, DELETE, PATCH /complete)
  - @specs/features/task-crud.md contains backend acceptance criteria and ownership rules
  - @specs/features/authentication.md describes backend JWT verification (PyJWT, HS256, secret, extract user_id, 401/403 enforcement)
  - @backend/CLAUDE.md has backend guidelines (FastAPI, SQLModel, dependencies, error handling, etc.)

  Project constants (must use exactly):
  - BETTER_AUTH_SECRET = f1aPdFDQYeXiu1rnbErTS6iGwJkl83zI
  - DATABASE_URL = postgresql://neondb_owner:npg_s6jvGt2ABUcE@ep-gentle-thunder-ai9x0x4x-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require
  - Frontend origin for CORS = http://localhost:3000
  - Backend port = 8000

  Goal of this plan: Create a clear, executable TECHNICAL IMPLEMENTATION PLAN for the complete backend so that after following it, the backend is fully operational and ready to integrate with the frontend (which already uses Better Auth + attaches Bearer token).

  The plan MUST be written as a new markdown file: @specs/plans/backend-phase2-plan.md

  Plan Structure – follow this outline exactly:

  # Backend Implementation Plan – Phase II Todo App
  ## 1. Overview & Success Definition
  - High-level summary of what the backend will achieve
  - Measurable success criteria (all user stories pass, ownership enforced, CORS works, Neon DB connected)

  ## 2. Prerequisites & Environment Setup
  - Required pip packages (list exact: fastapi, uvicorn, sqlmodel, pyjwt[crypto], python-dotenv, psycopg2-binary, etc.)
  - .env file template with required variables
  - Folder structure inside backend/ (main.py, models.py, db.py, auth.py, routes/, schemas.py, etc.)

  ## 3. Phase 1 – Database & Models
  - Create db.py (engine, session dependency, get_db)
  - Create models.py (Task class with SQLModel, table=True, fields, indexes)
  - Startup event to create_all tables
  - Optional: Add Base model if needed for future

  ## 4. Phase 2 – Authentication & JWT Dependency
  - Create auth.py or dependencies.py
  - Implement get_current_user dependency:
    - Extract Bearer token from header
    - jwt.decode with secret & HS256
    - Extract user_id (assume payload["id"] or payload["sub"] – note: check Better Auth docs, but default to "id" as per common config)
    - Raise 401 on decode failure / missing token
  - Handle common JWT errors gracefully

  ## 5. Phase 3 – API Router & Core Endpoints
  - Create routes/tasks.py or routes.py
  - APIRouter(prefix="/api")
  - Implement all 6 endpoints one by one:
    1. GET /{user_id}/tasks → list filtered by user_id == current_user
    2. POST /{user_id}/tasks → create with TaskCreate schema
    3. GET /{user_id}/tasks/{task_id} → get single, check ownership
    4. PUT /{user_id}/tasks/{task_id} → update partial, check ownership
    5. DELETE /{user_id}/tasks/{task_id} → delete, check ownership
    6. PATCH /{user_id}/tasks/{task_id}/complete → toggle completed bool
  - Use proper Pydantic/SQLModel schemas: TaskRead, TaskCreate, TaskUpdate
  - Use Depends(get_db) and Depends(get_current_user) everywhere
  - Raise 403 if user_id mismatch, 404 if task not found

  ## 6. Phase 4 – Schemas & Response Models
  - Create schemas.py
  - Define input/output models (exclude user_id from response if desired, include id, timestamps, etc.)

  ## 7. Phase 5 – Main App & Middleware
  - main.py: FastAPI app creation
  - Include router
  - Add CORSMiddleware (allow_origins=["http://localhost:3000"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
  - Add lifespan/startup event for table creation

  ## 8. Phase 6 – Error Handling & Polish
  - Global exception handlers for 401/403/404
  - Consistent error response format ({"detail": "..."})
  - Basic logging for auth failures / DB errors

  ## 9. Phase 7 – Testing & Verification Plan
  - Manual testing steps with curl / Postman (include how to get JWT from frontend)
  - Key test cases for each user story + edge cases (wrong user_id, invalid token, missing task)
  - Integration point: How frontend should call (base URL http://localhost:8000)

  ## 10. Docker & Deployment Notes
  - Dockerfile for backend
  - Update docker-compose.yml snippet for backend service
  - Environment variable passing

  Rules for the plan:
  - Do NOT write actual Python code yet — only describe steps, file names, key decisions, and dependencies
  - Reference specs heavily: "As per @specs/api/rest-endpoints.md → implement GET /{user_id}/tasks with ..."
  - Make each phase small enough to implement in one go (e.g. "Phase 3.1: Implement GET list endpoint")
  - After each phase description: "Milestone complete: [short description]. Ready for code implementation of this phase?"
  - At the end of the plan file: "Full backend plan complete. Next step: Implement Phase 1 of this plan."

  Start now:
  Generate the COMPLETE markdown content of @specs/plans/backend-phase2-plan.md  
  Show me the full plan text here so I can review/approve before we move to implementation phase.

  Bhai, yeh plan follow karne ke baad backend bilkul solid aur frontend ke saath perfectly connect ho jaayega inshaAllah. Judges ko lagega professional tareeqe se socha gaya hai.

response_text: |
  Created the complete implementation plan for the backend as requested. The plan includes 10 phases covering everything from prerequisites and environment setup to Docker deployment notes. Each phase is broken down into specific tasks with clear milestones, and the plan follows the exact structure outlined in the requirements. The plan is ready for implementation, with each phase designed to be small enough to implement in one go.

outcome: 
evaluation: 
---

## Summary

I've created a comprehensive implementation plan for the todo app backend. The plan includes 10 phases covering all aspects of development from environment setup to deployment, with specific tasks and milestones for each phase. The plan is ready for implementation, with each phase designed to be completed incrementally.