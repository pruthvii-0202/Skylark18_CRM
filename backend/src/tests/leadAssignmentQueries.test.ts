import * as queries from '../queries/leadAssignmentQueries';
import db from '../client';
import { v4 as uuidv4 } from 'uuid';

jest.mock('../client');

describe('Lead Assignment Queries', () => {
  it('should get lead assignment settings', async () => {
    const result = await queries.getLeadAssignmentSettings('test-tenant-id');
    expect(db.query).toHaveBeenCalledWith('SELECT * FROM lead_assignment_settings WHERE tenant_id = $1', ['test-tenant-id']);
  });

  it('should update lead assignment settings', async () => {
    const data = { mode: 'round_robin', fallback_mode: 'performance_based', min_performance_score: 50, cooldown_minutes: 5, is_enabled: true };
    await queries.updateLeadAssignmentSettings('test-tenant-id', data);
    expect(db.query).toHaveBeenCalledWith(
      'INSERT INTO lead_assignment_settings (tenant_id, mode, fallback_mode, min_performance_score, cooldown_minutes, is_enabled) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (tenant_id) DO UPDATE SET mode = $2, fallback_mode = $3, min_performance_score = $4, cooldown_minutes = $5, is_enabled = $6',
      ['test-tenant-id', data.mode, data.fallback_mode, data.min_performance_score, data.cooldown_minutes, data.is_enabled]
    );
  });
});