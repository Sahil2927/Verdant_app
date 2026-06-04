import type { ReactNode } from 'react';
import { IonContent, IonPage } from '@ionic/react';
import { GlobalHeader } from './GlobalHeader';

interface PageLayoutProps {
  title?: string;
  showHeader?: boolean;
  children: ReactNode;
  /** Adds bottom padding so content clears the tab bar + FAB. */
  padForTabs?: boolean;
}

/** Standard authenticated page: GlobalHeader + scrollable IonContent. */
export function PageLayout({
  title,
  showHeader = true,
  children,
  padForTabs = true,
}: PageLayoutProps) {
  return (
    <IonPage>
      {showHeader && <GlobalHeader title={title} />}
      <IonContent scrollEvents className="ion-padding">
        <div className={padForTabs ? 'pb-24' : ''}>{children}</div>
      </IonContent>
    </IonPage>
  );
}
