// Define the Task type based on the data-model.md specification
export interface Task {
  id: number;
  userId: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Define the TaskFormData type for form handling
export interface TaskFormData {
  title: string;
  description: string;
  completed?: boolean;
}

// Define the User type based on the data-model.md specification
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

// Define the SessionData type based on the data-model.md specification
export interface SessionData {
  user: User;
  expiresAt: Date;
  accessToken: string;
}

// Define the ApiResponse generic type based on the data-model.md specification
export interface ApiResponse<T> {
  data: T;
  error?: string;
  success: boolean;
}