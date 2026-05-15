import express from 'express';
import { addLead } from '../controllers/leadsController';
import { authenticate } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = express.Router();

router.post('/', authenticate, rateLimit, addLead);

export default router;