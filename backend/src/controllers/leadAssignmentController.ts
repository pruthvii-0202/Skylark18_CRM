import { Request, Response } from 'express';
import { z } from 'zod';
import db from '../db/queries';

export const getSettings = async (req: Request, res: Response) => {
  const tenant_id = req.user.tenant_id;
  const settings = await db.getLeadAssignmentSettings(tenant_id);
  if (!settings) {
    return res.status(404).json({ success: false, error_code: 'not_found', message: 'settings not found' });
  }
  return res.json({ success: true, data: settings });
};

export const updateSettings = async (req: Request, res: Response) => {
  const schema = z.object({
    mode: z.enum(['round_robin', 'performance_based']),
    fallback_mode: z.enum(['round_robin', 'performance_based']),
    min_performance_score: z.number().min(0).max(100),
    cooldown_minutes: z.number().min(0).max(1440),
    is_enabled: z.boolean()
  });
  const validated = schema.safeParse(req.body);
  if (!validated.success) {
    return res.status(400).json({ success: false, error_code: 'validation_error', message: validated.error.message });
  }

  const tenant_id = req.user.tenant_id;
  const result = await db.updateLeadAssignmentSettings(tenant_id, validated.data);
  return res.json({ success: true, data: result });
};

export const autoAssignLead = async (req: Request, res: Response) => {
  const lead_id = req.params.lead_id;
  const tenant_id = req.user.tenant_id;

  const result = await db.autoAssignLead(lead_id, tenant_id);
  if (result.error) {
    return res.status(result.status).json({ success: false, error_code: result.error_code, message: result.message });
  }
  return res.status(201).json({ success: true, data: result.data });
};