import { Router } from 'express';
import { authController } from '@controllers/auth.controller';

const router = Router();

/**
 * @route POST /api/v1/auth/register
 * @desc Register a new user
 * @access Public
 */
router.post('/register', (req, res) => authController.register(req as any, res));

/**
 * @route POST /api/v1/auth/login
 * @desc Login user
 * @access Public
 */
router.post('/login', (req, res) => authController.login(req as any, res));

/**
 * @route POST /api/v1/auth/refresh-token
 * @desc Refresh JWT token
 * @access Public
 */
router.post('/refresh-token', (req, res) => authController.refreshToken(req as any, res));

/**
 * @route POST /api/v1/auth/logout
 * @desc Logout user
 * @access Private
 */
router.post('/logout', (req, res) => authController.logout(req as any, res));

export default router;
