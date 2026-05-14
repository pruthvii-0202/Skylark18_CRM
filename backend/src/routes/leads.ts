import { Router } from 'express';
import { patchLeadStage, getLeadStageHistory } from '../controllers/leadsController';
import { authMiddleware, rbacMiddleware, rateLimit } from '../middleware';

const router = Router();

router.patch('/:lead_id/stage', authMiddleware, rbacMiddleware, rateLimit, patchLeadStage);
router.get('/:lead_id/stage-history', authMiddleware, rbacMiddleware, getLeadStageHistory);

export default router;