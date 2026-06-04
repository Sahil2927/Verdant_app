import { IonIcon } from '@ionic/react';
import { sparklesOutline } from 'ionicons/icons';

interface SparkleProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

/** AI accent mark used by the Ask-Verdant section. */
export function Sparkle({ size = 20, animated = true, className }: SparkleProps) {
  return (
    <IonIcon
      icon={sparklesOutline}
      className={`${animated ? 'verdant-sparkle' : ''} ${className ?? ''}`}
      style={{ fontSize: size, color: 'var(--ion-color-ai)' }}
    />
  );
}
