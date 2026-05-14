import { Request, Response } from 'express';
import { z } from 'zod';
import * as leadService from '../services/leadsService';
import { getTenantIdFromJWT, getAgentIdFromJWT } from '../utils/jwtUtils';

const updateInterestTagSchema = z.object({
  interest_tag: z.enum(['hot', 'warm', 'cold']),
});

export const getInterestTag = async (req: Request, res: Response) => {
  const tenant_id = getTenantIdFromJWT(req);
  const agent_id = getAgentIdFromJWT(req);
  const lead_id = req.params.lead_id;
  const lead = await leadService.getLeadInterestTag(tenant_id, agent_id, lead_id);

  if (!lead) {
    return res.status(404).json({ error: 'not_found', message: 'Lead not found.' });
  }
  return res.status(200).json(lead);
};

export const updateInterestTag = async (req: Request, res: Response) => {
  const tenant_id = getTenantIdFromJWT(req);
  const agent_id = getAgentIdFromJWT(req);
  const lead_id = req.params.lead_id;

  try {
    const { interest_tag } = updateInterestTagSchema.parse(req.body);
    const result = await leadService.updateLeadInterestTag(tenant_id, agent_id, lead_id, interest_tag);
    return res.status(200).json(result);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(422).json({ error: 'validation_error', message: error.errors[0].message });
    }
    return res.status(500).json({ error: 'server_error', message: 'Unexpected server error. Please try again.' });
  }
};