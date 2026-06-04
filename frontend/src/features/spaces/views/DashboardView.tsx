import { useHistory } from 'react-router-dom';
import { addOutline } from 'ionicons/icons';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Skeleton } from '@/components/primitives/Skeleton';
import { AskVerdantCard } from '@/features/assistant/components/AskVerdantCard';
import { ROUTES } from '@/app/routes';
import { useSpaces } from '../hooks/useSpaces';
import { GardenSpaceCard } from '../components/GardenSpaceCard';

export function DashboardView() {
  const history = useHistory();
  const { data: spaces, isLoading } = useSpaces();

  return (
    <PageLayout title="Verdant">
      <PageHeader
        title="My Garden Spaces"
        subtitle="Manage your growing environments"
        actionLabel="New Space"
        actionIcon={addOutline}
        onAction={() => history.push(ROUTES.spaceCreate)}
      />

      <AskVerdantCard />

      {isLoading && (
        <div className="grid gap-4">
          <Skeleton height="16rem" />
          <Skeleton height="16rem" />
        </div>
      )}

      {!isLoading && spaces && spaces.length === 0 && (
        <EmptyState
          title="No garden spaces yet"
          subtitle="Create your first garden space to start tracking your plants and growing conditions."
          ctaLabel="Create Garden Space"
          ctaIcon={addOutline}
          onCta={() => history.push(ROUTES.spaceCreate)}
        />
      )}

      {!isLoading && spaces && spaces.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {spaces.map((space) => (
            <GardenSpaceCard key={space.id} space={space} />
          ))}
        </div>
      )}
    </PageLayout>
  );
}
