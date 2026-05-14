import { Router } from 'express';
import { createLead } from '../controllers/leads.controller';
import { authMiddleware } from '../middleware/auth';
import { rbacMiddleware } from '../middleware/rbac';
import { rateLimitMiddleware } from '../middleware/leads_rate_limit.middleware';

const router = Router();

router.post('/', authMiddleware, rbacMiddleware(['admin', 'sales_agent']), rateLimitMiddleware, createLead);

export default router;