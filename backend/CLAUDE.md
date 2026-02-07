# Backend Guidelines

This document contains guidelines for the backend implementation of the Todo app.

## Tech Stack
- FastAPI for API framework
- SQLModel for ORM, models, sessions (sync mode for simplicity)
- PyJWT for JWT decoding/verification
- Pydantic (via SQLModel) for request/response validation
- HTTPException for errors (401, 403, 404, etc.)
- Dependency injection for auth and DB sessions
- CORS middleware to allow frontend

## Database Setup
- Connect to Neon PostgreSQL via SQLModel.engine
- Users table: Assume Better Auth manages it on frontend side; backend only references user_id (str) in tasks

## JWT Verification Logic
- Dependency: def get_current_user(token: str = Header(None)):
- If no token: raise HTTPException(401, "No token")
- Try: payload = jwt.decode(token, BETTER_AUTH_SECRET, algorithms=["HS256"])
- Except: raise HTTPException(401, "Invalid token")
- user_id = payload.get("sub") or payload.get("id") # Adjust based on Better Auth payload
- Return user_id
- In every endpoint: user_id: str = Depends(get_current_user)
- Then check if user_id == path_user_id else 403

## Endpoints Implementation
- Use router = APIRouter(prefix="/api")
- For all endpoints, verify user_id matches current_user, raise 403 if not
- Use Pydantic models for request/response validation

## Error Handling
- Detailed messages in dev, minimal in prod
- Logging: Basic print or logging module for debug
- Return appropriate HTTP status codes (401, 403, 404, etc.)