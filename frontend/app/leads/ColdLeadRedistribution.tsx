import React, { useState } from 'react';
import { Button, Toast } from '@/components/ui';
import { useFetcher } from '@/lib/api';

const ColdLeadRedistribution: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [error, setError] = useState('');
  const fetcher = useFetcher();

  const handleReassign = async () => {
    setLoading(true);
    setError('');
    try {
      await fetcher.post('/api/v1/leads/reassign_cold', { tenant_id: process.env.TENANT_ID });
      setToastMessage('Cold leads have been successfully reassigned.');
    } catch (err) {
      if (err.response && err.response.status === 403) {
        setError('Access denied.');
      } else {
        setError('Failed to reassign cold leads, please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Button onClick={handleReassign} disabled={loading}>
        {loading ? 'Processing...' : 'Reassign Cold Leads'}
      </Button>
      {toastMessage && <Toast>{toastMessage}</Toast>}
      {error && <Toast>{error}</Toast>}
    </div>
  );
};

export default ColdLeadRedistribution;