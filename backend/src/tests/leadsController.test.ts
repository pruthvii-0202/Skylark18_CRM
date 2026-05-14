import request from 'supertest';
import app from '../app';

describe('Leads Controller', () => {
  it('should return 200 on valid PATCH interest tag', async () => {
    const response = await request(app)
      .patch('/api/v1/leads/1/interest_tag')
      .set('Cookie', 'token=valid-token')
      .send({ interest_tag: 'hot' });
    expect(response.status).toBe(200);
  });
});