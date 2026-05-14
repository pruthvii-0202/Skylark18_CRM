import { Request, Response } from 'express';
import { z } from 'zod';
import { getTenantIdFromJWT } from '../utils/auth';
import { getSettingsService, patchSettingsService, runRedistributionService, getLogsService, getRunsService } from '../services/leadRedistributionService';

const settingsSchema = z.object({
  tenant_id: z.string().uuid(),
  inactivity_days: z.number().min(1).max(90),
  process_limit: z.number().min(1).max(1000),
});

const updateSettingsSchema = z.object({
  inactivity_days: z.number().optional(),
  process_limit: z.number().optional(),
});

export const getSettings = async (req: Request, res: Response) => {
  const tenantId = getTenantIdFromJWT(req);
  const settings = await getSettingsService(tenantId);
  return res.status(200).json(settings);
};

export const patchSettings = async (req: Request, res: Response) => {
  const tenantId = getTenantIdFromJWT(req);
  const parsedData = updateSettingsSchema.safeParse(req.body);
  if (!parsedData.success) {
    return res.status(400).json({ error_code: 'validation_error', message: parsedData.error.errors });
  }
  const updatedSettings = await patchSettingsService(tenantId, parsedData.data);
  return res.status(200).json(updatedSettings);
};

export const runRedistribution = async (req: Request, res: Response) => {
  const tenantId = getTenantIdFromJWT(req);
  const overrideSchema = z.object({
    override_inactivity_days: z.number().optional().min(1).max(90),
    override_process_limit: z.number().optional().min(1).max(1000),
  });
  const parsedData = overrideSchema.safeParse(req.body);
  if (!parsedData.success) {
    return res.status(400).json({ error_code: 'validation_error', message: parsedData.error.errors });
  }
  const result = await runRedistributionService(tenantId, parsedData.data);
  return res.status(200).json(result);
};

export const getLogs = async (req: Request, res: Response) => {
  const tenantId = getTenantIdFromJWT(req);
  const logs = await getLogsService(tenantId);
  return res.status(200).json(logs);
};

export const getRuns = async (req: Request, res: Response) => {
  const tenantId = getTenantIdFromJWT(req);
  const runs = await getRunsService(tenantId);
  return res.status(200).json(runs);
};