import { IonIcon } from '@ionic/react';
import { locationOutline } from 'ionicons/icons';
import { AppCard } from '@/components/primitives/AppCard';
import { MicroBadge } from '@/components/primitives/MicroBadge';
import { formatPrice } from '@/lib/format';
import type { Listing } from '@/models';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <AppCard>
      <AppCard.Media src={listing.imageUrl} alt={listing.title} height="7rem" />
      <AppCard.Body className="!p-3">
        <div className="flex items-start justify-between gap-2 mb-1">
          <p className="font-semibold text-sm leading-tight">{listing.title}</p>
          <MicroBadge variant="secondary">{listing.category}</MicroBadge>
        </div>
        <p className="font-bold text-base" style={{ color: 'var(--ion-color-primary)' }}>
          {formatPrice(listing.price, listing.currency)}
        </p>
        <div className="flex items-center gap-3 mt-1 text-xs" style={{ color: 'var(--verdant-muted)' }}>
          <span className="truncate">{listing.sellerName}</span>
          <span className="flex items-center gap-1 shrink-0">
            <IonIcon icon={locationOutline} /> {listing.distanceKm}km
          </span>
        </div>
      </AppCard.Body>
    </AppCard>
  );
}
