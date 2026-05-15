import { Router } from 'express';
import { addLead } from '../controllers/leadsController';
import { authenticate, authorize } from '../middleware/auth';
import rateLimit from '../middleware/rateLimit';

const router = Router();

router.post('/', authenticate, authorize(['Sales Agent']), rateLimit, addLead);

export default router;