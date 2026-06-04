import type { ReactNode } from 'react';
import { Redirect } from 'react-router-dom';
import { useAuthStore } from '@/stores/auth.store';
import { ROUTES } from './routes';

interface RequireAuthProps {
  children: ReactNode;
}

/** Gates the /app zone behind a (mock) session. */
export function RequireAuth({ children }: RequireAuthProps) {
  const session = useAuthStore((s) => s.session);
  if (!session) {
    return <Redirect to={ROUTES.signIn} />;
  }
  return <>{children}</>;
}
