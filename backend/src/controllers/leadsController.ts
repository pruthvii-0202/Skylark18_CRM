import { Request, Response } from 'express';
import { z } from 'zod';
import { db } from '../db';

const addLeadSchema = z.object({
    full_name: z.string().nonempty('Full name is required.'),
    email: z.string().email('Valid email is required.'),
    phone_number: z.string().nonempty('Phone number is required.')
});

export const addLead = async (req: Request, res: Response) => {
    try {
        const { tenant_id, agent_id } = req.user;
        const validatedData = addLeadSchema.parse(req.body);

        const { full_name, email, phone_number } = validatedData;

        const existingLead = await db.leads.findUnique({ where: { email, tenant_id } });
        if (existingLead) {
            return res.status(400).json({ error: 'Email already exists.' });
        }

        const newLead = await db.leads.create({
            data: { tenant_id, agent_id, full_name, email, phone_number }
        });

        return res.status(201).json({ message: 'Lead added successfully.', lead_id: newLead.id });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: 'Validation failure.' });
        }
        console.error(error);
        return res.status(500).json({ error: 'Internal server error.' });
    }
};