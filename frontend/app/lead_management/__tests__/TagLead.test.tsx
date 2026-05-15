import { render, screen, fireEvent } from '@testing-library/react';
import TagLead from '../TagLead';
import { MockedProvider } from '@apollo/client/testing';

describe('TagLead component', () => {
  it('renders correctly', () => {
    render(<TagLead />);
    expect(screen.getByLabelText('Lead ID')).toBeInTheDocument();
    expect(screen.getByLabelText('Select Tag')).toBeInTheDocument();
  });

  it('shows success message on successful tag', async () => {
    // Mock API response
    render(<MockedProvider><TagLead /></MockedProvider>);
    fireEvent.input(screen.getByLabelText('Lead ID'), { target: { value: 'some_valid_uuid' } });
    fireEvent.change(screen.getByLabelText('Select Tag'), { target: { value: 'Hot' } });
    fireEvent.click(screen.getByText(/tag lead/i));
    expect(await screen.findByText('Lead tagged successfully.')).toBeInTheDocument();
  });
});