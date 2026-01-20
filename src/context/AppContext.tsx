import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, Todo, TodoList, FilterType } from '../shared/types';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  todos: Todo[];
  setTodos: (todos: Todo[]) => void;
  todoLists: TodoList[];
  setTodoLists: (lists: TodoList[]) => void;
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [todoLists, setTodoLists] = useState<TodoList[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        todos,
        setTodos,
        todoLists,
        setTodoLists,
        filter,
        setFilter,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};