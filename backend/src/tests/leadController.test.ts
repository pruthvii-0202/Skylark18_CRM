import request from 'supertest';
import app from '../app';
import { db } from '../db';

describe('POST /api/v1/leads', () => {
  it('should return 201 and success message for valid lead', async () => {
    const response = await request(app)
      .post('/api/v1/leads')
      .set('Cookie', 'token=valid_jwt')
      .send({ customer_name: 'John Doe', email: 'john@example.com', phone_number: '1234567890' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('message', 'Lead successfully added!');
  });

  it('should return 400 for missing required fields', async () => {
    const response = await request(app)
      .post('/api/v1/leads')
      .set('Cookie', 'token=valid_jwt')
      .send({ customer_name: '', email: 'invalid', phone_number: '' });
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation Error');
  });
});