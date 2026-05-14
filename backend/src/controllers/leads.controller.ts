import { Request, Response } from 'express';
import { z } from 'zod';
import { createLeadSchema } from '../models/leads.model';
import * as LeadService from '../services/leads.service';
import { logger } from '../utils/logger';

export const createLead = async (req: Request, res: Response) => {
  const tenantId = req.user.tenant_id;
  const agentId = req.user.role === 'sales_agent' ? req.user.agent_id : null;

  const parsedResult = createLeadSchema.safeParse(req.body);
  if (!parsedResult.success) {
    const errors = parsedResult.error.errors.map((error) => ({
      field: error.path[0],
      message: error.message
    }));
    return res.status(400).json({ error: 'validation_error', details: errors });
  }

  const leadData = {...parsedResult.data, tenant_id: tenantId, agent_id: agentId};

  try {
    const lead = await LeadService.createLead(leadData);
    return res.status(201).json(lead);
  } catch (error: any) {
    if (error.code === '23505') {
      return res.status(409).json({ error: 'duplicate_lead', message: 'lead_with_phone_or_email_already_exists' });
    }
    logger.error({error, tenantId}, 'Failed to create lead');
    return res.status(500).json({ error: 'server_error', message: 'unexpected_error_occurred' });
  }
};