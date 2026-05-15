import { render, screen, fireEvent } from '@testing-library/react';
import AutoLeadAssignment from '../AutoLeadAssignment';
import { MockedProvider } from '@apollo/client/testing';

describe('AutoLeadAssignment', () => {
  it('should render and submit successfully', async () => {
    render(<MockedProvider><AutoLeadAssignment /></MockedProvider>);
    fireEvent.change(screen.getByPlaceholderText('Enter lead ID'), { target: { value: '123' } });
    fireEvent.click(screen.getByText('Assign Lead'));

    expect(await screen.findByText('Lead assigned successfully!')).toBeInTheDocument();
  });

  it('should show error for invalid lead ID', async () => {
    render(<MockedProvider><AutoLeadAssignment /></MockedProvider>);
    fireEvent.change(screen.getByPlaceholderText('Enter lead ID'), { target: { value: '-1' } });
    fireEvent.click(screen.getByText('Assign Lead'));

    expect(await screen.findByText('Invalid lead ID.')).toBeInTheDocument();
  });
});