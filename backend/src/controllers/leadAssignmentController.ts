import { Request, Response } from 'express';
import { z } from 'zod';
import { assignLeadToAgent } from '../services/leadAssignmentService';

const AssignLeadRequestSchema = z.object({
  lead_id: z.number().int().positive().nonnegative()
});

export const assignLead = async (req: Request, res: Response) => {
  try {
    const payload = AssignLeadRequestSchema.parse(req.body);
    const result = await assignLeadToAgent(payload.lead_id, req.user.id);
    return res.status(200).json({ message: 'Lead assigned successfully', lead_id: result.lead_id });
  } catch (error) {
    const statusCode = error.statusCode || 400;
    return res.status(statusCode).json({ message: 'Lead assignment failed' });
  }
};