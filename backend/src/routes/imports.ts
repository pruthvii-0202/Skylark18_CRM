import express from 'express';
import { importLeads, getImports, getImportById, getImportRows } from '../controllers/importsController';
import { authenticate, authorizeAdmin, rateLimit } from '../middleware';

const router = express.Router();

router.post('/', authenticate, authorizeAdmin, rateLimit, importLeads);
router.get('/', authenticate, authorizeAdmin, getImports);
router.get('/:id', authenticate, authorizeAdmin, getImportById);
router.get('/:id/rows', authenticate, authorizeAdmin, getImportRows);

export default router;