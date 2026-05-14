'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createLeadSchema } from '../utils/schemas';
import { useToast } from './ui/use-toast';
import { api } from '../lib/api';
import { Button, Alert, Spinner } from './ui';

const AddLeadForm = () => {
  const { toast } = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(createLeadSchema) });

  const onSubmit = async (data) => {
    try {
      await api.post('/leads', data, { credentials: 'include' });
      toast({ title: 'Lead created successfully' });
      // Reset form logic
    } catch (error) {
      if (error.response?.status === 400) {
        toast({ title: 'Validation failed. Please check the form.' });
      } else if (error.response?.status === 401) {
        toast({ title: 'You have been logged out. Please sign in again.' });
      } else if (error.response?.status === 403) {
        toast({ title: 'You do not have permission to add leads.' });
      } else if (error.response?.status === 409) {
        toast({ title: 'A lead with this phone or email already exists.' });
      } else if (error.response?.status === 429) {
        toast({ title: 'Too many requests. Please wait a moment and try again.' });
      } else {
        toast({ title: 'Unexpected server error. Please try again.' });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('full_name')} placeholder="Enter full name" />
      {errors.full_name && <Alert>{errors.full_name.message}</Alert>}
      <input {...register('phone_e164')} placeholder="Phone in E.164 format" />
      {errors.phone_e164 && <Alert>{errors.phone_e164.message}</Alert>}
      <input {...register('email')} placeholder="Name@example.com" />
      {errors.email && <Alert>{errors.email.message}</Alert>}
      <select {...register('preferred_contact_method')}>
        <option value="phone">Phone</option>
        <option value="email">Email</option>
        <option value="whatsapp">WhatsApp</option>
      </select>
      <input type="checkbox" {...register('whatsapp_opt_in')} /> WhatsApp opt-in
      <textarea {...register('notes')} placeholder="Notes (max 1000 chars)"></textarea>
      {errors.notes && <Alert>{errors.notes.message}</Alert>}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? <Spinner /> : 'Save'}
      </Button>
    </form>
  );
};

export default AddLeadForm;