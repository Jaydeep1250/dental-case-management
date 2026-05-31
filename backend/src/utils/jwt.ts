import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { env } from '../config/env';
import { ITokenPayload } from '../types';

// Access token — short-lived (default 15m)
export const generateAccessToken = (userId: string, email: string): string =>
  jwt.sign({ userId, email }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  } as jwt.SignOptions);

export const verifyToken = (token: string): ITokenPayload =>
  jwt.verify(token, env.JWT_SECRET) as ITokenPayload;

// Refresh token — opaque random string, long-lived (30 days)
export const generateRefreshToken = (): string =>
  crypto.randomBytes(64).toString('hex');

// Store only the hash in DB so a stolen DB doesn't expose valid tokens
export const hashRefreshToken = (token: string): string =>
  crypto.createHash('sha256').update(token).digest('hex');

// Keep old name as alias so existing callers (auth.service) still compile
export const generateToken = generateAccessToken;
