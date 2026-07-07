import { Response } from 'express';
import { AuthRequest } from '@middlewares/auth';
import { authService } from '@services/auth.service';
import { LoginSchema, RegisterSchema, RefreshTokenSchema } from '@validators/index';
import logger from '@config/logger';

export class AuthController {
  async register(req: AuthRequest, res: Response) {
    try {
      const body = RegisterSchema.parse(req.body);

      // Get organization from request or use default
      const organizationId = req.body.organizationId || (req.user?.id as string);

      const result = await authService.register({
        ...body,
        organizationId,
      });

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: result,
      });
    } catch (error: any) {
      logger.error(`Register error: ${error.message}`);
      res.status(400).json({
        success: false,
        message: error.message || 'Registration failed',
      });
    }
  }

  async login(req: AuthRequest, res: Response) {
    try {
      const body = LoginSchema.parse(req.body);
      const result = await authService.login(body);

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: result,
      });
    } catch (error: any) {
      logger.error(`Login error: ${error.message}`);
      res.status(401).json({
        success: false,
        message: error.message || 'Login failed',
      });
    }
  }

  async refreshToken(req: AuthRequest, res: Response) {
    try {
      const body = RefreshTokenSchema.parse(req.body);
      const tokens = await authService.refreshToken(body.refreshToken);

      res.status(200).json({
        success: true,
        message: 'Token refreshed',
        data: tokens,
      });
    } catch (error: any) {
      logger.error(`Refresh token error: ${error.message}`);
      res.status(401).json({
        success: false,
        message: error.message || 'Token refresh failed',
      });
    }
  }

  async logout(req: AuthRequest, res: Response) {
    try {
      if (!req.user?.id) {
        return res.status(401).json({
          success: false,
          message: 'User not authenticated',
        });
      }

      await authService.logout(req.user.id);

      res.status(200).json({
        success: true,
        message: 'Logged out successfully',
      });
    } catch (error: any) {
      logger.error(`Logout error: ${error.message}`);
      res.status(500).json({
        success: false,
        message: error.message || 'Logout failed',
      });
    }
  }
}

export const authController = new AuthController();
