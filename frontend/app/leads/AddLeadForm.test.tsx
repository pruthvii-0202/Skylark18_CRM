import { render, screen, fireEvent } from '@testing-library/react';
import AddLeadForm from './AddLeadForm';
import { createLead } from '../lib/api';

jest.mock('../lib/api');

describe('AddLeadForm', () => {
  test('renders form and submits', async () => {
    render(<AddLeadForm />);
    fireEvent.change(screen.getByPlaceholderText(/Enter customer name/i), { target: { value: 'John Doe' }});
    fireEvent.change(screen.getByPlaceholderText(/Enter email/i), { target: { value: 'john@example.com' }});
    fireEvent.change(screen.getByPlaceholderText(/Enter phone number/i), { target: { value: '1234567890' }});
    fireEvent.click(screen.getByText(/Add Lead/i));

    expect(createLead).toHaveBeenCalledWith({
      customer_name: 'John Doe',
      email: 'john@example.com',
      phone_number: '1234567890'
    });
  });
});