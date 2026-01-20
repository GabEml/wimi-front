import { render, screen } from '@testing-library/react';
import Button from './Button';

test('render le bouton', () => {
  render(<Button>Cliquez ici</Button>);
  const element = screen.getByText(/cliquez ici/i);
  expect(element).toBeDefined();
});