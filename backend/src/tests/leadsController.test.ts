import request from 'supertest';
import app from '../app';
import { createMock } from 'ts-jest/utils';
import * as db from '../db/queries';

jest.mock('../db/queries');

describe('Leads Controller', () => {
  const tenantId = 'test-tenant-id';

  it('should reassign cold leads successfully', async () => {
    (db.getColdLeads as jest.Mock).mockResolvedValue([{ id: 'cold-lead-id', agent_id: 'old-agent-id' }]);
    (db.getAvailableAgents as jest.Mock).mockResolvedValue([{ id: 'new-agent-id' }]);
    const response = await request(app)
      .post('/api/v1/leads/reassign_cold')
      .set('Cookie', 'jwt=valid-jwt')
      .send({ tenant_id: tenantId });
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'Cold leads reassigned successfully.' });
  });

  it('should return 400 for invalid request', async () => {
    const response = await request(app)
      .post('/api/v1/leads/reassign_cold')
      .set('Cookie', 'jwt=valid-jwt')
      .send({});
    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid request.' });
  });

  it('should return 403 for access denied', async () => {
    const response = await request(app)
      .post('/api/v1/leads/reassign_cold')
      .set('Cookie', 'jwt=invalid-jwt')
      .send({ tenant_id: tenantId });
    expect(response.status).toBe(403);
    expect(response.body).toEqual({ error: 'Access denied.' });
  });
});