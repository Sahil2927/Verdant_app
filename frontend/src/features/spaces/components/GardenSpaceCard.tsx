import { IonCardTitle } from '@ionic/react';
import { AppCard } from '@/components/primitives/AppCard';
import { MicroBadge } from '@/components/primitives/MicroBadge';
import { AlertBanner } from '@/components/feedback/AlertBanner';
import { formatDimensions } from '@/lib/format';
import { formatRegionBadge } from '@/lib/geohash';
import type { Space } from '@/models';
import { PlantMiniAvatar } from './PlantMiniAvatar';

interface GardenSpaceCardProps {
  space: Space;
  onClick?: () => void;
}

export function GardenSpaceCard({ space, onClick }: GardenSpaceCardProps) {
  const region = formatRegionBadge(space.regionGeohash);

  return (
    <AppCard onClick={onClick}>
      <AppCard.Media src={space.primaryPhotoUrl} alt={`${space.name} reference photo`} />
      <AppCard.Header>
        <div className="flex justify-between items-center gap-2">
          <IonCardTitle className="text-xl font-semibold">{space.name}</IonCardTitle>
          {space.climateZone && (
            <MicroBadge variant="secondary">{space.climateZone}</MicroBadge>
          )}
        </div>
        <div className="flex gap-2 mt-2 flex-wrap">
          <MicroBadge mono>
            {formatDimensions(space.dimensions.length, space.dimensions.width)}
          </MicroBadge>
          <MicroBadge>{space.calculatedVolumeLiters}L Total Vol</MicroBadge>
          <MicroBadge variant="warning">{space.estimatedLightExposure}</MicroBadge>
          {region && <MicroBadge mono>{region}</MicroBadge>}
        </div>
      </AppCard.Header>
      <AppCard.Body>
        {space.regionalAlerts && (
          <AlertBanner message={`Regional outbreak: ${space.regionalAlerts.pestTag}`} />
        )}
        <h4
          className="text-xs uppercase tracking-wider font-bold mb-2"
          style={{ color: 'var(--verdant-muted)' }}
        >
          Allocated Cultivars
        </h4>
        {space.activePlants.length > 0 ? (
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {space.activePlants.map((plant) => (
              <PlantMiniAvatar key={plant.id} plant={plant} />
            ))}
          </div>
        ) : (
          <p className="text-xs" style={{ color: 'var(--verdant-muted)' }}>
            No plants allocated yet.
          </p>
        )}
      </AppCard.Body>
    </AppCard>
  );
}
