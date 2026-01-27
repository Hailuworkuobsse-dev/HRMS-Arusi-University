import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { config } from '../config';

interface TokenPayload {
  userId: string;
  email: string;
  roles: string[];
  permissions: string[];
}

interface TokenOptions {
  expiresIn: string;
  issuer: string;
  audience: string;
}

export class TokenService {
  private readonly accessTokenSecret: string;
  private readonly refreshTokenSecret: string;
  private readonly accessTokenOptions: TokenOptions;
  private readonly refreshTokenOptions: TokenOptions;

  constructor() {
    this.accessTokenSecret = config.jwt.secret;
    this.refreshTokenSecret = config.jwt.refreshSecret;

    this.accessTokenOptions = {
      expiresIn: config.jwt.accessExpiry,
      issuer: 'hrms-api',
      audience: 'hrms-web',
    };

    this.refreshTokenOptions = {
      expiresIn: config.jwt.refreshExpiry,
      issuer: 'hrms-api',
      audience: 'hrms-web',
    };
  }

  generateAccessToken(payload: TokenPayload): string {
    return jwt.sign(
      { ...payload, type: 'access' },
      this.accessTokenSecret,
      this.accessTokenOptions,
    );
  }

  generateRefreshToken(payload: TokenPayload): string {
    return jwt.sign(
      { ...payload, type: 'refresh' },
      this.refreshTokenSecret,
      this.refreshTokenOptions,
    );
  }

  verifyAccessToken(token: string): TokenPayload {
    return jwt.verify(token, this.accessTokenSecret, {
      issuer: this.accessTokenOptions.issuer,
      audience: this.accessTokenOptions.audience,
    }) as TokenPayload;
  }

  verifyRefreshToken(token: string): TokenPayload {
    return jwt.verify(token, this.refreshTokenSecret, {
      issuer: this.refreshTokenOptions.issuer,
      audience: this.refreshTokenOptions.audience,
    }) as TokenPayload;
  }

  decodeToken(token: string): any {
    return jwt.decode(token);
  }
}

export const tokenService = new TokenService();
