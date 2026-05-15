import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, Input, Button, Toast } from '@/components/ui';
import { api } from '@/lib/api';

const schema = z.object({
    full_name: z.string().nonempty("Full name is required."),
    email: z.string().email("Valid email is required."),
    phone_number: z.string().nonempty("Phone number is required.")
});

const AddLead: React.FC = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(schema)
    });

    const onSubmit = async (data: any) => {
        try {
            await api.post('/leads', data);
            Toast.success('Lead added successfully.');
        } catch (error) {
            if (error.response) {
                Toast.error("Lead could not be added. Please check the form.");
            } else {
                Toast.error("Request timeout, please try again");
                setTimeout(() => {
                    onSubmit(data);
                }, 1000);
            }
        }
    };

    return (
        <Form onSubmit={handleSubmit(onSubmit)}>
            <Input label="Full Name" {...register('full_name')} placeholder="Enter full name" error={errors.full_name?.message} />
            <Input label="Email" {...register('email')} type="email" placeholder="Enter email" error={errors.email?.message} />
            <Input label="Phone Number" {...register('phone_number')} type="tel" placeholder="Enter phone number" error={errors.phone_number?.message} />
            <Button type="submit" disabled={isSubmitting}>Add Lead</Button>
        </Form>
    );
};

export default AddLead;