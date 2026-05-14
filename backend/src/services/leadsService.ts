import db from '../db';
import { Client } from 'pg';

export const getLeadInterestTag = async (tenant_id: string, agent_id: string, lead_id: string) => {
  const result = await db.query('SELECT id, tenant_id, agent_id, interest_tag, updated_at FROM leads WHERE tenant_id = $1 AND agent_id = $2 AND id = $3 LIMIT 1', [tenant_id, agent_id, lead_id]);
  return result.rows[0];
};

export const updateLeadInterestTag = async (tenant_id: string, agent_id: string, lead_id: string, interest_tag: string) => {
  const currentLead = await getLeadInterestTag(tenant_id, agent_id, lead_id);
  const no_change = currentLead.interest_tag === interest_tag;

  if (no_change) {
    return { lead_id, tenant_id, agent_id, interest_tag, updated_at: currentLead.updated_at, no_change: true };
  }

  const result = await db.query(
    'UPDATE leads SET interest_tag = $1 WHERE tenant_id = $2 AND agent_id = $3 AND id = $4 RETURNING id, tenant_id, agent_id, interest_tag, updated_at',
    [interest_tag, tenant_id, agent_id, lead_id]
  );

  return result.rows[0];
};