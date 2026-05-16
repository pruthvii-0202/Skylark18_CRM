import { db } from './database';

export const getColdLeads = async (tenantId: string) => {
  const query = `SELECT * FROM leads WHERE tenant_id = $1 AND last_engagement_date < NOW() - INTERVAL '7 days'`;
  const result = await db.query(query, [tenantId]);
  return result.rows;
};

export const getAvailableAgents = async (tenantId: string) => {
  const query = `SELECT * FROM agents WHERE tenant_id = $1 AND id NOT IN (SELECT agent_id FROM leads WHERE tenant_id = $1)`;
  const result = await db.query(query, [tenantId]);
  return result.rows;
};

export const reassignLead = async (leadId: string, newAgentId: string) => {
  const query = `UPDATE leads SET agent_id = $1, updated_at = now() WHERE id = $2`;
  await db.query(query, [newAgentId, leadId]);
};