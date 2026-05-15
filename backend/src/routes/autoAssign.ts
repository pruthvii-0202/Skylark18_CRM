import express from 'express';
import { autoAssignLead } from '../controllers/leadController';
import { authenticate } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = express.Router();

router.post('/api/v1/leads/auto_assign', authenticate, rateLimit, autoAssignLead);

export default router;