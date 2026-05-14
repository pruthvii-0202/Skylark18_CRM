import { useState } from 'react';
import { Button, Card, CardContent, CardHeader, CardTitle, Progress, Alert } from 'shadcn';
import { useToast } from '../components/ui';
import { toast } from 'react-toastify';

const BulkImportLeads = () => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const target = event.target;
    if (target.files && target.files.length > 0) {
      setFile(target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return toast.error('Please select a file (.csv or .xlsx).');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await fetch('/api/v1/leads/imports', { method: 'POST', body: formData });
      const data = await response.json();
      if (response.ok) {
        toast.success(`Import started. Batch ID: ${data.batch_id}`);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error('Network timeout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bulk Import Leads</CardTitle>
        <CardContent>
          <input type='file' accept='.csv, .xlsx' onChange={handleFileChange} />
          <Button onClick={handleUpload} disabled={loading}>Upload</Button>
          {loading && <Progress value={100} />}
        </CardContent>
      </CardHeader>
    </Card>
  );
};

export default BulkImportLeads;