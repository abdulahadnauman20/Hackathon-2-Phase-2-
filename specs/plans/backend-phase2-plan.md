# Backend Implementation Plan – Phase II Todo App

## 1. Overview & Success Definition

The backend will provide a complete REST API for the todo application with JWT-based authentication, user-specific task management, and secure data isolation. After implementation, the backend will be fully operational and ready to integrate with the existing frontend that uses Better Auth.

Success criteria:
- All user stories from the spec pass (registration/login, task CRUD, completion toggling)
- Proper ownership enforcement (users can only access their own tasks)
- CORS configured to work with frontend (http://localhost:3000)
- Neon PostgreSQL database connected and operational
- JWT authentication working with Better Auth tokens

## 2. Prerequisites & Environment Setup

Required pip packages:
- fastapi==0.104.1
- uvicorn[standard]==0.24.0
- sqlmodel==0.0.16
- pyjwt[crypto]==2.8.0
- python-dotenv==1.0.0
- psycopg2-binary==2.9.9
- python-multipart==0.0.9

.env file template:
```
BETTER_AUTH_SECRET=f1aPdFDQYeXiu1rnbErTS6iGwJkl83zI
DATABASE_URL=postgresql://neondb_owner:npg_s6jvGt2ABUcE@ep-gentle-thunder-ai9x0x4x-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require
API_PORT=8000
CORS_ORIGINS=http://localhost:3000
```

Folder structure inside backend/:
```
backend/
├── CLAUDE.md
├── main.py
├── models.py
├── db.py
├── auth.py
├── routes/
│   └── tasks.py
├── schemas.py
├── requirements.txt
└── .env
```

## 3. Phase 1 – Database & Models

### 3.1 Create db.py
- Create SQLModel engine using DATABASE_URL from environment
- Create SessionLocal sessionmaker
- Implement get_db dependency with context manager
- Add startup event to create_all tables

### 3.2 Create models.py
- Define Task model inheriting from SQLModel with table=True
- Fields: id (int, PK, optional), user_id (str, indexed), title (str), description (str, optional), completed (bool, default False), created_at (datetime, default utcnow), updated_at (datetime, default utcnow with onupdate)
- Include proper Field configurations as per spec

Milestone complete: Database layer with Task model implemented. Ready for code implementation of this phase?

## 4. Phase 2 – Authentication & JWT Dependency

### 4.1 Create auth.py
- Import jwt, os, and FastAPI dependencies
- Implement get_current_user(token: str = Header(None)) dependency
- Inside dependency:
  - Check if token exists, raise 401 if missing
  - Decode JWT using BETTER_AUTH_SECRET and HS256 algorithm
  - Extract user_id from payload["id"] (fallback to payload["sub"] if needed)
  - Return user_id or raise 401 on decode failure

### 4.2 Error handling for auth
- Handle jwt.ExpiredSignatureError
- Handle jwt.InvalidTokenError
- Return consistent 401 responses

Milestone complete: JWT authentication dependency implemented. Ready for code implementation of this phase?

## 5. Phase 3 – API Router & Core Endpoints

### 5.1 Create routes/tasks.py
- Create APIRouter with prefix="/api"
- Import dependencies: get_db, get_current_user, models, schemas, db session
- Implement all 6 endpoints as per @specs/api/rest-endpoints.md

### 5.2 GET /{user_id}/tasks
- Accept user_id path param, db session, current_user dependency
- Verify current_user == user_id, raise 403 if mismatch
- Query tasks filtered by user_id
- Return list of tasks

### 5.3 POST /{user_id}/tasks
- Accept user_id path param, task: TaskCreate schema, db session, current_user dependency
- Verify current_user == user_id, raise 403 if mismatch
- Create new Task instance with user_id and task data
- Add to session, commit, refresh, return created task

### 5.4 GET /{user_id}/tasks/{task_id}
- Accept user_id, task_id path params, db session, current_user dependency
- Verify current_user == user_id, raise 403 if mismatch
- Query task by task_id and user_id
- Return single task or 404 if not found

### 5.5 PUT /{user_id}/tasks/{task_id}
- Accept user_id, task_id path params, task: TaskUpdate schema, db session, current_user dependency
- Verify current_user == user_id, raise 403 if mismatch
- Query task by task_id and user_id
- Update task fields with provided values
- Commit changes, return updated task

### 5.6 DELETE /{user_id}/tasks/{task_id}
- Accept user_id, task_id path params, db session, current_user dependency
- Verify current_user == user_id, raise 403 if mismatch
- Query task by task_id and user_id
- Delete task from session and commit
- Return success confirmation

### 5.7 PATCH /{user_id}/tasks/{task_id}/complete
- Accept user_id, task_id path params, db session, current_user dependency
- Verify current_user == user_id, raise 403 if mismatch
- Query task by task_id and user_id
- Toggle completed field (not current_value)
- Commit changes, return updated task

Milestone complete: All core API endpoints implemented. Ready for code implementation of this phase?

## 6. Phase 4 – Schemas & Response Models

### 6.1 Create schemas.py
- Define TaskBase schema with title (str, min_length=1, max_length=200), description (str, optional, max_length=1000), completed (bool, default=False)
- Define TaskCreate(TaskBase) - inherits all from TaskBase
- Define TaskUpdate(TaskBase) - all fields optional (title: Optional[str], description: Optional[str], completed: Optional[bool])
- Define TaskRead schema for responses (include id, timestamps, exclude user_id if desired)

Milestone complete: Pydantic schemas for request/response validation implemented. Ready for code implementation of this phase?

## 7. Phase 5 – Main App & Middleware

### 7.1 Create main.py
- Initialize FastAPI app
- Configure CORSMiddleware with origins from CORS_ORIGINS env var
- Include API router
- Add lifespan event handler for database initialization

### 7.2 Configure CORS
- Allow_origins from environment variable (http://localhost:3000)
- Allow_credentials=True
- Allow_methods=["*"]
- Allow_headers=["*"]

### 7.3 Add startup event
- Execute SQLModel.metadata.create_all on startup
- Connect to database engine

Milestone complete: Main application with middleware and startup events implemented. Ready for code implementation of this phase?

## 8. Phase 6 – Error Handling & Polish

### 8.1 Add global exception handlers
- Handle HTTPException for consistent error responses
- Handle JWT-specific exceptions
- Handle database connection errors
- Log errors appropriately

### 8.2 Consistent error format
- Format: {"detail": "..."}
- Use standard HTTP status codes (401, 403, 404, 500)

### 8.3 Add basic logging
- Log authentication failures
- Log database errors
- Log request processing (optional)

Milestone complete: Error handling and logging implemented. Ready for code implementation of this phase?

## 9. Phase 7 – Testing & Verification Plan

### 9.1 Manual testing with curl/Postman
- Get JWT token from frontend (login/register)
- Test each endpoint with valid token
- Test ownership enforcement (different user_ids)
- Test error cases (invalid token, wrong user_id, missing task)

### 9.2 Key test cases
- User can create task with valid JWT
- User can only access their own tasks
- User can update/delete their own tasks
- User cannot access other users' tasks
- Invalid JWT returns 401
- Missing JWT returns 401

### 9.3 Integration verification
- Frontend should call backend at http://localhost:8000/api/{user_id}/...
- Frontend JWT should be sent as Authorization: Bearer <token>
- Response format should match frontend expectations

Milestone complete: Testing and verification plan documented. Ready for code implementation of this phase?

## 10. Docker & Deployment Notes

### 10.1 Create Dockerfile for backend
- Use python:3.11-slim base image
- Copy requirements.txt and install dependencies
- Copy application code
- Expose port 8000
- Run uvicorn main:app --host 0.0.0.0 --port 8000

### 10.2 Update docker-compose.yml
- Add backend service
- Mount .env file
- Map port 8000
- Set depends_on for database (if applicable)

Milestone complete: Docker configuration documented. Ready for code implementation of this phase?

Full backend plan complete. Next step: Implement Phase 1 of this plan.