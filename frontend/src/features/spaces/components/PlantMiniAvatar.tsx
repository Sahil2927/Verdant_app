import { InitialsAvatar } from '@/components/primitives/InitialsAvatar';
import type { Plant, PlantHealth } from '@/models';

const healthColor: Record<PlantHealth, string> = {
  thriving: '#6CC08B',
  healthy: '#A7D7C5',
  'needs-attention': '#F6D7A7',
  critical: '#E89B9B',
};

interface PlantMiniAvatarProps {
  plant: Plant;
}

/** Compact plant avatar with a health-status ring, used in the allocation strip. */
export function PlantMiniAvatar({ plant }: PlantMiniAvatarProps) {
  return (
    <div className="flex flex-col items-center gap-1 shrink-0 w-14">
      <div
        className="rounded-full p-0.5"
        style={{ border: `2px solid ${healthColor[plant.health]}` }}
      >
        <InitialsAvatar name={plant.name} src={plant.imageUrl} size={40} />
      </div>
      <span className="text-[10px] truncate w-full text-center" style={{ color: 'var(--verdant-muted)' }}>
        {plant.name}
      </span>
    </div>
  );
}
