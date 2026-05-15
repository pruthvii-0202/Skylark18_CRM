import request from 'supertest';
import app from '../../app';
import { prisma } from '../db';

describe('POST /api/v1/leads', () => {
  afterAll(async () => {
    await prisma.lead.deleteMany();
  });

  it('should add a lead', async () => {
    const response = await request(app)
      .post('/api/v1/leads')
      .set('Cookie', 'jwt=validtoken')
      .send({
        full_name: 'Test User',
        email: 'test@example.com',
        phone_number: '1234567890',
        lead_source: 'Website'
      });
    expect(response.status).toBe(201);
    expect(response.body.message).toBe('Lead added successfully!');
  });
});