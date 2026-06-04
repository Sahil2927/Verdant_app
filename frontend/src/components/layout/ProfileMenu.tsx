import { IonContent, IonIcon, IonItem, IonLabel, IonList, IonNote } from '@ionic/react';
import { logOutOutline, personOutline, settingsOutline } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { useAuthStore } from '@/stores/auth.store';
import { authService } from '@/services/auth.service';

interface ProfileMenuProps {
  onDismiss: () => void;
}

/** Popover content: Profile / Settings / Logout + climate metadata. */
export function ProfileMenu({ onDismiss }: ProfileMenuProps) {
  const history = useHistory();
  const user = useAuthStore((s) => s.session?.user);
  const clearSession = useAuthStore((s) => s.clearSession);

  const go = (path: string) => {
    onDismiss();
    history.push(path);
  };

  const logout = async () => {
    onDismiss();
    await authService.logout();
    clearSession();
    history.replace(ROUTES.landing);
  };

  return (
    <IonContent class="ion-padding-vertical">
      <div className="px-4 py-3">
        <p className="font-semibold text-sm">{user?.name ?? 'Guest'}</p>
        <IonNote className="text-xs">{user?.email}</IonNote>
        {user?.climateZone && (
          <p className="text-xs mt-1" style={{ color: 'var(--verdant-muted)' }}>
            Climate zone {user.climateZone}
          </p>
        )}
      </div>
      <IonList lines="none">
        <IonItem button detail={false} onClick={() => go(ROUTES.profile)}>
          <IonIcon icon={personOutline} slot="start" />
          <IonLabel>Profile</IonLabel>
        </IonItem>
        <IonItem button detail={false} onClick={() => go(ROUTES.settings)}>
          <IonIcon icon={settingsOutline} slot="start" />
          <IonLabel>Settings</IonLabel>
        </IonItem>
        <IonItem button detail={false} onClick={logout}>
          <IonIcon icon={logOutOutline} slot="start" color="danger" />
          <IonLabel color="danger">Logout</IonLabel>
        </IonItem>
      </IonList>
    </IonContent>
  );
}
