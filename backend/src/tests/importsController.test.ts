import { importLeads } from '../controllers/importsController';
import { createRequest, createResponse } from 'node-mocks-http';

describe('importsController', () => {
  it('should return 202 for valid file import', async () => {
    const req = createRequest({
      method: 'POST',
      body: {
        file: new File(['dummy content'], 'dummy.csv'),
      },
    });
    const res = createResponse();
    await importLeads(req, res);
    expect(res.statusCode).toBe(202);
  });
  it('should return 400 for missing file', async () => {
    const req = createRequest({ method: 'POST' });
    const res = createResponse();
    await importLeads(req, res);
    expect(res.statusCode).toBe(400);
  });
});