import { Request, Response } from 'express';
import { assignLeads } from '../services/leadAssignmentService';

export const triggerAutoLeadAssignment = async (req: Request, res: Response) => {
    try {
        const result = await assignLeads(req.user.tenant_id);
        return res.status(200).json({ message: 'Leads assigned successfully.', result });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};