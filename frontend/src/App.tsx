import { lazy, Suspense } from 'react';
import { IonApp, IonRouterOutlet, IonSpinner, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Redirect, Route } from 'react-router-dom';
import { AppShell } from '@/app/AppShell';
import { RequireAuth } from '@/app/RequireAuth';
import { ROUTES } from '@/app/routes';
import { useColorScheme } from '@/theme/useColorScheme';

const LandingView = lazy(() =>
  import('@/features/landing/views/LandingView').then((m) => ({ default: m.LandingView })),
);
const SignInView = lazy(() =>
  import('@/features/auth/views/SignInView').then((m) => ({ default: m.SignInView })),
);

setupIonicReact({ mode: 'md' });

function RouteFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <IonSpinner name="crescent" />
    </div>
  );
}

export default function App() {
  useColorScheme();

  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          <Suspense fallback={<RouteFallback />}>
            <Route exact path={ROUTES.landing} component={LandingView} />
            <Route exact path={ROUTES.signIn} component={SignInView} />
            <Route path="/app">
              <RequireAuth>
                <AppShell />
              </RequireAuth>
            </Route>
            <Route path="*">
              <Redirect to={ROUTES.landing} />
            </Route>
          </Suspense>
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
}
