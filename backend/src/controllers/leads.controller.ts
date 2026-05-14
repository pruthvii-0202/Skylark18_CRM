import { Request, Response } from 'express';
import { z } from 'zod';
import db from '../db/queries';
import { getJWTDetails, logError } from '../utils';

const CreateLeadSchema = z.object({
    full_name: z.string().min(1).max(100),
    phone_e164: z.string().optional().refine(val => val ? /^\+[1-9]\d{7,14}$/.test(val) : true, {
        message: "invalid_phone_format"
    }),
    email: z.string().optional().email(),
    whatsapp_opt_in: z.boolean().optional(),
    preferred_contact_method: z.enum(['phone', 'email', 'whatsapp']).optional(),
    notes: z.string().max(1000).optional(),
    assigned_agent_id: z.string().uuid().optional()
}).refine(data => data.phone_e164 || data.email, {
    message: "phone_or_email_required",
    path: ["phone_e164"]
});

export const addLead = async (req: Request, res: Response) => {
    try {
        const { tenant_id, agent_id, role } = getJWTDetails(req);
        const leadData = CreateLeadSchema.parse(req.body);

        // Check agent limit for sales agents
        if (role === 'sales_agent') {
            const activeLeadsCount = await db.getActiveLeadsCount(agent_id, tenant_id);
            if (activeLeadsCount >= 10) {
                return res.status(409).json({ error: 'active_lead_limit_reached', message: 'agent_has_reached_active_lead_limit_10' });
            }
        }

        // Check for duplicate leads
        const duplicateLead = await db.checkDuplicateLead(tenant_id, leadData);
        if (duplicateLead) {
            return res.status(409).json({ error: 'duplicate_lead', message: 'lead_with_phone_or_email_already_exists' });
        }

        // Create lead transaction
        await db.createLead({ ...leadData, tenant_id, agent_id: role === 'admin' ? leadData.assigned_agent_id : agent_id });
        return res.status(201).json({ /* lead data */ });

    } catch (error) {
        logError(req, error);
        return res.status(400).json({ error: 'validation_error', details: error.errors });
    }
};
