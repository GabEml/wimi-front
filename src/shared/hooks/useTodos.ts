import { useState, useEffect, useCallback } from 'react';
import { todoService } from '../../services/api/todoService';
import { useAppContext } from '../../context/AppContext';

export const useTodos = (userId: number | undefined) => {
  const { todos, setTodos, todoLists, setTodoLists } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);

  const fetchAllData = useCallback(async () => {
    if (!userId) return;
    setIsLoading(true);
    try {
      const [fetchedLists, fetchedTodos] = await Promise.all([
        todoService.getLists(userId),
        todoService.getTodos()
      ]);
      setTodoLists(fetchedLists);
      setTodos(fetchedTodos);
    } catch (error) {
      console.error("Failed to fetch data", error);
    } finally {
      setIsLoading(false);
    }
  }, [userId, setTodoLists, setTodos]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const handleToggle = async (id: number, completed: boolean) => {
    try {
      const updated = await todoService.updateTodo(id, { completed: !completed });
      setTodos(todos.map(t => t.id === id ? updated : t));
    } catch (err) {
      console.error("Failed to toggle todo", err);
    }
  };

  return {
    lists: todoLists,
    todos,
    isLoading,
    handleToggle,
    refresh: fetchAllData
  };
}