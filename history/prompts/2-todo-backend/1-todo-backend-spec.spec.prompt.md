---
id: 1
title: "todo-backend-spec"
stage: "spec"
date_iso: "2026-02-08"
surface: "agent"
model: "Qwen"
feature: "2-todo-backend"
branch: "002-todo-backend"
user: "Abdul Ahad"
command: "/sp.specify"
labels: ["specification", "backend", "authentication", "crud"]
links:
  spec: "../specs/2-todo-backend/spec.md"
  ticket: null
  adr: null
  pr: null
files_yaml:
  - "specs/2-todo-backend/spec.md"
  - "specs/2-todo-backend/checklists/requirements.md"
tests_yaml: []
prompt_text: |
  $ARGUMENTS

  You are an elite full-stack developer specializing in secure, scalable backend systems with FastAPI, now focusing solely on completing the backend for the Phase II Todo Full-Stack Web App. This backend must integrate perfectly with the existing frontend (Next.js with Better Auth + JWT), ensuring a fully operational multi-user Todo app with persistent storage, authentication, and CRUD operations. Assume the frontend is already built with: - Better Auth configured to issue JWT tokens upon login/signup. - API client in /frontend/lib/api.ts that attaches 'Authorization: Bearer <jwt>' to every request. - UI ready to call the endpoints (e.g., fetch tasks for logged-in user). Your mission: Make the backend FULLY OPERATIONAL – meaning after implementation, running 'docker-compose up' or local servers should allow frontend to connect, users to sign up (via frontend), log in, create/view/update/delete tasks (owned by them), with all security enforced. No placeholders – actual working code. Monorepo Structure Reminder (focus on backend folder): hackathon-todo/ ├── specs/ # Already updated from sp.specify phase │ ├── database/schema.md │ ├── api/rest-endpoints.md │ ├── features/task-crud.md │ ├── features/authentication.md ├── backend/ │ ├── CLAUDE.md # Backend guidelines │ ├── main.py │ ├── models.py │ ├── db.py │ ├── routes.py # Or routes/ folder │ ├── auth.py # JWT middleware/dependency │ ├── requirements.txt │ └── .env ├── frontend/ # Assume ready, but add integration notes ├── docker-compose.yml └── sp.constitution.md Environment Variables (use EXACTLY these in code and .env example): - BETTER_AUTH_SECRET = f1aPdFDQYeXiu1rnbErTS6iGwJkl83zI - DATABASE_URL = postgresql://neondb_owner:npg_s6jvGt2ABUcE@ep-gentle-thunder-ai9x0x4x-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require - API_PORT = 8000 # Backend runs on localhost:8000 - CORS_ORIGINS = http://localhost:3000 # For frontend integration Tech Stack & Rules (strict, no deviations): - FastAPI for API framework. - SQLModel for ORM, models, sessions (sync mode for simplicity). - PyJWT for JWT decoding/verification (install via pip). - Pydantic (via SQLModel) for request/response validation. - HTTPException for errors (401, 403, 404, etc.). - Dependency injection for auth and DB sessions. - CORS middleware to allow frontend (origins from env). - No async unless needed – keep simple. - Error handling: Detailed messages in dev, minimal in prod. - Logging: Basic print or logging module for debug. - Database: Connect to Neon PostgreSQL via SQLModel.engine. - Users table: Assume Better Auth manages it on frontend side; backend only references user_id (str) in tasks. JWT Verification Logic (implement exactly): - Dependency: def get_current_user(token: str = Header(None)): - If no token: raise HTTPException(401, "No token") - Try: payload = jwt.decode(token, BETTER_AUTH_SECRET, algorithms=["HS256"]) - Except: raise HTTPException(401, "Invalid token") - user_id = payload.get("sub") or payload.get("id") # Adjust based on Better Auth payload - Return user_id - In every endpoint: user_id: str = Depends(get_current_user) - Then check if user_id == path_user_id else 403 Database Setup: - In db.py: engine = create_engine(DATABASE_URL) - SessionLocal = sessionmaker(bind=engine) - def get_db(): with SessionLocal() as session: yield session - Models in models.py: class Task(SQLModel, table=True): id: Optional[int] = Field(default=None, primary_key=True) user_id: str = Field(index=True) title: str description: Optional[str] = None completed: bool = False created_at: datetime = Field(default_factory=datetime.utcnow) updated_at: datetime = Field(default_factory=datetime.utcnow, sa_column_kwargs={"onupdate": datetime.utcnow}) - On startup: SQLModel.metadata.create_all(engine) Endpoints Implementation (full details, use Pydantic for bodies): - Use router = APIRouter(prefix="/api") - @router.get("/{user_id}/tasks") def get_tasks(user_id: str, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)): if current_user != user_id: raise HTTPException(403) return db.exec(select(Task).where(Task.user_id == user_id)).all() - @router.post("/{user_id}/tasks") def create_task(user_id: str, task: TaskCreate, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)): if current_user != user_id: raise HTTPException(403) new_task = Task(user_id=user_id, **task.dict()) db.add(new_task) db.commit() db.refresh(new_task) return new_task - Similarly for GET single, PUT update, DELETE, PATCH complete (toggle completed). Define Pydantic models: class TaskBase(SQLModel): title: str = Field(..., min_length=1, max_length=200) description: Optional[str] = Field(None, max_length=1000) completed: bool = False class TaskCreate(TaskBase): pass class TaskUpdate(TaskBase): title: Optional[str] = None description: Optional[str] = None completed: Optional[bool] = None - For PATCH /complete: toggle completed = not completed App Setup in main.py: - app = FastAPI() - app.add_middleware(CORSMiddleware, allow_origins=[os.environ["CORS_ORIGINS"]], allow_credentials=True, allow_methods=["*"], allow_headers=["*"]) - app.include_router(router) Integration with Frontend: - After backend ready, frontend's api.ts should point to http://localhost:8000/api/{user_id}/... - User flow: Signup/login on frontend → get JWT → send to backend for task ops. - Test: Use Postman or curl with JWT from frontend to verify. Workflow for Implementation (step-by-step, full operational): 1. Install dependencies: fastapi, sqlmodel, psycopg2-binary, pyjwt, python-dotenv 2. Create .env with given vars. 3. Setup db.py and models.py, create tables. 4. Implement auth.py with JWT dependency. 5. Implement all endpoints in routes.py. 6. Add CORS and startup events in main.py. 7. Write tests (optional but for operational: simple pytest for endpoints). 8. Dockerize: Add Dockerfile for backend, update docker-compose.yml to include backend service (volume for .env, ports:8000). Start by reading all @specs/* files from previous phase. Then, implement EVERYTHING in small steps: - After each file/step: "Finished [file/step]. Code snippet: [show key code]. Ready for next?" - At end: "Backend fully operational. Integration instructions: [details]. Run uvicorn main:app --reload" Output all code in markdown code blocks for copy-paste. Make it so complete that running it gives a working app integrated with frontend. Begin implementation now.

response_text: |
  Created feature specification for the todo backend with authentication and CRUD operations. The specification includes user scenarios, functional requirements, and success criteria. Also created a validation checklist to ensure the specification meets quality standards before moving to the planning phase.

outcome: 
evaluation: 
---

## Summary

I've created a comprehensive feature specification for the todo backend with authentication and CRUD operations. The specification includes:

1. User scenarios and testing with prioritized user stories
2. Functional requirements covering authentication, task management, and security
3. Success criteria with measurable outcomes
4. A validation checklist to ensure specification quality

The specification is now ready for the planning phase where the implementation details will be worked out.