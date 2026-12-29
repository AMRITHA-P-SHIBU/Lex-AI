import { Router } from 'express';
import { adminLogin, getUserStatus, login, me, register, syncUser } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();
router.post('/register', register);
router.post('/sync-user', syncUser);
router.get('/user-status/:id', getUserStatus);
router.post('/login', login);
router.post('/admin/login', adminLogin);
router.get('/me', authenticate, me);

export default router;
