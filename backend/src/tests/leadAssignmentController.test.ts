import request from 'supertest';
import app from '../app';
import { createMockToken } from '../utils/tokenMock';

describe('Lead Assignment Controller', () => {
    test('POST /api/v1/lead_assignments should return 200', async () => {
        const token = createMockToken({ role: 'Admin' });
        const response = await request(app)
            .post('/api/v1/lead_assignments')
            .set('Cookie', `token=${token}`);
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Leads assigned successfully.');
    });

    test('POST /api/v1/lead_assignments should return 403 for non-admin', async () => {
        const token = createMockToken({ role: 'Sales Agent' });
        const response = await request(app)
            .post('/api/v1/lead_assignments')
            .set('Cookie', `token=${token}`);
        expect(response.status).toBe(403);
    });
});