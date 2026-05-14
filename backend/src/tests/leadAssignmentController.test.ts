import { getSettings, updateSettings, autoAssignLead } from '../controllers/leadAssignmentController';
import db from '../db/queries';
import { mockRequest, mockResponse } from 'jest-mock-req-res';

jest.mock('../db/queries');

describe('Lead Assignment Controller', () => {
  it('should get settings', async () => {
    const req = mockRequest({ user: { tenant_id: 'test-tenant-id' } });
    const res = mockResponse();
    (db.getLeadAssignmentSettings as jest.Mock).mockResolvedValueOnce({ mode: 'round_robin', fallback_mode: 'performance_based' });
    await getSettings(req, res);
    expect(res.json).toHaveBeenCalledWith({ success: true, data: { mode: 'round_robin', fallback_mode: 'performance_based' } });
  });

  it('should update settings', async () => {
    const req = mockRequest({ user: { tenant_id: 'test-tenant-id' }, body: { mode: 'performance_based', fallback_mode: 'round_robin', min_performance_score: 60, cooldown_minutes: 15, is_enabled: true }});
    const res = mockResponse();
    (db.updateLeadAssignmentSettings as jest.Mock).mockResolvedValueOnce({ mode: 'performance_based', fallback_mode: 'round_robin' });
    await updateSettings(req, res);
    expect(res.json).toHaveBeenCalledWith({ success: true, data: { mode: 'performance_based', fallback_mode: 'round_robin' } });
  });

  it('should auto assign lead', async () => {
    const req = mockRequest({ params: { lead_id: 'test-lead-id' }, user: { tenant_id: 'test-tenant-id' }});
    const res = mockResponse();
    (db.autoAssignLead as jest.Mock).mockResolvedValueOnce({
      data: { lead_id: 'test-lead-id', agent_id: 'test-agent-id', assignment_strategy: 'round_robin', assigned_at: new Date().toISOString() }
    });
    await autoAssignLead(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ success: true, data: { lead_id: 'test-lead-id', agent_id: 'test-agent-id', assignment_strategy: 'round_robin', assigned_at: expect.any(String) } });
  });
});