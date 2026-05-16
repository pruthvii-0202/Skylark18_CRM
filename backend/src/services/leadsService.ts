import { pool } from '../db';
import { parse } from 'papaparse';
import { Readable } from 'stream';

export const importLeadsService = async (file: any, tenantId: string, agentId: string) => {
  return new Promise((resolve, reject) => {
    const leads: any[] = [];
    parse(file.buffer.toString(), {
      header: true,
      complete: (results) => {
        results.data.forEach((row) => {
          if (!row.name || !row.phone || !row.email || !row.status) {
            return reject(new Error('Missing required fields.'));  
          }
          leads.push({
            ...row,
            tenant_id: tenantId,
            agent_id: agentId
          });
        });
        // Insert into DB
        const query = 'INSERT INTO leads (tenant_id, agent_id, name, phone, email, status) VALUES ($1, $2, $3, $4, $5, $6)';
        leads.forEach(async (lead) => {
          await pool.query(query, [lead.tenant_id, lead.agent_id, lead.name, lead.phone, lead.email, lead.status]);
        });
        resolve(leads.length);
      },
      error: (error) => {
        reject(new Error('Invalid file format.'));
      }
    });
  });
};