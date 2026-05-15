import { db } from '../db';
import { logger } from '../utils/logger';

export const assignLeadToAgent = async (leadId: number, tenantId: string) => {
    try {
        const agents = await db('agents')
            .select('*')
            .where('tenant_id', tenantId)
            .andWhere('lead_count', '<', 10)
            .orderBy('performance_metric', 'desc');

        if (agents.length === 0) throw new Error('No eligible agents found.');

        const assignedAgent = agents[0];
        await db('agent_lead_assignments').insert({
            agent_id: assignedAgent.id,
            lead_id: leadId,
            tenant_id: tenantId
        });

        return { assigned_to: assignedAgent.id };
    } catch (error) {
        logger.error('Error assigning lead:', error.message);
        throw error;
    }
};