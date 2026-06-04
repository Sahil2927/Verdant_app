import type { ComponentProps, ReactNode } from 'react';
import { IonButton, IonIcon, IonSpinner } from '@ionic/react';

type IonButtonProps = ComponentProps<typeof IonButton>;

export type AppButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type AppButtonSize = 'sm' | 'md' | 'lg';

interface AppButtonProps {
  variant?: AppButtonVariant;
  size?: AppButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  iconStart?: string;
  iconEnd?: string;
  children?: ReactNode;
  onClick?: IonButtonProps['onClick'];
  disabled?: boolean;
  routerLink?: string;
  type?: 'button' | 'submit';
  className?: string;
}

const variantMap: Record<AppButtonVariant, Partial<IonButtonProps>> = {
  primary: { color: 'primary', fill: 'solid' },
  secondary: { color: 'secondary', fill: 'solid' },
  ghost: { color: 'primary', fill: 'clear' },
  danger: { color: 'danger', fill: 'solid' },
};

const sizeMap: Record<AppButtonSize, IonButtonProps['size']> = {
  sm: 'small',
  md: 'default',
  lg: 'large',
};

/** Single source of truth for every call-to-action in the app. */
export function AppButton({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  iconStart,
  iconEnd,
  children,
  onClick,
  disabled,
  routerLink,
  type = 'button',
  className,
}: AppButtonProps) {
  const variantProps = variantMap[variant];
  return (
    <IonButton
      {...variantProps}
      size={sizeMap[size]}
      expand={fullWidth ? 'block' : undefined}
      onClick={onClick}
      disabled={disabled || loading}
      routerLink={routerLink}
      type={type}
      className={className}
      style={{ '--border-radius': '0.75rem', textTransform: 'none' } as React.CSSProperties}
    >
      {loading ? (
        <IonSpinner name="crescent" slot="start" />
      ) : (
        iconStart && <IonIcon icon={iconStart} slot="start" />
      )}
      {children}
      {!loading && iconEnd && <IonIcon icon={iconEnd} slot="end" />}
    </IonButton>
  );
}
