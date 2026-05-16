import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Toast, Input, Button } from '../components/ui';
import { createLead } from '../lib/api';

const leadSchema = z.object({
  customer_name: z.string().min(1, 'Customer name is required.'),
  email: z.string().email('Valid email is required.'),
  phone_number: z.string().min(1, 'Phone number is required.')
});

type FormData = z.infer<typeof leadSchema>;

const AddLeadForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting, isValid } } = useForm<FormData>({
    resolver: zodResolver(leadSchema)
  });
  const [toastMessage, setToastMessage] = useState('');

  const onSubmit = async (data: FormData) => {
    try {
      await createLead(data);
      setToastMessage('Lead successfully added!');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input {...register('customer_name')} placeholder="Enter customer name" />
      {errors.customer_name && <p>{errors.customer_name.message}</p>}
      <Input {...register('email')} placeholder="Enter email" />
      {errors.email && <p>{errors.email.message}</p>}
      <Input {...register('phone_number')} placeholder="Enter phone number" />
      {errors.phone_number && <p>{errors.phone_number.message}</p>}
      <Button type="submit" disabled={!isValid || isSubmitting}>
        {isSubmitting ? 'Adding...' : 'Add Lead'}
      </Button>
      {toastMessage && <Toast message={toastMessage} />}
    </form>
  );
};

export default AddLeadForm;