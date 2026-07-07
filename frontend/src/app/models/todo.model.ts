export type Priority = 'low' | 'medium' | 'high';

export interface Todo {
  _id?: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateTodoPayload {
  title: string;
  description?: string;
  priority: Priority;
}

export interface UpdateTodoPayload {
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
}
