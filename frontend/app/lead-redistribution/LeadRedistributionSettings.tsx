import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input, Card, CardHeader, CardContent, CardFooter, Label, Alert, Skeleton } from '@/components/ui';
import { useToast } from '@/components/ui';
import { api } from '@/lib/api';

const settingsSchema = z.object({
  inactivity_days: z.number().min(1).max(90).int().nonnegative(),
  process_limit: z.number().min(1).max(1000).int().nonnegative(),
});

type FormData = z.infer<typeof settingsSchema>;

const LeadRedistributionSettings = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({ resolver: zodResolver(settingsSchema) });
  const [loading, setLoading] = useState(true);
  const [currentSettings, setCurrentSettings] = useState<FormData | null>(null);
  const toast = useToast();

  useEffect(() => {
    const fetchSettings = async () => {
      setLoading(true);
      try {
        const response = await api.get('/lead-redistribution/settings');
        setCurrentSettings(response.data);
        reset(response.data);
      } catch (error) {
        // Handle error
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, [reset]);

  const onSubmit = async (data: FormData) => {
    try {
      const response = await api.patch('/lead-redistribution/settings', data);
      setCurrentSettings(response.data);
      toast.success('Settings saved successfully.');
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message);
      }
    }
  };

  return (
    <Card>
      <CardHeader>
        <h2 className="text-lg font-medium">Lead Redistribution Settings</h2>
      </CardHeader>
      <CardContent>
        {loading ? <Skeleton className="h-10" /> : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <Label>Inactivity days (1–90)</Label>
              <Input type="number" placeholder="e.g., 14" {...register('inactivity_days', { required: true })} />
              {errors.inactivity_days && <Alert>{errors.inactivity_days.message}</Alert>}
            </div>
            <div>
              <Label>Process limit per run (1–1000)</Label>
              <Input type="number" placeholder="e.g., 200" {...register('process_limit', { required: true })} />
              {errors.process_limit && <Alert>{errors.process_limit.message}</Alert>}
            </div>
            <CardFooter>
              <Button type="submit" disabled={isSubmitting}>Save Settings</Button>
            </CardFooter>
          </form>
        )}
      </CardContent>
    </Card>
  );
};

export default LeadRedistributionSettings;