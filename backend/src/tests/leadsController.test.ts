import request from 'supertest';
import app from '../app';

describe('POST /api/v1/leads/bulk_import', () => {
  it('should import leads successfully', async () => {
    const response = await request(app)
      .post('/api/v1/leads/bulk_import')
      .set('Cookie', 'token=valid_token')
      .attach('file', 'validLeads.csv');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('message');
  });
  it('should return error for invalid file format', async () => {
    const response = await request(app)
      .post('/api/v1/leads/bulk_import')
      .set('Cookie', 'token=valid_token')
      .attach('file', 'invalidFormat.txt');
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
  });
});