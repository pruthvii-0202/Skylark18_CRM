import { Request, Response } from 'express';
import { z } from 'zod';
import { createLead } from '../services/leadService';
import logger from '../utils/logger';

const leadSchema = z.object({
  customer_name: z.string().min(1).max(255),
  email: z.string().email(),
  phone_number: z.string().min(1).max(20)
});

export const addLead = async (req: Request, res: Response) => {
  try {
    const { tenant_id, agent_id } = req.user;
    const validatedData = leadSchema.parse(req.body);
    const lead = await createLead({ ...validatedData, tenant_id, agent_id });
    return res.status(201).json({ id: lead.id, message: 'Lead successfully added!' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      logger.error(`Validation Error: ${error.errors}`, { timestamp: new Date(), user_id: req.user.id });
      return res.status(400).json({ error: 'Validation Error', details: error.errors.map(e => e.message) });
    }
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Conflict', message: 'Email already exists' });
    }
    logger.error(`Error adding lead: ${error}`, { timestamp: new Date(), user_id: req.user.id });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};