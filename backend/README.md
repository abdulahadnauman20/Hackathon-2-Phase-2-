# Todo Backend API

This is a FastAPI-based backend for the Todo application with JWT authentication and full CRUD operations for tasks.

## Features

- JWT-based authentication
- Full CRUD operations for tasks
- User-specific task management
- Secure data isolation
- PostgreSQL database integration

## Prerequisites

- Python 3.11+
- PostgreSQL database (Neon recommended)
- Better Auth for frontend authentication

## Installation

1. Clone the repository
2. Navigate to the backend directory
3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Create a `.env` file with the following variables:

```env
BETTER_AUTH_SECRET=your_secret_key
DATABASE_URL=postgresql://username:password@host:port/database
API_PORT=8000
CORS_ORIGINS=http://localhost:3000
```

## Running the Application

### Direct Execution

```bash
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`.

### Using Docker

Build and run the container:

```bash
docker build -t todo-backend .
docker run -p 8000:8000 --env-file .env todo-backend
```

### Using Docker Compose

```bash
docker-compose up
```

## API Endpoints

All endpoints require a valid JWT token in the Authorization header as `Bearer <token>`.

- `GET /api/{user_id}/tasks` - Get all tasks for the user
- `POST /api/{user_id}/tasks` - Create a new task
- `GET /api/{user_id}/tasks/{task_id}` - Get a specific task
- `PUT /api/{user_id}/tasks/{task_id}` - Update a task
- `DELETE /api/{user_id}/tasks/{task_id}` - Delete a task
- `PATCH /api/{user_id}/tasks/{task_id}/complete` - Toggle task completion status

## Authentication

This backend relies on Better Auth for user authentication. The frontend should handle user registration and login, and attach the JWT token to all API requests in the Authorization header as `Bearer <token>`.

## Security

- All endpoints validate that the authenticated user ID matches the requested user ID
- Unauthorized access attempts return 401 or 403 errors
- Input validation is performed using Pydantic models