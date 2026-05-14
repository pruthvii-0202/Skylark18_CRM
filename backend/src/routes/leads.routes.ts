import express from 'express';
import { addLead } from '../controllers/leads.controller';
import { authMiddleware } from '../middleware/auth';
import { rateLimitMiddleware } from '../middleware/leads_rate_limit.middleware';

const router = express.Router();

router.post('/', authMiddleware, rateLimitMiddleware, addLead);

export default router;
