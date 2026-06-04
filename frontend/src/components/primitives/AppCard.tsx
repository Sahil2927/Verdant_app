import type { CSSProperties, ReactNode } from 'react';
import { IonCard, IonCardContent, IonCardHeader } from '@ionic/react';

interface AppCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

interface SlotProps {
  children: ReactNode;
  className?: string;
}

interface MediaProps {
  src?: string;
  alt?: string;
  className?: string;
  height?: string;
}

/** Composable card built on IonCard. Used by space/post/listing cards. */
export function AppCard({ children, className, onClick }: AppCardProps) {
  return (
    <IonCard
      onClick={onClick}
      className={`overflow-hidden rounded-2xl shadow-md m-0 ${className ?? ''}`}
      style={{ background: 'var(--ion-card-background)' }}
    >
      {children}
    </IonCard>
  );
}

function Media({ src, alt, className, height = '10rem' }: MediaProps) {
  const style: CSSProperties = src
    ? { backgroundImage: `url(${src})`, height }
    : { height };
  return (
    <div
      role={alt ? 'img' : undefined}
      aria-label={alt}
      className={`bg-cover bg-center bg-mint/40 ${className ?? ''}`}
      style={style}
    />
  );
}

function Header({ children, className }: SlotProps) {
  return <IonCardHeader className={className}>{children}</IonCardHeader>;
}

function Body({ children, className }: SlotProps) {
  return <IonCardContent className={className}>{children}</IonCardContent>;
}

function Footer({ children, className }: SlotProps) {
  return <div className={`px-4 pb-4 ${className ?? ''}`}>{children}</div>;
}

AppCard.Media = Media;
AppCard.Header = Header;
AppCard.Body = Body;
AppCard.Footer = Footer;
