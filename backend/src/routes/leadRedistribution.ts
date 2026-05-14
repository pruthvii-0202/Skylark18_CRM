import { Router } from 'express';
import { getSettings, patchSettings, runRedistribution, getLogs, getRuns } from '../controllers/leadRedistributionController';
import { authenticate } from '../middleware/auth';
import { authorizeAdmin } from '../middleware/rbac';
import rateLimit from '../middleware/rateLimit';

const router = Router();

router.get('/settings', authenticate, authorizeAdmin, getSettings);
router.patch('/settings', authenticate, authorizeAdmin, rateLimit(60), patchSettings);
router.post('/run', authenticate, authorizeAdmin, rateLimit(60), runRedistribution);
router.get('/logs', authenticate, authorizeAdmin, getLogs);
router.get('/runs', authenticate, authorizeAdmin, getRuns);

export default router;