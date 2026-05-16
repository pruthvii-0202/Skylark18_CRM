import request from 'supertest';
import app from '../app';
import { pool } from '../db';

describe('Leads Controller', () => {
  afterAll(async () => {
    await pool.end();
  });

  test('should import leads successfully with valid file', async () => {
    const response = await request(app)
      .post('/api/v1/leads/import')
      .attach('file', 'path/to/valid/file.csv')
      .set('Cookie', 'token=valid_jwt_token');
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.imported_leads_count).toBeGreaterThan(0);
  });

  test('should return error for invalid file format', async () => {
    const response = await request(app)
      .post('/api/v1/leads/import')
      .attach('file', 'path/to/invalid/file.txt')
      .set('Cookie', 'token=valid_jwt_token');
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Invalid file format.');
  });

  test('should return error for missing required fields', async () => {
    const response = await request(app)
      .post('/api/v1/leads/import')
      .attach('file', 'path/to/missing/fields/file.csv')
      .set('Cookie', 'token=valid_jwt_token');
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Missing required fields.');
  });
});