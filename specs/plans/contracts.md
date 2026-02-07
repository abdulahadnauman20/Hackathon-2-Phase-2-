# API Contracts: Todo App Frontend

## Overview
This document defines the API contracts that the frontend will use to communicate with the backend. These contracts represent the expected endpoints and data structures that will be implemented on the backend.

## Authentication Endpoints

### POST /api/auth/register
Register a new user account

**Request:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string"
}
```

**Response (Success):**
```json
{
  "user": {
    "id": "string",
    "email": "string",
    "name": "string"
  },
  "session": {
    "accessToken": "string",
    "expiresAt": "ISODateString"
  }
}
```

**Response (Error):**
```json
{
  "error": "string"
}
```

### POST /api/auth/login
Authenticate a user

**Request:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (Success):**
```json
{
  "user": {
    "id": "string",
    "email": "string",
    "name": "string"
  },
  "session": {
    "accessToken": "string",
    "expiresAt": "ISODateString"
  }
}
```

**Response (Error):**
```json
{
  "error": "string"
}
```

### POST /api/auth/logout
Log out the current user

**Request Headers:**
```
Authorization: Bearer {token}
```

**Response (Success):**
```json
{
  "success": true
}
```

## Task Management Endpoints

### GET /api/tasks
Get all tasks for the authenticated user

**Request Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- status: "all" | "pending" | "completed" (optional, default: "all")
- sort: "created" | "title" | "due_date" (optional, default: "created")

**Response (Success):**
```json
{
  "tasks": [
    {
      "id": 1,
      "userId": "string",
      "title": "string",
      "description": "string",
      "completed": false,
      "createdAt": "ISODateString",
      "updatedAt": "ISODateString"
    }
  ]
}
```

**Response (Error):**
```json
{
  "error": "string"
}
```

### POST /api/tasks
Create a new task

**Request Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "title": "string",
  "description": "string"
}
```

**Response (Success):**
```json
{
  "task": {
    "id": 1,
    "userId": "string",
    "title": "string",
    "description": "string",
    "completed": false,
    "createdAt": "ISODateString",
    "updatedAt": "ISODateString"
  }
}
```

**Response (Error):**
```json
{
  "error": "string"
}
```

### GET /api/tasks/{id}
Get a specific task by ID

**Request Headers:**
```
Authorization: Bearer {token}
```

**Response (Success):**
```json
{
  "task": {
    "id": 1,
    "userId": "string",
    "title": "string",
    "description": "string",
    "completed": false,
    "createdAt": "ISODateString",
    "updatedAt": "ISODateString"
  }
}
```

**Response (Error - 404):**
```json
{
  "error": "Task not found"
}
```

**Response (Error - 403):**
```json
{
  "error": "No access to this task"
}
```

### PUT /api/tasks/{id}
Update a specific task

**Request Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "title": "string",
  "description": "string",
  "completed": false
}
```

**Response (Success):**
```json
{
  "task": {
    "id": 1,
    "userId": "string",
    "title": "string",
    "description": "string",
    "completed": false,
    "createdAt": "ISODateString",
    "updatedAt": "ISODateString"
  }
}
```

**Response (Error - 404):**
```json
{
  "error": "Task not found"
}
```

**Response (Error - 403):**
```json
{
  "error": "No access to this task"
}
```

### DELETE /api/tasks/{id}
Delete a specific task

**Request Headers:**
```
Authorization: Bearer {token}
```

**Response (Success):**
```json
{
  "success": true
}
```

**Response (Error - 404):**
```json
{
  "error": "Task not found"
}
```

**Response (Error - 403):**
```json
{
  "error": "No access to this task"
}
```

### PATCH /api/tasks/{id}/complete
Toggle the completion status of a task

**Request Headers:**
```
Authorization: Bearer {token}
```

**Response (Success):**
```json
{
  "task": {
    "id": 1,
    "userId": "string",
    "title": "string",
    "description": "string",
    "completed": true,
    "createdAt": "ISODateString",
    "updatedAt": "ISODateString"
  }
}
```

**Response (Error - 404):**
```json
{
  "error": "Task not found"
}
```

**Response (Error - 403):**
```json
{
  "error": "No access to this task"
}
```