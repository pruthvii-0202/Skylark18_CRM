import { Request, Response } from 'express';
import { z } from 'zod';
import { addLeadService } from '../services/leadsService';

const leadSchema = z.object({
  full_name: z.string().max(255, { message: 'Full Name must be at most 255 characters' }),
  email: z.string().email({ message: 'Email format is invalid.' }),
  phone_number: z.string().max(20, { message: 'Phone Number must be at most 20 characters' }),
  lead_source: z.string().max(100, { message: 'Lead Source must be at most 100 characters' })
});

export const addLead = async (req: Request, res: Response) => {
  try {
    const validatedData = leadSchema.parse(req.body);
    const result = await addLeadService(req.user.tenant_id, req.user.agent_id, validatedData);
    return res.status(201).json({ status: 'success', message: 'Lead added successfully!', lead_id: result.id });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ status: 'error', message: error.errors.map(e => e.message).join(', ') });
    }
    return res.status(500).json({ status: 'error', message: 'Unable to add lead, please try again later.' });
  }
};