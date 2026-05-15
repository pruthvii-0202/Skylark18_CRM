import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input, Label, AlertDialog, Toast } from '@/components/ui';
import { useToast } from '@/lib/useToast';

const leadSchema = z.object({
  full_name: z.string().nonempty({ message: 'Full Name is required.' }).max(255),
  email: z.string().nonempty({ message: 'Email is required.' }).email({ message: 'Email format is invalid.' }),
  phone_number: z.string().nonempty({ message: 'Phone Number is required.' }).max(20),
  lead_source: z.string().nonempty({ message: 'Lead Source is required.' }).max(100)
});

const AddLead = () => {
  const { toast } = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(leadSchema)
  });

  const onSubmit = async (data) => {
    try {
      const response = await fetch('/api/v1/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const result = await response.json();
      toast({ title: 'Success!', description: 'Lead added successfully!', status: 'success' });
    } catch (error) {
      toast({ title: 'Error', description: 'Unable to add lead, please check the form for errors.', status: 'error' });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Label htmlFor="full_name">Full Name</Label>
      <Input {...register('full_name')} placeholder="Enter Full Name" />
      {errors.full_name && <AlertDialog>{errors.full_name.message}</AlertDialog>}
      
      <Label htmlFor="email">Email</Label>
      <Input {...register('email')} type="email" placeholder="Enter Email" />
      {errors.email && <AlertDialog>{errors.email.message}</AlertDialog>}
      
      <Label htmlFor="phone_number">Phone Number</Label>
      <Input {...register('phone_number')} placeholder="Enter Phone Number" />
      {errors.phone_number && <AlertDialog>{errors.phone_number.message}</AlertDialog>}
      
      <Label htmlFor="lead_source">Lead Source</Label>
      <Input {...register('lead_source')} placeholder="Enter Lead Source" />
      {errors.lead_source && <AlertDialog>{errors.lead_source.message}</AlertDialog>}
      
      <Button type="submit" disabled={isSubmitting || !!Object.keys(errors).length}>{isSubmitting ? 'Loading...' : 'Add Lead'}</Button>
    </form>
  );
};

export default AddLead;