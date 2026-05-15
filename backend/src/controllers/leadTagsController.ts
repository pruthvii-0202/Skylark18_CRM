import { Request, Response } from 'express';
import { z } from 'zod';
import { tagLeadInDatabase } from '../services/leadTagsService';

type LeadTagRequest = {
  lead_id: string;
  tag: 'Hot' | 'Warm' | 'Cold';
};

const leadTagSchema = z.object({
  lead_id: z.string().uuid().nonempty('Lead ID cannot be empty.'),
  tag: z.enum(['Hot', 'Warm', 'Cold']).nonempty('Tag cannot be empty.')
});

export const tagLead = async (req: Request, res: Response) => {
  try {
    const validatedInput = leadTagSchema.parse(req.body);
    const { lead_id, tag } = validatedInput;
    const agent_id = req.user.id;
    const result = await tagLeadInDatabase(agent_id, lead_id, tag);
    return res.status(201).json(result);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.issues[0].message });
    }
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};