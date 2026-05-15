import { useState } from 'react';
import { Button, Select, Toast } from '../../components/ui';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { postLeadTag } from '../../lib/api';

const tagLeadSchema = z.object({
  lead_id: z.string().uuid().nonempty('Lead ID cannot be empty.'),
  tag: z.enum(['Hot', 'Warm', 'Cold']).nonempty('Invalid tag. Please select Hot, Warm, or Cold.')
});

type FormData = z.infer<typeof tagLeadSchema>;

const TagLead = () => {
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(tagLeadSchema)
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await postLeadTag(data);
      setToastMessage('Lead tagged successfully.');
    } catch (e) {
      if (e.response && e.response.status === 400) {
        setToastMessage('Invalid tag. Please select Hot, Warm, or Cold.');
      } else {
        setToastMessage('Network error. Please try again later.');
        setTimeout(() => { onSubmit(data); }, 1000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>
        Lead ID
        <input type="text" {...register('lead_id')} placeholder="Enter Lead ID" />
        {errors.lead_id && <span>{errors.lead_id.message}</span>}
      </label>
      <Select {...register('tag')} label="Select Tag" options={[{ label: 'Hot', value: 'Hot' }, { label: 'Warm', value: 'Warm' }, { label: 'Cold', value: 'Cold' }]} />
      <Button type="submit" disabled={loading}>{loading ? 'Loading...' : 'Tag Lead'}</Button>
      {toastMessage && <Toast message={toastMessage} />}
    </form>
  );
};

export default TagLead;