import { Router } from 'express';
import { tagLead } from '../controllers/leadTagsController';
import { authenticateJWT, authorizeRBAC } from '../middleware';

const router = Router();

router.post('/', authenticateJWT, authorizeRBAC(['Sales Agent']), tagLead);

export default router;