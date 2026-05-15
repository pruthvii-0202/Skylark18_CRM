import { useState } from 'react';
import { Button, Input, Alert } from '../components/ui';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import api from '../lib/api';

const BulkImportLeads = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async data => {
    setLoading(true);
    try {
      const response = await api.post('/leads/bulk_import', data);
      toast.success(`Leads imported successfully: ${response.data.imported_lead_count} leads.`);
    } catch (error) {
      toast.error(error.response.data.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input type="file" {...register('file', { required: true })} placeholder="Choose your CSV or Excel file" />
      {loading ? <Button disabled>Loading...</Button> : <Button type="submit">Upload</Button>}
      {errors.file && <Alert message="Invalid file format." />}
    </form>
  );
};

export default BulkImportLeads;