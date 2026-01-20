import { useState } from 'react';
import { useAuth } from '../../shared/hooks/useAuth';
import { useTodos } from '../../shared/hooks/useTodos';
import TodoList from './TodoList';
import TodoFilters, { type SortType } from './TodoFilters';
import CreateTodoModal from './CreateTodoModal';
import Button from '../../components/Button';

const TodosView = () => {
  const { user } = useAuth();
  const { todos, isLoading, handleToggle, refresh } = useTodos(user?.id);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortType>('date');

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            My Tasks
          </h1>
          <p className="text-gray-600">
            Organize and track your work efficiently
          </p>
        </div>
        
        <div className="flex gap-3">
          <Button 
            onClick={refresh} 
            variant="secondary" 
            disabled={isLoading}
            className="flex items-center gap-2"
          >
            <span className={isLoading ? 'animate-spin' : ''}>🔄</span>
            Refresh
          </Button>
          <Button 
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
          >
            <span className="text-xl">+</span>
            New Task
          </Button>
        </div>
      </div>

      {/* Filtres et recherche */}
      <TodoFilters sortBy={sortBy} onSortChange={setSortBy} />

      {/* Liste des todos */}
      <TodoList 
        todos={todos} 
        isLoading={isLoading} 
        onToggle={handleToggle}
        sortBy={sortBy}
      />

      {/* Modal de création */}
      <CreateTodoModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
};

export default TodosView;