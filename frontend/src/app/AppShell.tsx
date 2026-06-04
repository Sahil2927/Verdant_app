import { lazy, Suspense } from 'react';
import { IonRouterOutlet, IonSpinner, IonTabs } from '@ionic/react';
import { Redirect, Route } from 'react-router-dom';
import { GlobalFooterNavBar } from '@/components/layout/GlobalFooterNavBar';
import { GlobalFab } from '@/components/layout/GlobalFab';
import { ROUTES } from './routes';

const DashboardView = lazy(() =>
  import('@/features/spaces/views/DashboardView').then((m) => ({ default: m.DashboardView })),
);
const SpaceCreationView = lazy(() =>
  import('@/features/spaces/views/SpaceCreationView').then((m) => ({ default: m.SpaceCreationView })),
);
const CommunityView = lazy(() =>
  import('@/features/community/views/CommunityView').then((m) => ({ default: m.CommunityView })),
);
const MarketplaceView = lazy(() =>
  import('@/features/marketplace/views/MarketplaceView').then((m) => ({ default: m.MarketplaceView })),
);
const PlantAddView = lazy(() =>
  import('@/features/plants/views/PlantAddView').then((m) => ({ default: m.PlantAddView })),
);
const SettingsView = lazy(() =>
  import('@/features/settings/views/SettingsView').then((m) => ({ default: m.SettingsView })),
);
const ProfileView = lazy(() =>
  import('@/features/settings/views/ProfileView').then((m) => ({ default: m.ProfileView })),
);

function RouteFallback() {
  return (
    <div className="flex items-center justify-center py-24">
      <IonSpinner name="crescent" />
    </div>
  );
}

/** Authenticated, tabbed application shell with lazy-loaded feature routes. */
export function AppShell() {
  return (
    <>
      <IonTabs>
        <IonRouterOutlet>
          <Suspense fallback={<RouteFallback />}>
            <Route exact path={ROUTES.dashboard} component={DashboardView} />
            <Route exact path={ROUTES.community} component={CommunityView} />
            <Route exact path={ROUTES.marketplace} component={MarketplaceView} />
            <Route exact path={ROUTES.spaceCreate} component={SpaceCreationView} />
            <Route exact path={ROUTES.plantAdd} component={PlantAddView} />
            <Route exact path={ROUTES.settings} component={SettingsView} />
            <Route exact path={ROUTES.profile} component={ProfileView} />
            <Route exact path="/app">
              <Redirect to={ROUTES.dashboard} />
            </Route>
          </Suspense>
        </IonRouterOutlet>
        <GlobalFooterNavBar />
      </IonTabs>
      <GlobalFab />
    </>
  );
}
