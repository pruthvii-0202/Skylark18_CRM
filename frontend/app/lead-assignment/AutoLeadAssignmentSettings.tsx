import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Form, FormField, FormItem, FormLabel, FormMessage, Input, Select, SelectTrigger, SelectContent, SelectItem, SelectValue, Switch, Tooltip } from '@/components/ui';
import { useToast } from '@/components/ui/use-toast';

const schema = z.object({
  mode: z.enum(['round_robin', 'performance_based']),
  fallback_mode: z.enum(['round_robin', 'performance_based']),
  min_performance_score: z.number().min(0).max(100),
  cooldown_minutes: z.number().min(0).max(1440),
  is_enabled: z.boolean()
});

const AutoLeadAssignmentSettings = () => {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm({ resolver: zodResolver(schema) });
  const { toast } = useToast();
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    const fetchSettings = async () => {
      const response = await fetch('/api/v1/lead-assignment/settings');
      if (response.ok) {
        const data = await response.json();
        setSettings(data.data);
        Object.keys(data.data).forEach(key => setValue(key, data.data[key]));
      } else {
        toast({ title: 'Error', description: 'Settings not found.', variant: 'destructive' });
      }
    };
    fetchSettings();
  }, []);

  const onSubmit = async (data) => {
    const response = await fetch('/api/v1/lead-assignment/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (response.ok) {
      toast({ title: 'Success', description: 'Auto-assignment settings updated', variant: 'success' });
    } else {
      const error = await response.json();
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormItem>
        <FormLabel>Distribution Mode</FormLabel>
        <Select {...register('mode')}>
          <SelectTrigger placeholder="Select mode">
            <SelectValue placeholder="Select mode" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="round_robin">Round Robin</SelectItem>
            <SelectItem value="performance_based">Performance Based</SelectItem>
          </SelectContent>
        </Select>
        <FormMessage>{errors.mode?.message}</FormMessage>
      </FormItem>
      <FormItem>
        <FormLabel>Fallback Mode</FormLabel>
        <Select {...register('fallback_mode')}>
          <SelectTrigger placeholder="Select fallback mode">
            <SelectValue placeholder="Select fallback mode" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="round_robin">Round Robin</SelectItem>
            <SelectItem value="performance_based">Performance Based</SelectItem>
          </SelectContent>
        </Select>
        <FormMessage>{errors.fallback_mode?.message}</FormMessage>
      </FormItem>
      <FormItem>
        <FormLabel>Minimum Performance Score</FormLabel>
        <Input type="number" placeholder="e.g., 60" {...register('min_performance_score')} />
        <FormMessage>{errors.min_performance_score?.message}</FormMessage>
      </FormItem>
      <FormItem>
        <FormLabel>Cooldown (minutes)</FormLabel>
        <Input type="number" placeholder="e.g., 15" {...register('cooldown_minutes')} />
        <FormMessage>{errors.cooldown_minutes?.message}</FormMessage>
      </FormItem>
      <FormItem>
        <FormLabel>Enable Auto Assignment</FormLabel>
        <Switch {...register('is_enabled')} />
      </FormItem>
      <Button type="submit">Save Settings</Button>
    </Form>
  );
};

export default AutoLeadAssignmentSettings;