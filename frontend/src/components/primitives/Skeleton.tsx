interface SkeletonProps {
  variant?: 'text' | 'rect' | 'circle';
  width?: string;
  height?: string;
  className?: string;
}

export function Skeleton({
  variant = 'rect',
  width = '100%',
  height = '1rem',
  className,
}: SkeletonProps) {
  const radius =
    variant === 'circle' ? '9999px' : variant === 'text' ? '0.375rem' : '0.75rem';
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse ${className ?? ''}`}
      style={{
        width,
        height: variant === 'circle' ? width : height,
        borderRadius: radius,
        background: 'var(--verdant-border)',
      }}
    />
  );
}

export function PostCardSkeleton() {
  return (
    <div className="rounded-2xl p-4 mb-3" style={{ background: 'var(--ion-card-background)' }}>
      <div className="flex items-center gap-3 mb-3">
        <Skeleton variant="circle" width="2.5rem" />
        <div className="flex-1">
          <Skeleton variant="text" width="40%" height="0.75rem" />
        </div>
      </div>
      <Skeleton variant="text" width="90%" className="mb-2" />
      <Skeleton variant="rect" height="9rem" />
    </div>
  );
}
