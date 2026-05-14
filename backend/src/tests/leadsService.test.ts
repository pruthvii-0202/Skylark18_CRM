import { updateLeadInterestTag } from '../services/leadsService';

describe('Leads Service', () => {
  it('should update interest tag correctly', async () => {
    const result = await updateLeadInterestTag('tenant_id', 'agent_id', 'lead_id', 'hot');
    expect(result).toHaveProperty('interest_tag', 'hot');
  });
});