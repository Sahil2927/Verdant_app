import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { InitialsAvatar } from '@/components/primitives/InitialsAvatar';
import { ROUTES } from '@/app/routes';
import { useAuthStore } from '@/stores/auth.store';

export function ProfileView() {
  const user = useAuthStore((s) => s.session?.user);

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref={ROUTES.dashboard} text="Back" />
          </IonButtons>
          <IonTitle>Profile</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <div className="flex flex-col items-center text-center py-6">
          <InitialsAvatar name={user?.name ?? 'Guest'} src={user?.profileImageUrl} size={88} />
          <h1 className="text-xl font-bold mt-3">{user?.name}</h1>
          <p className="text-sm" style={{ color: 'var(--verdant-muted)' }}>
            {user?.email}
          </p>
        </div>

        <IonList inset>
          <IonItem>
            <IonLabel>Climate zone</IonLabel>
            <IonNote slot="end">{user?.climateZone ?? '—'}</IonNote>
          </IonItem>
          <IonItem>
            <IonLabel>Region</IonLabel>
            <IonNote slot="end">{user?.regionGeohash ?? '—'}</IonNote>
          </IonItem>
        </IonList>
      </IonContent>
    </IonPage>
  );
}
