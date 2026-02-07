# Data Model: Frontend Todo App

## Entities

### User
Represents a registered user of the application

**Fields:**
- id: string (unique identifier, typically UUID)
- email: string (user's email address, used for login)
- name: string (user's display name)
- createdAt: Date (timestamp when account was created)
- updatedAt: Date (timestamp when account was last updated)

**Relationships:**
- Has many: tasks (one user can have multiple tasks)

### Task
Represents a task created by a user

**Fields:**
- id: number (unique identifier for the task)
- userId: string (foreign key linking to the user who owns this task)
- title: string (required, 1-200 characters, the main task description)
- description: string (optional, up to 1000 characters, additional details about the task)
- completed: boolean (whether the task is completed, default: false)
- createdAt: Date (timestamp when task was created)
- updatedAt: Date (timestamp when task was last updated)

**Validation Rules:**
- title: Required, minimum 1 character, maximum 200 characters
- description: Optional, maximum 1000 characters
- completed: Boolean value, default to false

**State Transitions:**
- Incomplete → Complete (when user marks task as done)
- Complete → Incomplete (when user unmarks completed task)

## Component Data Structures

### TaskFormData
Used for task creation and editing forms

**Fields:**
- title: string (required, 1-200 characters)
- description: string (optional, up to 1000 characters)
- completed: boolean (optional, default: false)

### SessionData
Represents the user session data from Better Auth

**Fields:**
- user: User object (contains user information)
- expiresAt: Date (when the session expires)
- accessToken: string (JWT token for API authentication)

### ApiResponse<T>
Generic structure for API responses

**Fields:**
- data: T (the main data payload)
- error?: string (optional error message)
- success: boolean (whether the request was successful)