import type { Session } from '@/models';
import { delay } from './http/client';
import { mockUser } from './mock/db';

export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Mock authentication. Accepts any credentials and returns a fake session.
 * Swap the body for a real `httpClient.post('/auth/login', creds)` later.
 */
export const authService = {
  login(creds: LoginCredentials): Promise<Session> {
    return delay({
      token: 'mock-jwt-token',
      user: { ...mockUser, email: creds.email || mockUser.email },
    });
  },
  logout(): Promise<void> {
    return delay(undefined);
  },
};
