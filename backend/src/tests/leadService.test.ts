import { assignLeadToAgent } from '../services/leadService';
import { db } from '../db';

jest.mock('../db');

describe('Lead Service', () => {
    beforeAll(() => {
        db.mockImplementation(() => ({
            select: jest.fn().mockReturnThis(),
            where: jest.fn().mockReturnThis(),
            insert: jest.fn(),
            orderBy: jest.fn().mockResolvedValue([{ id: 'agent1', performance_metric: 100 }]),
        }));
    });

    it('should assign the lead to the next eligible agent', async () => {
        const response = await assignLeadToAgent(1, 'tenant-123');
        expect(response.assigned_to).toBe('agent1');
    });

    it('should throw an error if no agents are eligible', async () => {
        db.mockReturnValueOnce({ orderBy: jest.fn().mockResolvedValue([]) });
        await expect(assignLeadToAgent(2, 'tenant-123')).rejects.toThrow('No eligible agents found.');
    });
});