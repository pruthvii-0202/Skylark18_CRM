import { render, screen, fireEvent } from '@testing-library/react';
import AddLeadForm from './AddLeadForm';

test('renders AddLeadForm', () => {
  render(<AddLeadForm />);
  expect(screen.getByPlaceholderText(/enter full name/i)).toBeInTheDocument();
});

test('submitting form triggers API call', async () => {
  render(<AddLeadForm />);
  fireEvent.input(screen.getByPlaceholderText(/enter full name/i), { target: { value: 'John Doe' } });
  fireEvent.submit(screen.getByRole('button'));
  // Mock API call and assertions here
});