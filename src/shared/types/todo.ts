export type Priority = 'low' | 'medium' | 'high';
export type FilterType = 'all' | 'completed' | 'active';

export interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  todoListId: number;
  priority: Priority;
  dueDate: string;
  createdAt?: string;
}

export interface TodoList {
  id: number;
  title: string;
  userId: number;
  color: string;
  createdAt?: string;
}