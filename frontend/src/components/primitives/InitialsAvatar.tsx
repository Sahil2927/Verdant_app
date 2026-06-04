import { useEffect, useRef } from 'react';
import { IonAvatar } from '@ionic/react';
import { initialsFromName } from '@/lib/format';
import { palette } from '@/theme/palettes';

interface InitialsAvatarProps {
  name: string;
  src?: string;
  size?: number;
  className?: string;
}

/** Renders the profile image, falling back to a canvas-drawn initials tile. */
export function InitialsAvatar({ name, src, size = 32, className }: InitialsAvatarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (src) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    ctx.fillStyle = palette.light.secondary;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = palette.light.text;
    ctx.font = `600 ${Math.round(size * 0.4)}px Inter, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initialsFromName(name), size / 2, size / 2 + 1);
  }, [name, src, size]);

  return (
    <IonAvatar
      className={`border border-solid border-brand ${className ?? ''}`}
      style={{ width: size, height: size }}
    >
      {src ? (
        <img src={src} alt={name} />
      ) : (
        <canvas
          ref={canvasRef}
          style={{ width: size, height: size }}
          aria-label={name}
        />
      )}
    </IonAvatar>
  );
}
