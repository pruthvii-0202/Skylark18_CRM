import db from '../db';
import { CustomError } from '../utils/error';

export const assignLeadToAgent = async (lead_id: number, admin_id: string) => {
  const client = await db.connect();
  try {
    await client.query('BEGIN');
    const agentResult = await client.query(`
      SELECT id, performance_metric FROM agents
      WHERE performance_metric > 70 AND id NOT IN (
        SELECT agent_id FROM auto_lead_assignment WHERE lead_id = $1
      )
      ORDER BY performance_metric DESC LIMIT 1;
    `, [lead_id]);

    if (agentResult.rows.length === 0) {
      throw new CustomError('No eligible agents available for lead assignment.', 400);
    }
    const agent = agentResult.rows[0];

    await client.query(`
      INSERT INTO auto_lead_assignment (agent_id, lead_id, assigned_at, performance_metric)
      VALUES ($1, $2, CURRENT_TIMESTAMP, $3);
    `, [agent.id, lead_id, agent.performance_metric]);

    await client.query('COMMIT');
    return { lead_id };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};