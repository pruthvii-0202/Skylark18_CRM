import db from '../db';
import { v4 as uuidv4 } from 'uuid';

export const tagLeadInDatabase = async (agent_id: string, lead_id: string, tag: string) => {
  const { rows } = await db.query(
    `INSERT INTO lead_tags (id, agent_id, lead_id, tag, tenant_id)
    VALUES ($1, $2, $3, $4, $5)
    ON CONFLICT (lead_id) DO UPDATE
    SET tag = EXCLUDED.tag, updated_at = NOW()
    RETURNING id, lead_id, tag;`,
    [uuidv4(), agent_id, lead_id, tag, req.user.tenant_id]
  );
  return rows[0];
};