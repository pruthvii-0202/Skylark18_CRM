import { useState } from 'react';
import { Button, Input, Toast } from '@/components/ui';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const leadSchema = z.object({
    lead_id: z.number().min(1, { message: 'Invalid lead ID.' })
});

const AutoLeadAssignment = () => {
    const { register, handleSubmit, setError } = useForm({ resolver: zodResolver(leadSchema) });
    const [loading, setLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');

    const onSubmit = async (data: { lead_id: number }) => {
        setLoading(true);
        setStatusMessage('');
        try {
            const response = await fetch('/api/v1/leads/auto_assign', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
                credentials: 'include'
            });

            if (!response.ok) throw new Error('Failed to assign lead.');
            const result = await response.json();
            setStatusMessage(`Lead assigned to agent ID: ${result.assigned_to}`);
            Toast.success('Lead assigned successfully.');
        } catch (error) {
            setStatusMessage('Network error, please try again.');
            setError('lead_id', { message: 'Failed to assign lead.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Input {...register('lead_id')} placeholder="Enter lead ID" />
                <Button type="submit" disabled={loading}>{loading ? 'Loading...' : 'Assign Lead'}</Button>
            </form>
            {statusMessage && <Toast message={statusMessage} />}
        </div>
    );
};

export default AutoLeadAssignment;