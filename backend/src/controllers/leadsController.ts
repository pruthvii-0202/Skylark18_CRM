import { Request, Response } from 'express';
import { z } from 'zod';
import { db } from '../db/queries';
import { log } from '../utils/logger';

const reassignColdLeadsSchema = z.object({
  tenant_id: z.string().uuid()
});

export const reassignColdLeads = async (req: Request, res: Response) => {
  try {
    const validatedData = reassignColdLeadsSchema.parse({ tenant_id: req.body.tenant_id });
    const tenantId = validatedData.tenant_id;

    const coldLeads = await db.getColdLeads(tenantId);
    if (coldLeads.length === 0) {
      log('No leads to reassign this time.', { timestamp: new Date(), tenantId });
      return res.status(204).send();
    }

    const availableAgents = await db.getAvailableAgents(tenantId);
    for (const lead of coldLeads) {
      const agentToReassign = availableAgents.pop();
      if (!agentToReassign) {
        log(`Agent ID ${lead.agent_id} reached maximum lead count.`, { agentId: lead.agent_id });
        continue;
      }
      await db.reassignLead(lead.id, agentToReassign.id);
      log(`Reassigned lead ID ${lead.id} to agent ID ${agentToReassign.id}.`, { timestamp: new Date(), leadId: lead.id, agentId: agentToReassign.id });
    }

    return res.status(200).json({ message: 'Cold leads reassigned successfully.' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid request.' });
    }
    log('Internal server error.', { error, timestamp: new Date() });
    return res.status(500).json({ error: 'Internal server error.' });
  }
};