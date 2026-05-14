import { render, screen, fireEvent } from '@testing-library/react';
import AddLeadForm from './AddLeadForm';

describe('AddLeadForm', () => {
    it('renders the form', () => {
        render(<AddLeadForm />);
        expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    });

    it('submits with valid data', async () => {
        render(<AddLeadForm />);
        fireEvent.input(screen.getByLabelText(/full name/i), { target: { value: 'John Doe' } });
        fireEvent.input(screen.getByLabelText(/phone/i), { target: { value: '+14155552671' } });
        fireEvent.click(screen.getByText(/submit/i));
        // Expect to see success message or equivalent
    });

    it('shows error for missing fields', async () => {
        render(<AddLeadForm />);
        fireEvent.click(screen.getByText(/submit/i));
        expect(await screen.findByText(/validation failed/i)).toBeInTheDocument();
    });
});
