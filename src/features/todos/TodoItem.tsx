import { useState } from 'react';
import type { Todo, Priority } from '../../shared/types';
import { todoService } from '../../services/api/todoService';
import { useAppContext } from '../../context/AppContext';
import Button from '../../components/Button';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number, completed: boolean) => void;
}

const TodoItem = ({ todo, onToggle }: TodoItemProps) => {
  const { todos, setTodos } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority);

  const priorityColors = {
    low: 'bg-green-100 text-green-800 border-green-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    high: 'bg-red-100 text-red-800 border-red-200',
  };

  const priorityIcons = {
    low: '🟢',
    medium: '🟡',
    high: '🔴',
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      await todoService.deleteTodo(todo.id);
      setTodos(todos.filter(t => t.id !== todo.id));
    } catch (error) {
      console.error('Failed to delete todo', error);
      alert('Failed to delete task. Please try again.');
    }
  };

  const handleSaveEdit = async () => {
    try {
      const updated = await todoService.updateTodo(todo.id, {
        title: editTitle,
        description: editDescription,
        priority: editPriority,
      });
      setTodos(todos.map(t => t.id === todo.id ? updated : t));
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update todo', error);
      alert('Failed to update task. Please try again.');
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setEditPriority(todo.priority);
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return '📅 Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return '📅 Tomorrow';
    }
    
    return `📅 ${date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
    })}`;
  };

  if (isEditing) {
    return (
      <div className="bg-white border-2 border-blue-300 rounded-lg p-4 shadow-md transition-all">
        <div className="space-y-3">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Task title"
          />
          
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={2}
            placeholder="Description"
          />

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Priority:</label>
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value as Priority)}
              className="px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSaveEdit} className="flex-1">
              Save
            </Button>
            <Button onClick={handleCancelEdit} variant="secondary" className="flex-1">
              Cancel
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200 ${
      todo.completed ? 'opacity-60' : ''
    }`}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id, todo.completed)}
          className="mt-1 w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
        />

        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-medium transition-all ${
              todo.completed 
                ? 'line-through text-gray-400' 
                : 'text-gray-900'
            }`}
          >
            {todo.title}
          </h3>
          
          {todo.description && (
            <p className={`text-sm mt-1 ${
              todo.completed ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {todo.description}
            </p>
          )}

          <div className="flex flex-wrap gap-2 mt-3">
            <span
              className={`text-xs px-2 py-1 rounded-full font-medium border ${
                priorityColors[todo.priority]
              }`}
            >
              {priorityIcons[todo.priority]} {todo.priority}
            </span>

            {todo.dueDate && (
              <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                {formatDate(todo.dueDate)}
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-1">
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded transition-colors"
            title="Edit task"
          >
            ✏️
          </button>
          <button
            onClick={handleDelete}
            className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded transition-colors"
            title="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;