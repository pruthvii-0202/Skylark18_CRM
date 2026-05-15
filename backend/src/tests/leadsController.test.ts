import request from 'supertest';
import app from '../app';
import { db } from '../db';

describe('POST /api/v1/leads', () => {
    beforeEach(async () => {
        await db.leads.deleteMany();
    });

    test('should add a lead successfully', async () => {
        const res = await request(app)
            .post('/api/v1/leads')
            .send({
                full_name: 'John Doe',
                email: 'john.doe@example.com',
                phone_number: '1234567890'
            })
            .set('Cookie', 'token=validJWT');

        expect(res.status).toBe(201);
        expect(res.body.message).toBe('Lead added successfully.');
    });

    test('should return validation error for missing fields', async () => {
        const res = await request(app)
            .post('/api/v1/leads')
            .send({
                full_name: '',
                email: '',
                phone_number: ''
            })
            .set('Cookie', 'token=validJWT');

        expect(res.status).toBe(400);
        expect(res.body.error).toBe('Validation failure.');
    });

    test('should return error for duplicate email', async () => {
        await db.leads.create({
            data: {
                full_name: 'Jane Doe',
                email: 'jane.doe@example.com',
                phone_number: '0987654321',
                tenant_id: 'some-tenant-id',
                agent_id: 'some-agent-id'
            }
        });

        const res = await request(app)
            .post('/api/v1/leads')
            .send({
                full_name: 'John Doe',
                email: 'jane.doe@example.com',
                phone_number: '1234567890'
            })
            .set('Cookie', 'token=validJWT');

        expect(res.status).toBe(400);
        expect(res.body.error).toBe('Email already exists.');
    });
});