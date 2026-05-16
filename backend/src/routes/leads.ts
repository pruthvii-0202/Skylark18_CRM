import { Router } from 'express';
import { reassignColdLeads } from '../controllers/leadsController';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/rbac';
import rateLimit from 'express-rate-limit';

const router = Router();

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60 // Limit each IP to 60 requests per windowMs
});

router.post('/reassign_cold', authenticate, authorize('Admin'), limiter, reassignColdLeads);

export default router;