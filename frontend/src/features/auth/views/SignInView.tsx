import { useState } from 'react';
import {
  IonContent,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonPage,
} from '@ionic/react';
import { leafOutline } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { AppButton } from '@/components/primitives/AppButton';
import { ROUTES } from '@/app/routes';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/stores/auth.store';

export function SignInView() {
  const history = useHistory();
  const setSession = useAuthStore((s) => s.setSession);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const signIn = async () => {
    setLoading(true);
    try {
      const session = await authService.login({ email, password });
      setSession(session);
      history.replace(ROUTES.dashboard);
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent className="ion-padding">
        <div className="max-w-sm mx-auto flex flex-col justify-center min-h-full">
          <div className="text-center mb-8">
            <span
              className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-3"
              style={{ background: 'var(--ion-color-primary)', color: 'var(--ion-color-primary-contrast)' }}
            >
              <IonIcon icon={leafOutline} style={{ fontSize: 28 }} />
            </span>
            <h1 className="text-2xl font-bold">Welcome to Verdant</h1>
            <p className="text-sm" style={{ color: 'var(--verdant-muted)' }}>
              Sign in to manage your garden spaces
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <IonItem
              lines="none"
              className="rounded-xl"
              style={{ '--background': 'var(--verdant-surface)' } as React.CSSProperties}
            >
              <IonLabel position="stacked">Email</IonLabel>
              <IonInput
                type="email"
                value={email}
                placeholder="you@example.com"
                onIonInput={(e) => setEmail(e.detail.value ?? '')}
              />
            </IonItem>
            <IonItem
              lines="none"
              className="rounded-xl"
              style={{ '--background': 'var(--verdant-surface)' } as React.CSSProperties}
            >
              <IonLabel position="stacked">Password</IonLabel>
              <IonInput
                type="password"
                value={password}
                placeholder="••••••••"
                onIonInput={(e) => setPassword(e.detail.value ?? '')}
              />
            </IonItem>

            <AppButton fullWidth loading={loading} onClick={signIn}>
              Sign in
            </AppButton>
            <p className="text-xs text-center" style={{ color: 'var(--verdant-muted)' }}>
              Mock auth — any credentials work in this iteration.
            </p>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
}
