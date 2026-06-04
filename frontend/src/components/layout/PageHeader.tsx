import type { ReactNode } from 'react';
import { AppButton } from '@/components/primitives/AppButton';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionIcon?: string;
  onAction?: () => void;
  /** Optional trailing slot when the default action button is not enough. */
  trailing?: ReactNode;
}

/** Page title row with an optional primary action (matches mockup header CTAs). */
export function PageHeader({
  title,
  subtitle,
  actionLabel,
  actionIcon,
  onAction,
  trailing,
}: PageHeaderProps) {
  const showAction = Boolean(trailing ?? (actionLabel && onAction));

  return (
    <div className="flex items-start justify-between gap-3 mb-5">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold">{title}</h1>
        {subtitle && (
          <p className="text-sm mt-0.5" style={{ color: 'var(--verdant-muted)' }}>
            {subtitle}
          </p>
        )}
      </div>
      {showAction && (
        <div className="shrink-0 pt-1">
          {trailing ?? (
            <AppButton size="sm" iconStart={actionIcon} onClick={onAction}>
              {actionLabel}
            </AppButton>
          )}
        </div>
      )}
    </div>
  );
}
