import { Router } from 'express';
import { assignLead } from '../controllers/leadAssignmentController';
import { authenticate } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = Router();

router.post('/assign', authenticate, rateLimit, assignLead);

export default router;