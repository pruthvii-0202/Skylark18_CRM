import React, { useState } from 'react';
import { Button, Input, Toast } from '@/components/ui';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { api } from '@/lib/api';

const schema = z.object({
  file: z.instanceof(File).nonempty({ message: 'File is required and must be in Excel/CSV format.' })
});

const BulkImportLeads = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      await api.post('/leads/import', data);
      setToastMessage('Leads imported successfully.');
      reset();
    } catch (error) {
      setToastMessage('Failed to import leads. Check the file format or required fields.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input type="file" {...register('file')} placeholder="Select an Excel or CSV file" />
      {errors.file && <span>{errors.file.message}</span>}
      <Button type="submit" disabled={isLoading}>Upload Leads</Button>
      {toastMessage && <Toast>{toastMessage}</Toast>}
    </form>
  );
};

export default BulkImportLeads;