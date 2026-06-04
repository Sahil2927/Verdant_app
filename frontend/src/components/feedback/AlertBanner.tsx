import { IonIcon } from '@ionic/react';
import { warningOutline } from 'ionicons/icons';

interface AlertBannerProps {
  message: string;
  icon?: string;
  className?: string;
}

/** High-visibility regional pest/disease banner. */
export function AlertBanner({ message, icon = warningOutline, className }: AlertBannerProps) {
  return (
    <div
      role="alert"
      className={`flex items-center gap-2 p-2 rounded-lg text-xs mb-3 ${className ?? ''}`}
      style={{
        background: 'var(--ion-color-warning)',
        color: 'var(--ion-color-warning-contrast)',
      }}
    >
      <IonIcon icon={icon} style={{ fontSize: 16 }} />
      <span className="font-medium">{message}</span>
    </div>
  );
}
