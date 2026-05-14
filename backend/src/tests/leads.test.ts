import request from 'supertest';
import { app } from '../app';

describe('Get Stage History', () => {
    it('should return lead stage history', async () => {
        const lead_id = 'test-lead-id';
        const response = await request(app)
            .get(`/api/v1/leads/${lead_id}/stage-history?page=1&limit=10`)
            .set('Cookie', 'auth_token=mocked_jwt');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body.items)).toBe(true);
        expect(response.body.total).toBeGreaterThan(0);
    });

    it('should return not found for invalid lead id', async () => {
        const lead_id = 'invalid-id';
        const response = await request(app)
            .get(`/api/v1/leads/${lead_id}/stage-history?page=1&limit=10`)
            .set('Cookie', 'auth_token=mocked_jwt');
        expect(response.status).toBe(404);
        expect(response.body.error).toBe('not_found');
    });
});