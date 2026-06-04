import type { ReactNode } from 'react';
import { IonBadge } from '@ionic/react';

export type MicroBadgeVariant = 'mono' | 'light' | 'warning' | 'accent' | 'secondary';

interface MicroBadgeProps {
  variant?: MicroBadgeVariant;
  mono?: boolean;
  children: ReactNode;
  className?: string;
}

const colorMap: Record<MicroBadgeVariant, string> = {
  mono: 'light',
  light: 'light',
  warning: 'warning',
  accent: 'ai',
  secondary: 'secondary',
};

/** Compact chip for dimensions / volume / light-exposure metadata. */
export function MicroBadge({
  variant = 'light',
  mono = false,
  children,
  className,
}: MicroBadgeProps) {
  return (
    <IonBadge
      color={colorMap[variant]}
      className={`text-xs font-medium rounded-md px-2 py-1 ${
        mono ? 'font-mono' : ''
      } ${className ?? ''}`}
    >
      {children}
    </IonBadge>
  );
}
