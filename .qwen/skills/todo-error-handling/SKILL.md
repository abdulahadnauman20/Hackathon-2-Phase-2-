---
name: Todo Error Handling & Feedback
description: Backend HTTPException + frontend toast / alerts
triggers: error, exception, toast, alert, 401, 403, 404, validation, fail
---

Backend: HTTPException + {"detail": "..."}
Frontend: sonner toast on error
- 401 → redirect /login
- 403 → "No access to this task"
- 404 → "Task not found"
- Validation → field errors

Make messages user-friendly.