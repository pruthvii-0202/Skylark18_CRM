import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LeadRedistribution from './LeadRedistribution';
import { ToastContainer } from 'react-toastify';
import { MockedProvider } from '@apollo/client/testing';

jest.mock('@/lib/api', () => ({
  api: {
    post: jest.fn().mockResolvedValue({ data: { message: 'Leads redistributed successfully' } }),
  },
}));

describe('<LeadRedistribution />', () => {
  beforeEach(() => {
    render(
      <MockedProvider>
        <LeadRedistribution />
        <ToastContainer />
      </MockedProvider>
    );
  });

  it('renders input and button', () => {
    expect(screen.getByLabelText(/Inactive After/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Redistribute Leads/i })).toBeInTheDocument();
  });

  it('displays success message on successful submission', async () => {
    fireEvent.input(screen.getByLabelText(/Inactive After/i), { target: { value: 7 } });
    fireEvent.click(screen.getByRole('button', { name: /Redistribute Leads/i }));
    await waitFor(() => expect(screen.queryByText(/Leads redistributed successfully/i)).toBeInTheDocument());
  });

  it('displays error message on validation failure', async () => {
    fireEvent.input(screen.getByLabelText(/Inactive After/i), { target: { value: 31 } });
    fireEvent.click(screen.getByRole('button', { name: /Redistribute Leads/i }));
    await waitFor(() => expect(screen.getByText(/inactive_after_days must be between 1 and 30./i)).toBeInTheDocument());
  });
});