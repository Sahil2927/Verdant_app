import { useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonHeader,
  IonPopover,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { InitialsAvatar } from '@/components/primitives/InitialsAvatar';
import { useAuthStore } from '@/stores/auth.store';
import { ProfileMenu } from './ProfileMenu';

interface GlobalHeaderProps {
  title?: string;
}

/** Top toolbar with branding + profile anchor that opens the profile popover. */
export function GlobalHeader({ title = 'Verdant' }: GlobalHeaderProps) {
  const user = useAuthStore((s) => s.session?.user);
  const [open, setOpen] = useState(false);

  return (
    <IonHeader className="ion-no-border">
      <IonToolbar>
        <IonTitle className="font-bold text-lg">{title}</IonTitle>
        <IonButtons slot="end">
          <IonButton id="profile-popover-trigger" onClick={() => setOpen(true)}>
            <InitialsAvatar name={user?.name ?? 'Guest'} src={user?.profileImageUrl} size={32} />
          </IonButton>
        </IonButtons>
        <IonPopover
          trigger="profile-popover-trigger"
          isOpen={open}
          onDidDismiss={() => setOpen(false)}
          showBackdrop
          side="bottom"
          alignment="end"
        >
          <ProfileMenu onDismiss={() => setOpen(false)} />
        </IonPopover>
      </IonToolbar>
    </IonHeader>
  );
}
