import { Router } from 'express';
import { importLeads } from '../controllers/leadsController';
import { authMiddleware } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = Router();

router.post('/bulk_import', authMiddleware, rateLimit, importLeads);

export default router;