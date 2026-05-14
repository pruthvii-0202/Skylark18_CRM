import request from 'supertest';
import { app } from '../app';
import { db } from '../db';

describe('PATCH /api/v1/leads/:lead_id/stage', () => {
    it('should update lead stage successfully', async () => {
        // Mocking the JWT and user context
        const lead_id = 'test-lead-id';
        const response = await request(app)
            .patch(`/api/v1/leads/${lead_id}/stage`)
            .set('Cookie', 'auth_token=mocked_jwt')
            .send({
                to_stage: 'booking',
                current_updated_at: '2023-10-01T00:00:00Z'
            });
        expect(response.status).toBe(200);
        expect(response.body.stage).toBe('booking');
    });

    it('should return validation error for invalid stage', async () => {
        const lead_id = 'test-lead-id';
        const response = await request(app)
            .patch(`/api/v1/leads/${lead_id}/stage`)
            .set('Cookie', 'auth_token=mocked_jwt')
            .send({
                to_stage: 'invalid_stage',
                current_updated_at: '2023-10-01T00:00:00Z'
            });
        expect(response.status).toBe(400);
        expect(response.body.error).toBe('validation_error');
    });

    it('should return forbidden if user not assigned to lead', async () => {
        const lead_id = 'test-lead-id';
        const response = await request(app)
            .patch(`/api/v1/leads/${lead_id}/stage`)
            .set('Cookie', 'auth_token=mocked_jwt')
            .send({
                to_stage: 'booking',
                current_updated_at: '2023-10-01T00:00:00Z'
            });
        expect(response.status).toBe(403);
        expect(response.body.error).toBe('forbidden');
    });
});

// ... Additional tests for other endpoints