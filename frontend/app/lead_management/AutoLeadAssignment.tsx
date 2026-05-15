import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Alert, Modal } from '@/components/ui';
import { postLeadAssignment } from '@/lib/api';

const schema = z.object({
  lead_id: z.number().positive().int({ message: 'Lead ID is required.' })
});

const AutoLeadAssignment = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema)
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const onSubmit = async (data) => {
    setMessage('');
    setError('');
    try {
      await postLeadAssignment(data);
      setMessage('Lead assigned successfully!');
    } catch (err) {
      setError('Invalid lead ID.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Lead ID</label>
        <input type="number" placeholder="Enter lead ID" {...register('lead_id')} />
        {errors.lead_id && <span>{errors.lead_id.message}</span>}
      </div>
      <Button type="submit" disabled={isSubmitting}>Assign Lead</Button>
      {message && <Alert type="success">{message}</Alert>}
      {error && <Alert type="error">{error}</Alert>}
    </form>
  );
};

export default AutoLeadAssignment;