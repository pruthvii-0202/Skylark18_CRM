import { db } from '../db';
import { Lead } from '../types/Lead';

export const importLeadData = async (agentId: string, leads: Lead[]) => {
  const results = [];
  for (const lead of leads) {
    const result = await db('leads').insert({
      tenant_id: lead.tenantId,
      agent_id: agentId,
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
    }).catch(err => console.error(`Failed to insert lead: ${lead.email}`, err));
    if (result) results.push(result);
  }
  return results;
};