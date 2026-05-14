import { Router } from 'express';
import { getSettings, updateSettings, autoAssignLead } from '../controllers/leadAssignmentController';
import { authenticate } from '../middleware/auth';
import { authorizeAdmin } from '../middleware/rbac';
import rateLimit from '../middleware/rateLimit';

const router = Router();

router.get('/settings', authenticate, authorizeAdmin, getSettings);
router.patch('/settings', authenticate, authorizeAdmin, rateLimit, updateSettings);
router.post('/leads/:lead_id/assign-auto', authenticate, authorizeAdmin, rateLimit, autoAssignLead);

export default router;