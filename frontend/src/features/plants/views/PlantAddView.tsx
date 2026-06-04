import { useState } from 'react';
import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { leafOutline } from 'ionicons/icons';
import { AppButton } from '@/components/primitives/AppButton';
import { Skeleton } from '@/components/primitives/Skeleton';
import { ROUTES } from '@/app/routes';
import { useSpaces } from '@/features/spaces/hooks/useSpaces';
import type { CatalogPlant } from '@/models';
import { useCatalogSearch } from '../hooks/useCatalogSearch';

export function PlantAddView() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<CatalogPlant | null>(null);
  const [spaceId, setSpaceId] = useState<string | undefined>();

  const { data: results, isLoading } = useCatalogSearch(query);
  const { data: spaces } = useSpaces();

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref={ROUTES.dashboard} text="Back" />
          </IonButtons>
          <IonTitle>Add Plant</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h1 className="text-xl font-bold mb-1">Catalog match</h1>
        <p className="text-sm mb-3" style={{ color: 'var(--verdant-muted)' }}>
          Search a cultivar and allocate it to a container.
        </p>

        <IonSearchbar
          value={query}
          placeholder="Search plants…"
          onIonInput={(e) => setQuery(e.detail.value ?? '')}
          className="px-0"
        />

        {isLoading && (
          <div className="flex flex-col gap-2 mt-2">
            <Skeleton height="3rem" />
            <Skeleton height="3rem" />
          </div>
        )}

        {!isLoading && results && (
          <IonList>
            {results.map((plant) => (
              <IonItem
                key={plant.id}
                button
                detail={false}
                onClick={() => setSelected(plant)}
                color={selected?.id === plant.id ? 'light' : undefined}
              >
                <IonIcon icon={leafOutline} slot="start" color="primary" />
                <IonLabel>
                  <h3 className="font-semibold">{plant.commonName}</h3>
                  <p className="text-xs italic">{plant.scientificName}</p>
                  <p className="text-xs" style={{ color: 'var(--verdant-muted)' }}>
                    {plant.recommendedLightExposure} · water every {plant.waterFrequencyDays}d
                  </p>
                </IonLabel>
              </IonItem>
            ))}
          </IonList>
        )}

        {selected && (
          <div className="mt-6 flex flex-col gap-3">
            <IonText>
              <h2 className="font-semibold">
                Allocate <span style={{ color: 'var(--ion-color-primary)' }}>{selected.commonName}</span>
              </h2>
            </IonText>
            <IonItem
              lines="none"
              className="rounded-xl"
              style={{ '--background': 'var(--verdant-surface)' } as React.CSSProperties}
            >
              <IonLabel position="stacked">Target space</IonLabel>
              <IonSelect
                value={spaceId}
                placeholder="Choose a garden space"
                interface="popover"
                onIonChange={(e) => setSpaceId(e.detail.value)}
              >
                {(spaces ?? []).map((space) => (
                  <IonSelectOption key={space.id} value={space.id}>
                    {space.name}
                  </IonSelectOption>
                ))}
              </IonSelect>
            </IonItem>
            <AppButton fullWidth disabled={!spaceId}>
              Add to Space
            </AppButton>
            <p className="text-xs text-center" style={{ color: 'var(--verdant-muted)' }}>
              Allocation persists to the mock service in this iteration.
            </p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
}
