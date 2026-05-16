import db from '../db';
import { v4 as uuidv4 } from 'uuid';
import { LogError } from '../utils/logger';

export const assignLeads = async (tenantId: string) => {
    const agents = await db.agents.findMany({
        where: { tenant_id: tenantId, lead_count: { lt: 10 } },
        orderBy: { performance_metric: 'desc' }
    });
    if (agents.length === 0) {
        LogError('No agents available for lead assignment.');
        return;
    }

    const leads = await db.leads.findMany({
        where: { assigned: false, tenant_id: tenantId },
        take: 10  // adjust as needed
    });

    for (const lead of leads) {
        const availableAgent = agents.shift();
        if (!availableAgent) {
            LogError('No available agents for lead assignment.');
            break;
        }
        await db.lead_assignments.create({
            data: {
                agent_id: availableAgent.id,
                lead_id: lead.id,
                tenant_id: tenantId
            }
        });
        availableAgent.lead_count += 1; // update agent's lead count
    }
};