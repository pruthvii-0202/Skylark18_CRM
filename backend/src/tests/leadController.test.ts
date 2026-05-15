import request from 'supertest';
import app from '../app';
import { jest } from '@jest/globals';

describe('POST /api/v1/leads/auto_assign', () => {
    it('should assign a lead to an agent', async () => {
        const response = await request(app)
            .post('/api/v1/leads/auto_assign')
            .set('Cookie', 'jwt=valid_token')
            .send({ lead_id: 1 });

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe('Lead assigned successfully.');
    });

    it('should return 400 for invalid lead ID', async () => {
        const response = await request(app)
            .post('/api/v1/leads/auto_assign')
            .set('Cookie', 'jwt=valid_token')
            .send({ lead_id: -1 });

        expect(response.statusCode).toBe(400);
        expect(response.body.error).toBe('Invalid lead ID.');
    });

    it('should return 403 for unauthorized access', async () => {
        const response = await request(app)
            .post('/api/v1/leads/auto_assign')
            .set('Cookie', 'jwt=invalid_token')
            .send({ lead_id: 1 });

        expect(response.statusCode).toBe(403);
        expect(response.body.error).toBe('Access denied.');
    });
});