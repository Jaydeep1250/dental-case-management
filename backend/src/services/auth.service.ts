import { UserRepository } from '../repositories/user.repository';
import {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
  verifyToken,
} from '../utils/jwt';
import { AppError } from '../utils/AppError';

const userRepo = new UserRepository();

interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface AuthResult {
  accessToken: string;
  refreshToken: string;
  user: { id: string; name: string; email: string };
}

export class AuthService {
  async register(input: RegisterInput): Promise<AuthResult> {
    const exists = await userRepo.emailExists(input.email);
    if (exists) throw new AppError('Email already registered', 409);

    const user = await userRepo.create(input);
    return this._issueTokens(user.id as string, user.email, user.name);
  }

  async login(email: string, password: string): Promise<AuthResult> {
    const user = await userRepo.findByEmail(email);
    const isMatch = user ? await user.comparePassword(password) : false;
    if (!user || !isMatch) throw new AppError('Invalid email or password', 401);

    return this._issueTokens(user.id as string, user.email, user.name);
  }

  async refresh(incomingRefreshToken: string): Promise<AuthResult> {
    // Decode the access token inside the refresh token payload isn't needed —
    // the refresh token itself is opaque. We find the user by hashing the token
    // and looking it up in DB.
    const hash = hashRefreshToken(incomingRefreshToken);

    // We need to find a user whose refreshTokenHash matches
    const user = await userRepo.findByRefreshTokenHash(hash);
    if (!user) throw new AppError('Invalid or expired refresh token', 401);

    // Rotate: invalidate old, issue new pair
    return this._issueTokens(user.id as string, user.email, user.name);
  }

  async logout(userId: string): Promise<void> {
    // Invalidate refresh token on server side
    await userRepo.setRefreshTokenHash(userId, null);
  }

  private async _issueTokens(
    userId: string,
    email: string,
    name: string
  ): Promise<AuthResult> {
    const accessToken = generateAccessToken(userId, email);
    const refreshToken = generateRefreshToken();
    const hash = hashRefreshToken(refreshToken);
    await userRepo.setRefreshTokenHash(userId, hash);

    return { accessToken, refreshToken, user: { id: userId, name, email } };
  }
}
