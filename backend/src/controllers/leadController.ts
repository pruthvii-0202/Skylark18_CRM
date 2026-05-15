import { Request, Response } from 'express';
import { z } from 'zod';
import { redistributeInactiveLeads } from '../services/leadService';

const redistributeSchema = z.object({
  inactive_after_days: z.number().int().min(1).max(30),
});

export const redistributeLeads = async (req: Request, res: Response) => {
  try {
    const { tenant_id } = req.user;
    const { inactive_after_days } = redistributeSchema.parse(req.body);
    const result = await redistributeInactiveLeads(tenant_id, inactive_after_days);
    res.status(200).json({ message: result });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.message });
    }
    console.error('Failed redistributive lead attempt', { timestamp: new Date(), ip: req.ip });
    return res.status(500).json({ error: 'Internal server error' });
  }
};