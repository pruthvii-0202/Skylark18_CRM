import { Request, Response } from 'express';
import { z } from 'zod';
import { assignLeadToAgent } from '../services/leadService';

const autoAssignRequestSchema = z.object({
    lead_id: z.number().int().positive()
});

export const autoAssignLead = async (req: Request, res: Response) => {
    try {
        const tenantId = req.user.tenant_id;
        const parsed = autoAssignRequestSchema.parse(req.body);
        const response = await assignLeadToAgent(parsed.lead_id, tenantId);
        return res.status(200).json({
            message: 'Lead assigned successfully.',
            assigned_to: response.assigned_to
        });
    } catch (error) {
        const { status, message } = handleValidationError(error);
        return res.status(status).json({ error: message });
    }
};

const handleValidationError = (error: any) => {
    if (error instanceof z.ZodError) {
        return { status: 400, message: 'Invalid lead ID.' };
    }
    return { status: 500, message: 'Internal server error.' };
};