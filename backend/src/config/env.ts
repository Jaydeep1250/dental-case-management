import dotenv from 'dotenv';
dotenv.config();

export const env = {
  PORT: parseInt(process.env.PORT || '5000', 10),
  MONGODB_URI: process.env.MONGODB_URI || '',
  JWT_SECRET: process.env.JWT_SECRET || '',
  // Access token short-lived — default 15 minutes
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '15m',
  NODE_ENV: process.env.NODE_ENV || 'development',
} as const;

const required = ['MONGODB_URI', 'JWT_SECRET'] as const;
for (const key of required) {
  if (!env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}
