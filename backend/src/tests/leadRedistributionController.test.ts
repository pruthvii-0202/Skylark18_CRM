import request from 'supertest';
import { app } from '../app';
import { setupDatabase } from '../db/setup';

let token;

beforeAll(async () => {
  await setupDatabase();
  token = await getTokenForAdmin(); // implement token fetching logic
});

describe('Lead Redistribution Controller', () => {
  it('should get settings', async () => {
    const response = await request(app).get('/api/v1/lead-redistribution/settings').set('Cookie', `token=${token}`);
    expect(response.statusCode).toBe(200);
  });

  it('should patch settings', async () => {
    const response = await request(app).patch('/api/v1/lead-redistribution/settings').set('Cookie', `token=${token}`).send({ inactivity_days: 30 });
    expect(response.statusCode).toBe(200);
    expect(response.body.inactivity_days).toBe(30);
  });

  it('should run redistribution', async () => {
    const response = await request(app).post('/api/v1/lead-redistribution/run').set('Cookie', `token=${token}`).send({});
    expect(response.statusCode).toBe(200);
  });
});