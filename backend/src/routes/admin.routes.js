import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { getReports } from '../controllers/admin.controller.js';

const router = Router();

router.get('/reports', authenticate, authorize('admin', 'authority'), getReports);

export default router;
