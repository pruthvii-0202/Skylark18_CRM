import express from 'express';
import { importLeads } from '../controllers/leadsController';
import { authenticate } from '../middleware/auth';
import rateLimit from '../middleware/rateLimit';

const router = express.Router();

router.post('/import', authenticate, rateLimit, importLeads);

export default router;