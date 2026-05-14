import { Request, Response } from 'express';
import { z } from 'zod';
import { db } from '../db';
import { logError } from '../utils';

const stageSchema = z.object({
    to_stage: z.enum(['exploration', 'booking', 'closed']),
    change_note: z.string().max(250).optional().regex(/^[a-zA-Z0-9\s.,;:'()\-_\/]*$/),
    current_updated_at: z.string().refine(val => !isNaN(Date.parse(val)), {
        message: 'current_updated_at must be a valid ISO-8601 timestamp'
    })
});

export const patchLeadStage = async (req: Request, res: Response) => {
    const { lead_id } = req.params;
    const { to_stage, change_note, current_updated_at } = req.body;
    const tenant_id = req.user.tenant_id;
    const agent_id = req.user.agent_id;

    try {
        const parsedData = stageSchema.parse({ to_stage, change_note, current_updated_at });
        const lead = await db.query('SELECT * FROM leads WHERE id = $1 AND tenant_id = $2', [lead_id, tenant_id]);
        if (!lead) {
            return res.status(404).json({ error: 'not_found', message: 'Lead not found' });
        }

        const currentLead = lead.rows[0];
        if (currentLead.agent_id !== agent_id) {
            return res.status(403).json({ error: 'forbidden', message: 'You are not allowed to modify this lead' });
        }

        if (currentLead.updated_at !== current_updated_at) {
            return res.status(409).json({ error: 'concurrency_conflict', message: 'Lead has been modified. Refresh and retry.' });
        }

        if (currentLead.stage === 'closed') {
            return res.status(409).json({ error: 'invalid_transition', message: 'Lead is already in closed stage and cannot transition further' });
        }

        if ((currentLead.stage === 'exploration' && parsedData.to_stage !== 'booking') ||
            (currentLead.stage === 'booking' && parsedData.to_stage !== 'closed')) {
            return res.status(409).json({ error: 'invalid_transition', message: `Cannot transition from ${currentLead.stage} to ${parsedData.to_stage}` });
        }

        await db.query('UPDATE leads SET stage = $1, updated_at = now() WHERE id = $2 RETURNING *', [parsedData.to_stage, lead_id]);
        await db.query('INSERT INTO lead_stage_history (tenant_id, lead_id, from_stage, to_stage, changed_by_role, actor_agent_id, lead_assigned_agent_id, change_note) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)', [tenant_id, lead_id, currentLead.stage, parsedData.to_stage, req.user.role, agent_id, currentLead.agent_id, parsedData.change_note]);

        return res.status(200).json({ lead_id, stage: parsedData.to_stage, updated_at: new Date().toISOString() });

    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: 'validation_error', message: error.errors });
        }
        logError(req, error);
        return res.status(500).json({ error: 'server_error', message: 'Unexpected server error' });
    }
};

export const getLeadStageHistory = async (req: Request, res: Response) => {
    const { lead_id } = req.params;
    const tenant_id = req.user.tenant_id;
    const { page = 1, limit = 10 } = req.query;

    if (typeof page !== 'string' || typeof limit !== 'string' || parseInt(page) <= 0 || parseInt(limit) <= 0 || parseInt(limit) > 50) {
        return res.status(400).json({ error: 'validation_error', message: 'page and limit must be positive integers; limit must be ≤ 50' });
    }

    try {
        const history = await db.query('SELECT * FROM lead_stage_history WHERE tenant_id = $1 AND lead_id = $2 ORDER BY created_at DESC LIMIT $3 OFFSET $4', [tenant_id, lead_id, limit, (page - 1) * limit]);

        return res.status(200).json({ items: history.rows, total: history.rowCount, page: parseInt(page), limit: parseInt(limit) });
    } catch (error) {
        logError(req, error);
        return res.status(500).json({ error: 'server_error', message: 'Unexpected server error' });
    }
};