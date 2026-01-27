import prisma from '../utils/database';
import { tokenService } from './token.service';
import { passwordService } from './password.service';
import { AppError, UnauthorizedError } from '../errors/AppError';
import { User } from '@prisma/client';
import crypto from 'crypto';

// This is a placeholder. A more robust sanitizer should be used.
const sanitizeUser = (user: User) => {
  const { password, refreshToken, mfaSecret, ...sanitizedUser } = user;
  return sanitizedUser;
};

export class AuthService {
  async register(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) {
    const existingUser = await prisma.user.findUnique({
      where: { email: userData.email.toLowerCase() },
    });

    if (existingUser) {
      throw new AppError('User with this email already exists', 400);
    }

    const passwordValidation = passwordService.validatePasswordStrength(userData.password);
    if (!passwordValidation.isValid) {
      throw new AppError('Weak password', 400, { errors: passwordValidation.errors });
    }

    const hashedPassword = await passwordService.hashPassword(userData.password);

    const user = await prisma.user.create({
      data: {
        email: userData.email.toLowerCase(),
        password: hashedPassword,
        firstName: userData.firstName,
        lastName: userData.lastName,
      },
      include: { roles: { include: { role: true } } },
    });

    // In a real app, you would send a verification email here.

    return {
      user: sanitizeUser(user),
    };
  }

  async login(email: string, password: string, userAgent?: string, ipAddress?: string) {
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: { roles: { include: { role: { include: { permissions: { include: { permission: true } } } } } } },
    });

    if (!user || !(await passwordService.comparePassword(password, user.password))) {
      throw new UnauthorizedError('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedError('Account is disabled');
    }

    const tokens = await this.generateUserTokens(user);

    await prisma.session.create({
      data: {
        userId: user.id,
        refreshToken: tokens.refreshTokenHash,
        userAgent: userAgent,
        ipAddress: ipAddress,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      }
    });

    return {
      user: sanitizeUser(user),
      tokens: {
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      },
    };
  }

  private async generateUserTokens(user: any) {
    const permissions = user.roles.flatMap((userRole: any) =>
      userRole.role.permissions.map((p: any) => p.permission.name)
    );

    const payload = {
      userId: user.id,
      email: user.email,
      roles: user.roles.map((r: any) => r.role.name),
      permissions: Array.from(new Set(permissions))
    };

    const accessToken = tokenService.generateAccessToken(payload);
    const refreshToken = tokenService.generateRefreshToken(payload);
    const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex');

    await prisma.user.update({
      where: { id: user.id },
      data: {
        refreshToken: refreshTokenHash,
        refreshTokenExpires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
      }
    });

    return { accessToken, refreshToken, refreshTokenHash };
  }
}

export const authService = new AuthService();
