import { IonIcon, IonLabel, IonTabBar, IonTabButton } from '@ionic/react';
import { leafOutline, peopleOutline, storefrontOutline } from 'ionicons/icons';
import { ROUTES } from '@/app/routes';

/**
 * Three primary tabs. Must be rendered as a direct child of IonTabs.
 * The disabled spacer button preserves the centered FAB geometry.
 */
export function GlobalFooterNavBar() {
  return (
    <IonTabBar slot="bottom" style={{ borderTop: '1px solid var(--verdant-border)' }}>
      <IonTabButton tab="community" href={ROUTES.community}>
        <IonIcon icon={peopleOutline} />
        <IonLabel>Community</IonLabel>
      </IonTabButton>
      <IonTabButton tab="marketplace" href={ROUTES.marketplace}>
        <IonIcon icon={storefrontOutline} />
        <IonLabel>Marketplace</IonLabel>
      </IonTabButton>
      <IonTabButton tab="fab-spacer" disabled>
        <span aria-hidden="true" />
      </IonTabButton>
      <IonTabButton tab="dashboard" href={ROUTES.dashboard}>
        <IonIcon icon={leafOutline} />
        <IonLabel>My Spaces</IonLabel>
      </IonTabButton>
    </IonTabBar>
  );
}
