import request from 'supertest';
import app from '../app';

describe('Lead Assignment Controller', () => {
  it('should assign lead successfully', async () => {
    const response = await request(app)
      .post('/api/v1/leads/assign')
      .send({ lead_id: 123 })
      .set('Cookie', ['token=your_jwt_token_here']);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Lead assigned successfully');
  });

  it('should return 400 for invalid lead ID', async () => {
    const response = await request(app)
      .post('/api/v1/leads/assign')
      .send({ lead_id: -1 })
      .set('Cookie', ['token=your_jwt_token_here']);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Lead assignment failed');
  });
});