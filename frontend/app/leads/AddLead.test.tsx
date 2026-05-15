import { render, screen, fireEvent } from '@testing-library/react';
import AddLead from './AddLead';
import { MockedProvider } from '@apollo/client/testing';
import { ToastContainer } from 'react-toastify';
import '@testing-library/jest-dom/extend-expect';

jest.mock('react-toastify', () => ({
    ToastContainer: () => <div />,
    toast: jest.fn()
}));

describe('AddLead component', () => {
    test('renders correctly', () => {
        render(
            <MockedProvider>
                <AddLead />
            </MockedProvider>
        );
        expect(screen.getByPlaceholderText(/Enter full name/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Enter email/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Enter phone number/i)).toBeInTheDocument();
    });

    test('submits the form', async () => {
        render(
            <MockedProvider>
                <AddLead />
            </MockedProvider>
        );

        fireEvent.change(screen.getByPlaceholderText(/Enter full name/i), { target: { value: 'John Doe' } });
        fireEvent.change(screen.getByPlaceholderText(/Enter email/i), { target: { value: 'john.doe@example.com' } });
        fireEvent.change(screen.getByPlaceholderText(/Enter phone number/i), { target: { value: '1234567890' } });

        fireEvent.click(screen.getByRole('button', { name: /Add Lead/i }));
        expect(await screen.findByText(/Lead added successfully/i)).toBeInTheDocument();
    });
});