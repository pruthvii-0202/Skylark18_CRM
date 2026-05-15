import { Router } from 'express';
import { redistributeLeads } from '../controllers/leadController';
import { authenticate } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = Router();

router.post('/redistribute', authenticate, rateLimit, redistributeLeads);

export default router;