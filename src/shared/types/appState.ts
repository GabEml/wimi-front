import type { FilterType, Todo, TodoList } from "./todo";
import type { User } from "./user";

export interface AppState {
  user: User | null;
  todoLists: TodoList[];
  todos: Todo[];
  theme: 'light' | 'dark';
  filter: FilterType;
  searchQuery: string;
}