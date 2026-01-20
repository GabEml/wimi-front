import type { Todo, TodoList } from '../../shared/types';
import { fetchClient } from './client';

export const todoService = {
  getLists: (userId: number): Promise<TodoList[]> => 
    fetchClient(`/todoLists?userId=${userId}`),
    
  getTodos: (): Promise<Todo[]> => 
    fetchClient('/todos'),

  updateTodo: (id: number, data: Partial<Todo>): Promise<Todo> =>
    fetchClient(`/todos/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),

  createTodo: (data: Omit<Todo, 'id' | 'createdAt'>): Promise<Todo> =>
    fetchClient('/todos', { 
      method: 'POST', 
      body: JSON.stringify({ ...data, createdAt: new Date().toISOString() }) 
    }),

  deleteTodo: (id: number): Promise<void> =>
    fetchClient(`/todos/${id}`, { method: 'DELETE' }),
};