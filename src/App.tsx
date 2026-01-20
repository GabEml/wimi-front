import { useAuth } from './shared/hooks/useAuth';
import LoginPage from './features/auth/LoginPage';
import TodosView from './features/todos/TodosView';

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="app">
      {isAuthenticated ? <TodosView /> : <LoginPage />}
    </div>
  );
}

export default App;
