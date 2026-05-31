import { User, IUserDocument } from '../models/User';

export class UserRepository {
  async findByEmail(email: string): Promise<IUserDocument | null> {
    return User.findOne({ email }).select('+password');
  }

  async findById(id: string): Promise<IUserDocument | null> {
    return User.findById(id);
  }

  async findByRefreshTokenHash(hash: string): Promise<IUserDocument | null> {
    return User.findOne({ refreshTokenHash: hash }).select('+refreshTokenHash');
  }

  async create(data: { name: string; email: string; password: string }): Promise<IUserDocument> {
    return new User(data).save();
  }

  async emailExists(email: string): Promise<boolean> {
    return (await User.countDocuments({ email })) > 0;
  }

  async setRefreshTokenHash(userId: string, hash: string | null): Promise<void> {
    await User.findByIdAndUpdate(userId, { refreshTokenHash: hash ?? undefined });
  }
}
