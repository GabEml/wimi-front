import { render, screen, fireEvent } from '@testing-library/react';
import TodoItem from './TodoItem';
import { AppProvider } from '../../context/AppContext';

const mockTodo = {
  id: 1,
  title: 'Acheter du pain',
  description: 'Boulangerie artisanale',
  completed: false,
  priority: 'high' as const,
  todoListId: 1,
  dueDate: '2024-12-31'
};

describe('TodoItem', () => {
  it('affiche correctement le titre du todo', () => {
    render(
      <AppProvider>
        <TodoItem todo={mockTodo} onToggle={() => { }} />
      </AppProvider>
    );
    expect(screen.getByText('Acheter du pain')).toBeInTheDocument();
  });

  it('appelle onToggle lors du clic sur la checkbox', () => {
    const handleToggle = jest.fn();
    render(
      <AppProvider>
        <TodoItem todo={mockTodo} onToggle={handleToggle} />
      </AppProvider>
    );
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);

    expect(handleToggle).toHaveBeenCalledTimes(1);
  });
});