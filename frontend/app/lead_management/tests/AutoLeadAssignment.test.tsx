import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AutoLeadAssignment from '../AutoLeadAssignment';
import { fetchWrapper } from '../../../lib/api';

jest.mock('../../../lib/api');

describe('AutoLeadAssignment', () => {
    test('should handle lead assignment success', async () => {
        (fetchWrapper as jest.Mock).mockResolvedValueOnce({});
        render(<AutoLeadAssignment />);
        fireEvent.click(screen.getByText('Assign Leads'));
        await waitFor(() => expect(screen.getByText('Leads assigned successfully.')).toBeInTheDocument());
    });

    test('should handle lead assignment failure', async () => {
        (fetchWrapper as jest.Mock).mockRejectedValueOnce(new Error('Failed to assign leads.'));
        render(<AutoLeadAssignment />);
        fireEvent.click(screen.getByText('Assign Leads'));
        await waitFor(() => expect(screen.getByText('Failed to assign leads. Please try again.')).toBeInTheDocument());
    });
});