import { render, screen } from '@testing-library/react';
import App from './AppModern.tsx';

test('renders Home link', () => {
  render(<App />);
  // "Home" appears in both the navbar and the footer — assert at least one exists
  const homeLinks = screen.getAllByText(/Home/i);
  expect(homeLinks.length).toBeGreaterThan(0);
});
