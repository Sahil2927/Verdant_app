import { useState } from 'react';
import { IonToast } from '@ionic/react';
import { addOutline } from 'ionicons/icons';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Skeleton } from '@/components/primitives/Skeleton';
import type { ListingCategory } from '@/models';
import { useListings } from '../hooks/useListings';
import { CategoryChips } from '../components/CategoryChips';
import { ListingCard } from '../components/ListingCard';

export function MarketplaceView() {
  const [category, setCategory] = useState<ListingCategory | undefined>();
  const [toastOpen, setToastOpen] = useState(false);
  const { data: listings, isLoading } = useListings(category);

  const listItem = () => setToastOpen(true);

  return (
    <PageLayout title="Marketplace">
      <PageHeader
        title="Marketplace"
        subtitle="Local botanical, soil & nutrient exchange"
        actionLabel="List Item"
        actionIcon={addOutline}
        onAction={listItem}
      />

      <CategoryChips selected={category} onSelect={setCategory} />

      {isLoading && (
        <div className="grid grid-cols-2 gap-3">
          <Skeleton height="11rem" />
          <Skeleton height="11rem" />
        </div>
      )}

      {!isLoading && listings && listings.length === 0 && (
        <EmptyState
          title="No listings yet"
          subtitle="Be the first to list seeds, soil, tools, or plants in your community."
          ctaLabel="List Item"
          ctaIcon={addOutline}
          onCta={listItem}
        />
      )}

      {!isLoading && listings && listings.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}

      <IonToast
        isOpen={toastOpen}
        message="List Item is coming soon."
        duration={2200}
        onDidDismiss={() => setToastOpen(false)}
      />
    </PageLayout>
  );
}
