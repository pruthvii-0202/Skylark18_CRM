import { useState } from 'react';
import { Button, Toast, Notification } from '../components/ui';
import { fetchWrapper } from '../lib/api';

const AutoLeadAssignment = () => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleAssignLeads = async () => {
        setLoading(true);
        try {
            const response = await fetchWrapper('/api/v1/lead_assignments', { method: 'POST' });
            setSuccess(true);
            setError('');
        } catch (err) {
            setError('Failed to assign leads. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Button onClick={handleAssignLeads} disabled={loading}>
                {loading ? 'Assigning...' : 'Assign Leads'}
            </Button>
            {success && <Toast message="Leads assigned successfully." />}
            {error && <Notification type="error" message={error} />}
        </div>
    );
};

export default AutoLeadAssignment;