import { todoService } from './todoService';

const mockFetch = jest.fn();
global.fetch = mockFetch as unknown as typeof fetch;

describe('todoService', () => {
  beforeEach(() => {
    mockFetch.mockClear();
  });

  it('devrait récupérer les listes pour un utilisateur donné', async () => {
    mockFetch.mockImplementation(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([{ id: 1, title: 'Test List' }]),
      })
    );

    const lists = await todoService.getLists(1);
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/todoLists?userId=1'), 
      expect.any(Object)
    );
    expect(lists[0].title).toBe('Test List');
  });
});