import request from 'supertest';
import app from '../app';
import db from '../db';

describe('POST /api/v1/lead_tags', () => {
  afterEach(async () => {
    await db.query(`DELETE FROM lead_tags;`);
  });

  it('should successfully tag a lead', async () => {
    const res = await request(app)
      .post('/api/v1/lead_tags')
      .set('Cookie', 'token=valid_jwt')
      .send({ lead_id: 'some_valid_uuid', tag: 'Hot' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toMatchObject({ lead_id: 'some_valid_uuid', tag: 'Hot' });
  });

  it('should return 400 for invalid tag', async () => {
    const res = await request(app)
      .post('/api/v1/lead_tags')
      .set('Cookie', 'token=valid_jwt')
      .send({ lead_id: 'some_valid_uuid', tag: 'Invalid' });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Invalid tag. Please select Hot, Warm, or Cold.');
  });

  it('should return 404 for non-existent lead', async () => {
    const res = await request(app)
      .post('/api/v1/lead_tags')
      .set('Cookie', 'token=valid_jwt')
      .send({ lead_id: 'non_existent_uuid', tag: 'Hot' });
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Lead does not exist.');
  });
});