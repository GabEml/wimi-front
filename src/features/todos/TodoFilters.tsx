import { useAppContext } from '../../context/AppContext';
import type { FilterType } from '../../shared/types';

export type SortType = 'date' | 'priority' | 'title';

interface TodoFiltersProps {
  sortBy: SortType;
  onSortChange: (sort: SortType) => void;
}

const TodoFilters = ({ sortBy, onSortChange }: TodoFiltersProps) => {
  const { filter, setFilter, searchQuery, setSearchQuery } = useAppContext();

  const filters: { value: FilterType; label: string; icon: string }[] = [
    { value: 'all', label: 'All', icon: '📋' },
    { value: 'active', label: 'Active', icon: '⚡' },
    { value: 'completed', label: 'Completed', icon: '✅' },
  ];

  const sortOptions: { value: SortType; label: string; icon: string }[] = [
    { value: 'date', label: 'Due Date', icon: '📅' },
    { value: 'priority', label: 'Priority', icon: '🎯' },
    { value: 'title', label: 'Title', icon: '🔤' },
  ];

  return (
    <div className="space-y-4 mb-6">
      {/* Barre de recherche */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search tasks by title or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
        />
        <span className="absolute left-3 top-3.5 text-gray-400 text-lg">
          🔍
        </span>
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        {/* Filtres par statut */}
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                filter === f.value
                  ? 'bg-blue-600 text-white shadow-md scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="mr-1">{f.icon}</span>
              {f.label}
            </button>
          ))}
        </div>

        {/* Tri */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 font-medium">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortType)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm font-medium text-gray-700"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.icon} {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default TodoFilters;