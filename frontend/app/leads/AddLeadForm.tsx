import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Form, FormField, FormLabel, FormItem, Input, Textarea, Select, SelectTrigger, SelectContent, SelectItem, Checkbox, Alert } from '@/components/ui';
import { useToast } from '@/components/ui/toast';
import { useState } from 'react';
import { fetchWithAuth } from '@/lib/api';

const leadSchema = z.object({
    full_name: z.string().min(1).max(100),
    phone_e164: z.string().optional().regex(/^\\+[1-9][0-9]{7,14}$/),
    email: z.string().optional().email(),
    whatsapp_opt_in: z.boolean().optional(),
    preferred_contact_method: z.enum(['phone', 'email', 'whatsapp']),
    notes: z.string().max(1000).optional()
});

const AddLeadForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(leadSchema) });
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            await fetchWithAuth('/api/v1/leads', {
                method: 'POST',
                body: JSON.stringify(data),
                credentials: 'include'
            });
            toast({ title: 'Lead created successfully', variant: 'success' });
        } catch (error) {
            if(error.status === 400) {
                toast({ title: 'Validation failed. Please check the form.', variant: 'error' });
            } else if (error.status === 409) {
                toast({ title: 'A lead with this phone or email already exists.', variant: 'error' });
            } else {
                toast({ title: 'Unexpected server error. Please try again.', variant: 'error' });
            }
        } finally {
            setLoading(false);
        }
    };

    return (<Form onSubmit={handleSubmit(onSubmit)}>
        <FormField>
            <FormLabel htmlFor="full_name">Full Name</FormLabel>
            <Input type="text" {...register('full_name')} placeholder="Enter full name" />
            {errors.full_name && <Alert>{errors.full_name.message}</Alert>}
        </FormField>
        <FormField>
            <FormLabel htmlFor="phone_e164">Phone</FormLabel>
            <Input type="tel" {...register('phone_e164')} placeholder="+14155552671" />
            {errors.phone_e164 && <Alert>{errors.phone_e164.message}</Alert>}
        </FormField>
        <FormField>
            <FormLabel htmlFor="email">Email</FormLabel>
            <Input type="email" {...register('email')} placeholder="name@example.com" />
            {errors.email && <Alert>{errors.email.message}</Alert>}
        </FormField>
        <FormField>
            <FormLabel>Preferred Contact Method</FormLabel>
            <Select {...register('preferred_contact_method')}> 
                <SelectTrigger>
                    <SelectItem value="phone">Phone</SelectItem>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                </SelectTrigger>
            </Select>
            {errors.preferred_contact_method && <Alert>{errors.preferred_contact_method.message}</Alert>}
        </FormField>
        <FormField>
            <Checkbox {...register('whatsapp_opt_in')} /> WhatsApp opt-in
        </FormField>
        <FormField>
            <FormLabel>Notes</FormLabel>
            <Textarea {...register('notes')} placeholder="Notes (max 1000 chars)" />
            {errors.notes && <Alert>{errors.notes.message}</Alert>}
        </FormField>
        <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Submit'}</Button>
    </Form>);
};

export default AddLeadForm;
