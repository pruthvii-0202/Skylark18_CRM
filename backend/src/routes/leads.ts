import { Router } from 'express';
import { bulkImportLeads } from '../controllers/leadsController';
import { authenticationMiddleware } from '../middleware/auth';
import rateLimit from 'express-rate-limit';

const router = Router();

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60,
});

router.post('/bulk_import', authenticationMiddleware, limiter, bulkImportLeads);

export default router;