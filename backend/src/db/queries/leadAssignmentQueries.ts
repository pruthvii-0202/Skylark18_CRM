import db from '../client';
import { v4 as uuidv4 } from 'uuid';

export const getLeadAssignmentSettings = async (tenant_id) => {
  const { rows } = await db.query('SELECT * FROM lead_assignment_settings WHERE tenant_id = $1', [tenant_id]);
  return rows[0];
};

export const updateLeadAssignmentSettings = async (tenant_id, data) => {
  const { mode, fallback_mode, min_performance_score, cooldown_minutes, is_enabled } = data;
  await db.query('INSERT INTO lead_assignment_settings (tenant_id, mode, fallback_mode, min_performance_score, cooldown_minutes, is_enabled) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (tenant_id) DO UPDATE SET mode = $2, fallback_mode = $3, min_performance_score = $4, cooldown_minutes = $5, is_enabled = $6', [tenant_id, mode, fallback_mode, min_performance_score, cooldown_minutes, is_enabled]);
  return getLeadAssignmentSettings(tenant_id);
};

export const autoAssignLead = async (lead_id, tenant_id) => {
  const { rows } = await db.query('SELECT released_at FROM lead_assignments WHERE lead_id = $1 AND tenant_id = $2', [lead_id, tenant_id]);
  if (rows.length > 0 && rows[0].released_at === null) {
    return { error: 'lead_already_assigned', status: 409, message: 'lead already has an active assignment' };
  }
  const settings = await getLeadAssignmentSettings(tenant_id);
  if (!settings || !settings.is_enabled) {
    return { error: 'settings_disabled', status: 409, message: 'auto-assignment not enabled' };
  }

  // Logic for selecting an agent and assigning the lead
  return { data: { lead_id, agent_id: uuidv4(), assignment_strategy: settings.mode, assigned_at: new Date().toISOString() } };
};