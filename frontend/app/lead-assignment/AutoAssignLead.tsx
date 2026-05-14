import React, { useState } from 'react';
import { Button, Input } from '@/components/ui';
import { useToast } from '@/components/ui/use-toast';

const AutoAssignLead = () => {
  const { toast } = useToast();
  const [leadId, setLeadId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const assignLead = async () => {
    setIsLoading(true);
    const response = await fetch(`/api/v1/leads/${leadId}/assign-auto`, { method: 'POST' });
    if (response.ok) {
      toast({ title: 'Success', description: 'Lead assigned successfully', variant: 'success' });
      setLeadId('');
    } else {
      const error = await response.json();
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
    setIsLoading(false);
  };

  return (
    <div>
      <Input type="text" value={leadId} onChange={(e) => setLeadId(e.target.value)} />
      <Button onClick={assignLead} disabled={isLoading}>Run Auto-Assign</Button>
    </div>
  );
};

export default AutoAssignLead;