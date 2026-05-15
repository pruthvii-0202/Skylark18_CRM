import React, { useState } from 'react';
import { Button, Alert, Toast } from 'shadcn/ui';
import { useForm } from 'react-hook-form';
import { api } from '../../lib/api';

const BulkImportLeads = () => {
  const { register, handleSubmit, setError } = useForm();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const response = await api.post('/leads/bulk_import', data);
      setMessage(response.data.message);
    } catch (error) {
      setError('file', { message: 'There was an error uploading the leads.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>
        Select File:
        <input type="file" {...register('file', { required: true })} />
      </label>
      <Button type="submit" disabled={loading}>Upload</Button>
      {message && <Toast>{message}</Toast>}
      {errors.file && <Alert>{errors.file.message}</Alert>}
    </form>
  );
};

export default BulkImportLeads;