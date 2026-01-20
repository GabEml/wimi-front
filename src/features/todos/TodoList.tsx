import { useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import type { Todo } from '../../shared/types';
import TodoItem from './TodoItem';
import Spinner from '../../components/Spinner';

export type SortType = 'date' | 'priority' | 'title';

interface TodoListProps {
  todos: Todo[];
  isLoading: boolean;
  onToggle: (id: number, completed: boolean) => void;
  sortBy: SortType;
}

const TodoList = ({ todos, isLoading, onToggle, sortBy }: TodoListProps) => {
  const { filter, searchQuery, todoLists } = useAppContext();

  const priorityWeight = { high: 3, medium: 2, low: 1 };

  const filteredAndSortedTodos = useMemo(() => {
    let filtered = todos;

    // Appliquer le filtre de statut
    if (filter === 'completed') {
      filtered = filtered.filter(t => t.completed);
    } else if (filter === 'active') {
      filtered = filtered.filter(t => !t.completed);
    }

    // Appliquer la recherche
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        t =>
          t.title.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query)
      );
    }

    // Appliquer le tri
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        
        case 'priority':
          return priorityWeight[b.priority] - priorityWeight[a.priority];
        
        case 'title':
          return a.title.localeCompare(b.title);
        
        default:
          return 0;
      }
    });

    return sorted;
  }, [todos, filter, searchQuery, sortBy]);

  // Grouper les todos par liste
  const todosByList = useMemo(() => {
    const grouped: { [listId: number]: Todo[] } = {};
    
    filteredAndSortedTodos.forEach(todo => {
      if (!grouped[todo.todoListId]) {
        grouped[todo.todoListId] = [];
      }
      grouped[todo.todoListId].push(todo);
    });

    return grouped;
  }, [filteredAndSortedTodos]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-16">
        <Spinner size="lg" />
        <span className="ml-3 text-gray-600">Loading your tasks...</span>
      </div>
    );
  }

  if (filteredAndSortedTodos.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">
          {searchQuery 
            ? '🔍' 
            : filter === 'completed' 
            ? '✅' 
            : filter === 'active' 
            ? '📝' 
            : '📋'}
        </div>
        <p className="text-xl text-gray-600 font-medium mb-2">
          {searchQuery
            ? 'No tasks found'
            : filter === 'completed'
            ? 'No completed tasks yet'
            : filter === 'active'
            ? 'No active tasks'
            : 'No tasks yet'}
        </p>
        <p className="text-gray-500">
          {searchQuery
            ? 'Try a different search term'
            : filter === 'active'
            ? 'Create a new task to get started!'
            : 'Great job! Keep up the good work 🎉'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {Object.entries(todosByList).map(([listId, listTodos]) => {
        const list = todoLists.find(l => l.id === Number(listId));
        
        return (
          <div key={listId} className="animate-fadeIn">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-4 h-4 rounded-full shadow-sm"
                style={{ backgroundColor: list?.color || '#999' }}
              />
              <h2 className="text-xl font-bold text-gray-800">
                {list?.title || 'Unknown List'}
              </h2>
              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">
                {listTodos.length} {listTodos.length === 1 ? 'task' : 'tasks'}
              </span>
            </div>
            
            <div className="space-y-3">
              {listTodos.map(todo => (
                <div key={todo.id} className="animate-slideIn">
                  <TodoItem todo={todo} onToggle={onToggle} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TodoList;