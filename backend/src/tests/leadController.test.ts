import request from 'supertest';
import app from '../app';
import { prisma } from '../db';

describe('POST /api/v1/leads/redistribute', () => {
  it('should redistribute inactive leads', async () => {
    const response = await request(app)
      .post('/api/v1/leads/redistribute')
      .set('Cookie', 'token=some-jwt-token')
      .send({ inactive_after_days: 7 });
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe('Leads redistributed successfully');
  });

  it('should return 400 if inactive_after_days is invalid', async () => {
    const response = await request(app)
      .post('/api/v1/leads/redistribute')
      .set('Cookie', 'token=some-jwt-token')
      .send({ inactive_after_days: 31 });
    expect(response.statusCode).toBe(400);
    expect(response.body.error).toBe('inactive_after_days must be between 1 and 30.');
  });

  it('should return 403 for non-admin users', async () => {
    const response = await request(app)
      .post('/api/v1/leads/redistribute')
      .set('Cookie', 'token=non-admin-jwt-token')
      .send({ inactive_after_days: 7 });
    expect(response.statusCode).toBe(403);
    expect(response.body.error).toBe('Access denied.');
  });
});