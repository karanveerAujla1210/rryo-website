import { PrismaClient } from '@prisma/client';
import { LoginInput, RegisterInput } from '@validators/index';
import { hashPassword, comparePassword, generateTokens, verifyRefreshToken } from '@utils/auth';
import logger from '@config/logger';

const prisma = new PrismaClient();

export class AuthService {
  async register(data: RegisterInput & { organizationId: string }) {
    try {
      const existingUser = await prisma.user.findFirst({
        where: {
          OR: [{ email: data.email }, { phone: data.phone }],
        },
      });

      if (existingUser) {
        throw new Error('User with this email or phone already exists');
      }

      // Get default user role
      const userRole = await prisma.role.findUnique({
        where: { name: 'user' },
      });

      if (!userRole) {
        throw new Error('Default role not found');
      }

      const hashedPassword = await hashPassword(data.password);

      const user = await prisma.user.create({
        data: {
          email: data.email,
          phone: data.phone,
          firstName: data.firstName,
          lastName: data.lastName,
          password: hashedPassword,
          organizationId: data.organizationId,
          roleId: userRole.id,
        },
      });

      const { token, refreshToken } = generateTokens({
        id: user.id,
        email: user.email,
        roleId: user.roleId,
      });

      // Save session
      await prisma.session.create({
        data: {
          userId: user.id,
          token,
          refreshToken,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
      });

      logger.info(`User registered: ${user.id}`);

      return {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        },
        tokens: { token, refreshToken },
      };
    } catch (error) {
      logger.error(`Registration error: ${error}`);
      throw error;
    }
  }

  async login(data: LoginInput) {
    try {
      const user = await prisma.user.findUnique({
        where: { email: data.email },
      });

      if (!user || !user.password) {
        throw new Error('Invalid credentials');
      }

      const isValidPassword = await comparePassword(data.password, user.password);

      if (!isValidPassword) {
        throw new Error('Invalid credentials');
      }

      const { token, refreshToken } = generateTokens({
        id: user.id,
        email: user.email,
        roleId: user.roleId,
      });

      // Save session
      await prisma.session.create({
        data: {
          userId: user.id,
          token,
          refreshToken,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
      });

      logger.info(`User logged in: ${user.id}`);

      return {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        },
        tokens: { token, refreshToken },
      };
    } catch (error) {
      logger.error(`Login error: ${error}`);
      throw error;
    }
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = verifyRefreshToken(refreshToken);

      if (!payload) {
        throw new Error('Invalid refresh token');
      }

      const user = await prisma.user.findUnique({
        where: { id: payload.id },
      });

      if (!user) {
        throw new Error('User not found');
      }

      const { token, refreshToken: newRefreshToken } = generateTokens({
        id: user.id,
        email: user.email,
        roleId: user.roleId,
      });

      // Save new session
      await prisma.session.create({
        data: {
          userId: user.id,
          token,
          refreshToken: newRefreshToken,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
      });

      logger.info(`Token refreshed for user: ${user.id}`);

      return { token, refreshToken: newRefreshToken };
    } catch (error) {
      logger.error(`Token refresh error: ${error}`);
      throw error;
    }
  }

  async logout(userId: string) {
    try {
      await prisma.session.deleteMany({
        where: { userId },
      });

      logger.info(`User logged out: ${userId}`);

      return { success: true };
    } catch (error) {
      logger.error(`Logout error: ${error}`);
      throw error;
    }
  }
}

export const authService = new AuthService();
