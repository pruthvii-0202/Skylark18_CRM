import request from 'supertest';
import app from '../app';

describe('POST /api/v1/leads/bulk_import', () => {
  it('should respond with 200 on valid upload', async () => {
    const response = await request(app)
      .post('/api/v1/leads/bulk_import')
      .attach('file', 'path/to/valid-leads.csv')
      .set('Cookie', 'token=valid_token');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('message');
  });

  it('should respond with 400 on invalid file format', async () => {
    const response = await request(app)
      .post('/api/v1/leads/bulk_import')
      .attach('file', 'path/to/invalid-file.txt')
      .set('Cookie', 'token=valid_token');
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error', 'Invalid file format. Please upload an Excel or CSV file.');
  });
});