import express from 'express';
import { triggerAutoLeadAssignment } from '../controllers/leadAssignmentController';
import { authMiddleware } from '../middleware/auth';
import { rbacMiddleware } from '../middleware/rbac';
import { rateLimit } from '../middleware/rateLimit';

const router = express.Router();

router.post('/', authMiddleware, rbacMiddleware(['Admin']), rateLimit, triggerAutoLeadAssignment);

export default router;