import express from 'express';
import { getInterestTag, updateInterestTag } from '../controllers/leadsController';
import { authenticate } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = express.Router();

router.get('/:lead_id/interest_tag', authenticate, getInterestTag);
router.patch('/:lead_id/interest_tag', authenticate, rateLimit, updateInterestTag);

export default router;