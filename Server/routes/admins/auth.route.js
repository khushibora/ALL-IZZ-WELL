import express from 'express';
import { adminLoginController, adminRegisterController, adminLogoutController } from '../../controllers/admins/auth.controller.js';
const router = express.Router();

router.post('/register',adminRegisterController);
router.post('/login', adminLoginController);
router.post('/logout', adminLogoutController)
export default router;