import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import { AppProvider } from './context/AppContext';
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve([
      { id: 1, title: 'Q1 Product Roadmap', userId: 1, color: '#3b82f6' }
    ]),
  })
) as jest.Mock;

afterEach(() => {
  jest.clearAllMocks();
});

describe('Intégration Flux Utilisateur', () => {
  it('permet à un utilisateur de se connecter et de voir ses listes', async () => {
    render(
      <AppProvider>
        <App />
      </AppProvider>
    );

    // Remplir le formulaire de login
    fireEvent.change(screen.getByPlaceholderText(/email/i), {
      target: { value: 'john.doe@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText(/password/i), {
      target: { value: 'password123' },
    });

    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    // Attendre que le Header affiche le nom de l'utilisateur
    await waitFor(() => {
      expect(screen.getByText(/John/i)).toBeInTheDocument();
    });

    // Vérifier que les todos sont chargés
    expect(await screen.findByText(/Q1 Product Roadmap/i)).toBeInTheDocument();
  });
});