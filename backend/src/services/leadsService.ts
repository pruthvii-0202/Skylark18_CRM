import { prisma } from '../db';
import { Lead } from '../types';

export const addLeadService = async (tenantId: string, agentId: string, leadData: Lead) => {
  const leadsCount = await prisma.lead.count({
    where: {
      tenant_id: tenantId,
      agent_id: agentId
    }
  });

  if (leadsCount >= 10) {
    throw new Error('Maximum leads limit reached');
  }

  return prisma.lead.create({
    data: {
      tenant_id: tenantId,
      agent_id: agentId,
      full_name: leadData.full_name.trim(),
      email: leadData.email.trim(),
      phone_number: leadData.phone_number.trim(),
      lead_source: leadData.lead_source.trim()
    }
  });
};