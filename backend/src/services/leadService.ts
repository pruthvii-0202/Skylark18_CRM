import db from '../db';

export const redistributeInactiveLeads = async (tenantId: string, days: number) => {
  const thresholdDate = new Date();
  thresholdDate.setDate(thresholdDate.getDate() - days);

  const leads = await db.query(
    'SELECT * FROM leads WHERE updated_at < $1 AND status = $2 AND tenant_id = $3',
    [thresholdDate, 'new', tenantId]
  );

  const agents = await db.query(
    'SELECT agent_id FROM agents WHERE available = true AND tenant_id = $1',
    [tenantId]
  );

  if (agents.rows.length === 0) {
    throw new Error('No agents available for lead reassignment.');
  }

  const reassignedLeads = leads.rows.map((lead, index) => {
    const agentToAssign = agents.rows[index % agents.rows.length];
    return db.query(
      'UPDATE leads SET agent_id = $1 WHERE lead_id = $2',
      [agentToAssign.agent_id, lead.lead_id]
    );
  });

  await Promise.all(reassignedLeads);
  return 'Leads redistributed successfully';
};