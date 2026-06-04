import { IonIcon } from '@ionic/react';
import { leafOutline } from 'ionicons/icons';
import { AppButton } from '@/components/primitives/AppButton';

interface EmptyStateProps {
  icon?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaIcon?: string;
  onCta?: () => void;
}

/** Reused across all "No X yet" screens (spaces, posts, listings). */
export function EmptyState({
  icon = leafOutline,
  title,
  subtitle,
  ctaLabel,
  ctaIcon,
  onCta,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-8 py-16">
      <div
        className="flex items-center justify-center w-20 h-20 rounded-2xl mb-5"
        style={{ background: 'var(--ion-color-secondary)' }}
      >
        <IonIcon icon={icon} style={{ fontSize: 36, color: 'var(--ion-color-primary-contrast)' }} />
      </div>
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      {subtitle && (
        <p className="text-sm max-w-xs mb-6" style={{ color: 'var(--verdant-muted)' }}>
          {subtitle}
        </p>
      )}
      {ctaLabel && onCta && (
        <AppButton iconStart={ctaIcon} onClick={onCta}>
          {ctaLabel}
        </AppButton>
      )}
    </div>
  );
}
