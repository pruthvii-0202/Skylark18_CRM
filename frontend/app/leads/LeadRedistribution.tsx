import React, { useState } from 'react';
import { Button, Input, Alert, Loader } from '@/components/ui';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { api } from '@/lib/api';

const formSchema = z.object({
  inactive_after_days: z.number().min(1).max(30).int(),
});

type FormData = z.infer<typeof formSchema>;

const LeadRedistribution: React.FC = () => {
  const { handleSubmit, register, formState: { errors }, setError } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const response = await api.post('/api/v1/leads/redistribute', data);
      toast.success(response.data.message);
    } catch (error) {
      setError('inactive_after_days', { message: 'Failed to redistribute leads. Please try again.' });
      toast.error('Network error, please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Inactive After (Days)"
        type="number"
        placeholder="Enter number of days"
        {...register('inactive_after_days')}
      />
      {errors.inactive_after_days && <Alert>{errors.inactive_after_days.message}</Alert>}
      <Button type="submit" disabled={loading || !!errors.inactive_after_days}>
        {loading ? <Loader /> : 'Redistribute Leads'}
      </Button>
    </form>
  );
};

export default LeadRedistribution;