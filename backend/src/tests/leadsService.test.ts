import { importLeadData } from '../services/leadsService';

describe('importLeadData', () => {
  it('should import valid lead data', async () => {
    const result = await importLeadData('agent_id', [{ tenantId: 'tenant_id', name: 'John Doe', email: 'john@example.com', phone: '1234567890' }]);
    expect(result).toHaveLength(1);
  });
  it('should handle duplicate emails', async () => {
    await importLeadData('agent_id', [{ tenantId: 'tenant_id', name: 'Jane Doe', email: 'john@example.com', phone: '0987654321' }]);
    // Check for duplication handling
  });
});