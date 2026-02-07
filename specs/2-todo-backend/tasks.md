# Todo Backend Implementation Tasks

## Feature Overview

This document outlines the implementation tasks for the Todo Backend with Authentication and CRUD Operations. The backend will provide a complete REST API for the todo application with JWT-based authentication, user-specific task management, and secure data isolation.

## Phase 1: Setup

- [X] T001 Create backend directory structure with all required files
- [X] T002 Create requirements.txt with all required dependencies
- [X] T003 Create .env file with required environment variables
- [X] T004 Create CLAUDE.md with backend guidelines

## Phase 2: Foundational Components

- [X] T005 [P] Create db.py with SQLModel engine and session configuration
- [X] T006 [P] Create models.py with Task model definition
- [X] T007 [P] Create schemas.py with Pydantic models (TaskBase, TaskCreate, TaskUpdate, TaskRead)
- [X] T008 [P] Create auth.py with JWT authentication dependency

## Phase 3: User Story 1 - User Registration and Login (Priority: P1)

- [X] T009 [US1] Create main.py with FastAPI app initialization
- [X] T010 [US1] Configure CORS middleware for frontend integration
- [X] T011 [US1] Add lifespan event for database table creation
- [X] T012 [US1] Create routes/tasks.py with APIRouter
- [X] T013 [US1] Implement GET /{user_id}/tasks endpoint with authentication check
- [ ] T014 [US1] Test user can retrieve their own tasks with valid JWT

## Phase 4: User Story 2 - Create and View Personal Tasks (Priority: P1)

- [X] T015 [US2] Implement POST /{user_id}/tasks endpoint with authentication check
- [X] T016 [US2] Add validation to ensure user_id matches authenticated user
- [ ] T017 [US2] Test user can create new tasks with valid JWT
- [ ] T018 [US2] Test user can view their newly created tasks
- [ ] T019 [US2] Verify proper error handling for invalid requests

## Phase 5: User Story 3 - Update and Delete Tasks (Priority: P2)

- [X] T020 [US3] Implement PUT /{user_id}/tasks/{task_id} endpoint with authentication check
- [X] T021 [US3] Implement DELETE /{user_id}/tasks/{task_id} endpoint with authentication check
- [X] T022 [US3] Add proper ownership validation for update/delete operations
- [ ] T023 [US3] Test user can update their own tasks
- [ ] T024 [US3] Test user can delete their own tasks
- [ ] T025 [US3] Verify users cannot modify other users' tasks

## Phase 6: User Story 4 - Toggle Task Completion Status (Priority: P2)

- [X] T026 [US4] Implement PATCH /{user_id}/tasks/{task_id}/complete endpoint with authentication check
- [X] T027 [US4] Add logic to toggle completion status of tasks
- [ ] T028 [US4] Test user can toggle completion status of their tasks
- [ ] T029 [US4] Verify proper error handling for invalid task IDs

## Phase 7: Error Handling & Polish

- [X] T030 Add global exception handlers for consistent error responses
- [X] T031 Implement proper 401, 403, and 404 error responses
- [X] T032 Add basic logging for authentication failures and database errors
- [X] T033 Verify all endpoints return consistent error formats

## Phase 8: Testing & Verification

- [ ] T034 Test all endpoints with valid JWT tokens
- [ ] T035 Test ownership enforcement (users accessing other users' tasks)
- [ ] T036 Test error cases (invalid tokens, wrong user_ids, missing tasks)
- [ ] T037 Verify frontend integration by calling backend endpoints

## Phase 9: Docker & Deployment

- [X] T038 Create Dockerfile for backend service
- [X] T039 Update docker-compose.yml with backend service configuration
- [X] T040 Document deployment instructions

## Dependencies

- User Story 1 (P1) must be completed before User Story 2 (P1)
- User Story 2 (P1) must be completed before User Story 3 (P2)
- User Story 3 (P2) must be completed before User Story 4 (P2)
- All foundational components (Phase 2) must be completed before any user story phases

## Parallel Execution Opportunities

- T005-T008 (Foundational components) can be developed in parallel as they work with different files
- T020 and T021 (Update and Delete endpoints) can be developed in parallel
- T034-T037 (Testing tasks) can be executed in parallel with different test scenarios

## Implementation Strategy

1. Start with Phase 1 and 2 to establish the foundation
2. Implement User Story 1 and 2 together as they form the core functionality (MVP)
3. Add User Story 3 and 4 for complete CRUD functionality
4. Polish with error handling and testing
5. Package for deployment with Docker