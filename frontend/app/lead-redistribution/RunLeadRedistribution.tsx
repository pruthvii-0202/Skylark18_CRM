import { useToast } from '@/components/ui';
import { Button } from '@/components/ui';
import { api } from '@/lib/api';

const RunLeadRedistribution = () => {
  const toast = useToast();

  const handleRun = async () => {
    try {
      const response = await api.post('/lead-redistribution/run');
      toast.success(`Cold lead redistribution completed: ${response.data.leads_unassigned} leads unassigned.`);
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message);
      }
    }
  };
  
  return <Button onClick={handleRun}>Run Redistribution Now</Button>;
};

export default RunLeadRedistribution;