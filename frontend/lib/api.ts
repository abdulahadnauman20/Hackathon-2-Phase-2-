import { authClient } from "./auth-client";

// Base API configuration
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Sanitize URL to prevent injection attacks
function sanitizeEndpoint(endpoint: string): string {
  // Prevent protocol-relative URLs and ensure proper path structure
  if (endpoint.startsWith('//') || endpoint.includes('../') || endpoint.includes('./')) {
    throw new Error('Invalid endpoint format');
  }
  
  // Ensure endpoint starts with /
  return endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
}

// Generic API request function with JWT token
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  // Get the session to retrieve the JWT token
  const { data: session } = await authClient.getSession();
  const token = session?.accessToken ?? (session as { token?: string })?.token;

  // Sanitize the endpoint to prevent URL injection
  const sanitizedEndpoint = sanitizeEndpoint(endpoint);
  
  // Construct the full URL
  const url = `${BASE_URL}${sanitizedEndpoint}`;

  // Set default headers and merge with provided options
  const config: RequestInit = {
    headers: {
      "Content-Type": "application/json",
      // Prevent header injection by ensuring clean headers
      ...(token && { Authorization: `Bearer ${token.replace(/[\r\n]/g, '')}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);

    // Handle different response statuses
    if (!response.ok) {
      // Limit error message length to prevent potential XSS
      const errorData = await response.json().catch(() => ({}));
      const rawErrorMessage = errorData.detail || `HTTP error! status: ${response.status}`;
      const errorMessage = rawErrorMessage.substring(0, 500); // Limit length

      switch (response.status) {
        case 401:
          throw new Error("Unauthorized: Please log in again");
        case 403:
          throw new Error("Forbidden: You don't have access to this resource");
        case 404:
          throw new Error("Resource not found");
        default:
          throw new Error(errorMessage);
      }
    }

    // For successful responses, return the JSON data
    return await response.json();
  } catch (error) {
    // Handle network errors or other exceptions
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error("Network error: Unable to connect to the server");
    }
    throw error;
  }
}

// API functions for task operations
export const api = {
  // Get all tasks for the authenticated user
  async getTasks(): Promise<any[]> {
    return apiRequest(`/api/tasks`);
  },

  // Get a specific task by ID
  async getTaskById(id: number): Promise<any> {
    return apiRequest(`/api/tasks/${id}`);
  },

  // Create a new task
  async createTask(taskData: { title: string; description?: string }): Promise<any> {
    return apiRequest(`/api/tasks`, {
      method: "POST",
      body: JSON.stringify(taskData),
    });
  },

  // Update an existing task
  async updateTask(id: number, taskData: { 
    title?: string; 
    description?: string; 
    completed?: boolean 
  }): Promise<any> {
    return apiRequest(`/api/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify(taskData),
    });
  },

  // Delete a task
  async deleteTask(id: number): Promise<void> {
    await apiRequest(`/api/tasks/${id}`, {
      method: "DELETE",
    });
  },

  // Toggle task completion status
  async toggleTaskComplete(id: number): Promise<any> {
    return apiRequest(`/api/tasks/${id}/complete`, {
      method: "PATCH",
    });
  },
};