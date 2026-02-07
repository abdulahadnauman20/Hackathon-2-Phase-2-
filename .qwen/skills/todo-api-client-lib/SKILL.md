---
name: Todo API Client Library
description: Typed fetch/axios wrapper with JWT
triggers: api, client, fetch, axios, lib/api.ts
---

Create /lib/api.ts:

export const api = {
  async getTasks() {
    const token = ... // from session or local
    const res = await fetch('/api/tasks', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error(...);
    return res.json();
  },
  // similar for post, put, delete, patch
}