import { Router } from 'express';
import {
  getLawyer,
  listLawyers,
  stats,
  updateLawyerStatus,
} from '../controllers/adminController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = Router();
router.use(authenticate, requireRole('admin'));
router.get('/lawyers', listLawyers);
router.get('/lawyers/:id', getLawyer);
router.patch('/lawyers/:id/status', updateLawyerStatus);
router.get('/stats', stats);

export default router;
