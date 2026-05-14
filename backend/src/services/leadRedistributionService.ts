import { db } from '../db';
import { query, AdvisoryLock } from '../db/queries';

export const getSettingsService = async (tenantId: string) => {
  const settings = await query('SELECT * FROM lead_redistribution_settings WHERE tenant_id = $1', [tenantId]);
  return settings.rows[0];
};

export const patchSettingsService = async (tenantId: string, updates: any) => {
  const queryText = `UPDATE lead_redistribution_settings SET ${updates.inactivity_days ? 'inactivity_days = $1' : ''} ${updates.process_limit ? ', process_limit = $2' : ''} WHERE tenant_id = $3 RETURNING *`;
  const values = [updates.inactivity_days, updates.process_limit, tenantId].filter(Boolean);
  const settings = await query(queryText, values);
  return settings.rows[0];
};

export const runRedistributionService = async (tenantId: string, overrides: any) => {
  await AdvisoryLock(tenantId);
  const settings = await getSettingsService(tenantId);
  const inactivityDays = overrides.override_inactivity_days || settings.inactivity_days;
  const processLimit = overrides.override_process_limit || settings.process_limit;

  const eligibleLeads = await query(`SELECT * FROM leads WHERE tenant_id = $1 AND agent_id IS NOT NULL AND coalesce(last_contacted_at, created_at) <= now() - ($2 || ' days')::interval AND (next_follow_up_at IS NULL OR next_follow_up_at <= now()) LIMIT $3 FOR UPDATE SKIP LOCKED`, [tenantId, inactivityDays, processLimit]);

  const leadsEvaluated = eligibleLeads.rowCount;
  const leadsUnassigned = eligibleLeads.rows.length;

  await Promise.all(eligibleLeads.rows.map(async (lead) => {
    await query('UPDATE leads SET agent_id = NULL WHERE id = $1 AND tenant_id = $2', [lead.id, tenantId]);
    await query('INSERT INTO lead_redistribution_log (tenant_id, run_id, lead_id, from_agent_id, reason) VALUES ($1, $2, $3, $4, $5)', [tenantId, /* run_id_placeholder */, lead.id, lead.agent_id, 'inactive_timeout']);
  }));

  return { leads_evaluated: leadsEvaluated, leads_unassigned: leadsUnassigned }; 
};

export const getLogsService = async (tenantId: string) => {
  const logs = await query('SELECT * FROM lead_redistribution_log WHERE tenant_id = $1 ORDER BY processed_at DESC LIMIT 10', [tenantId]);
  return logs.rows;
};

export const getRunsService = async (tenantId: string) => {
  const runs = await query('SELECT * FROM lead_redistribution_runs WHERE tenant_id = $1 ORDER BY started_at DESC LIMIT 10', [tenantId]);
  return runs.rows;
};