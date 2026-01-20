import { useAppContext } from '../../context/AppContext';
import { useMemo } from 'react';

const Sidebar = () => {
  const { todoLists, todos, user } = useAppContext();

  const getListCount = (listId: number) => {
    return todos.filter(t => t.todoListId === listId && !t.completed).length;
  };

  // Calcul des statistiques
  const stats = useMemo(() => {
    const totalTodos = todos.length;
    const completedTodos = todos.filter(t => t.completed).length;
    const activeTodos = totalTodos - completedTodos;
    const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

    return {
      total: totalTodos,
      completed: completedTodos,
      active: activeTodos,
      completionRate
    };
  }, [todos]);

  return (
    <aside className="w-64 bg-white border-r h-[calc(100vh-64px)] overflow-y-auto">
      {/* Section Statistiques */}
      <div className="p-4 border-b bg-gradient-to-br from-blue-50 to-indigo-50">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">📊 Your Statistics</h3>
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Total Tasks</span>
            <span className="font-bold text-gray-900">{stats.total}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Active</span>
            <span className="font-semibold text-blue-600">{stats.active}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Completed</span>
            <span className="font-semibold text-green-600">{stats.completed}</span>
          </div>
          
          {/* Barre de progression */}
          <div className="mt-3">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-gray-600">Completion Rate</span>
              <span className="text-xs font-bold text-indigo-600">{stats.completionRate}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${stats.completionRate}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section Listes */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">📋 Your Lists</h2>
        
        <div className="space-y-2">
          {todoLists.map((list) => {
            const activeCount = getListCount(list.id);
            return (
              <div
                key={list.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: list.color }}
                  />
                  <span className="text-sm font-medium text-gray-700 truncate group-hover:text-gray-900">
                    {list.title}
                  </span>
                </div>
                {activeCount > 0 && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-semibold">
                    {activeCount}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {todoLists.length === 0 && (
          <div className="text-center py-8">
            <p className="text-sm text-gray-500">No lists available</p>
            <p className="text-xs text-gray-400 mt-1">Create your first list to get started</p>
          </div>
        )}
      </div>

      {/* Section Profile (en bas) */}
      {user && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-white">
          <div className="flex items-center gap-3">
            <img
              src={user.avatar}
              alt={`${user.firstName} ${user.lastName}`}
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs text-gray-500 truncate">{user.role}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;