import { render, screen, fireEvent } from '@testing-library/react';
import AddLead from './AddLead';
import { ToastProvider } from '@/lib/useToast';

describe('<AddLead />', () => {
  it('renders the form', () => {
    render(<ToastProvider><AddLead /></ToastProvider>);
    expect(screen.getByPlaceholderText(/enter full name/i)).toBeInTheDocument();
  });
  it('shows error when required fields are missing', async () => {
    render(<ToastProvider><AddLead /></ToastProvider>);
    fireEvent.click(screen.getByText(/add lead/i));
    expect(await screen.findByText(/full name is required/i)).toBeInTheDocument();
  });
});