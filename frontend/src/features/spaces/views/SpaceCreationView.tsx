import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonPage,
  IonProgressBar,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { Controller, useForm } from 'react-hook-form';
import { cameraOutline, imagesOutline } from 'ionicons/icons';
import { IonIcon } from '@ionic/react';
import { AppButton } from '@/components/primitives/AppButton';
import { NumberField } from '@/components/primitives/NumberField';
import { ROUTES } from '@/app/routes';
import { captureSinglePhoto, pickMultiplePhotos } from '@/lib/camera';
import type { LightExposure } from '@/models';
import {
  MAX_PHOTOS,
  MIN_PHOTOS,
  useSpaceCreation,
} from '../workflow/spaceCreation.machine';
import {
  spaceFormResolver,
  type SpaceFormValues,
} from '../workflow/spaceForm.schema';

const LIGHT_OPTIONS: LightExposure[] = [
  'Full Sun',
  'Partial Sun',
  'Partial Shade',
  'Full Shade',
];

const TIPS = [
  'Tip: south-facing spaces get the most light in the northern hemisphere.',
  'Tip: group plants with similar watering needs together.',
  'Tip: terracotta dries faster than glazed pots.',
];

export function SpaceCreationView() {
  const workflow = useSpaceCreation();
  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<SpaceFormValues>({
    resolver: spaceFormResolver,
    defaultValues: {
      name: '',
      estimatedLightExposure: 'Full Sun',
      climateZone: '',
      primaryPhotoUrl: '',
      notes: '',
    },
  });

  const onFormSubmit = handleSubmit(() => workflow.goToCapture());

  const submitAll = () => {
    const v = getValues();
    workflow.runUploadAndAnalysis({
      name: v.name,
      dimensions: { length: v.length, width: v.width, height: v.height },
      estimatedLightExposure: v.estimatedLightExposure,
      climateZone: v.climateZone || undefined,
      primaryPhotoUrl: v.primaryPhotoUrl || undefined,
      notes: v.notes || undefined,
    });
  };

  const takePhoto = async () => {
    try {
      const photo = await captureSinglePhoto();
      if (photo) workflow.setPhotos([...workflow.photos, photo]);
    } catch {
      /* user cancelled or camera unavailable */
    }
  };

  const pickPhotos = async () => {
    try {
      const photos = await pickMultiplePhotos(MAX_PHOTOS);
      if (photos.length) workflow.setPhotos(photos);
    } catch {
      /* user cancelled */
    }
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref={ROUTES.dashboard} text="Back" />
          </IonButtons>
          <IonTitle>New Garden Space</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        {workflow.frame === 'form' && (
          <form onSubmit={onFormSubmit} className="flex flex-col gap-4 pb-8">
            <div>
              <h1 className="text-xl font-bold">Define a physical growing area</h1>
            </div>

            <Controller
              control={control}
              name="name"
              render={({ field }) => (
                <IonItem
                  lines="none"
                  className="rounded-xl"
                  style={{ '--background': 'var(--verdant-surface)' } as React.CSSProperties}
                >
                  <IonLabel position="stacked" className="font-semibold">
                    Space Name <span className="text-brand">*</span>
                  </IonLabel>
                  <IonInput
                    value={field.value}
                    placeholder="e.g. North Balcony, Raised Bed A"
                    onIonInput={(e) => field.onChange(e.detail.value ?? '')}
                  />
                </IonItem>
              )}
            />
            {errors.name && <p className="text-xs text-red-500 -mt-2">{errors.name.message}</p>}

            <div className="grid grid-cols-3 gap-2">
              <Controller
                control={control}
                name="length"
                render={({ field }) => (
                  <NumberField
                    label="Length (cm)"
                    required
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="300"
                    error={errors.length?.message}
                  />
                )}
              />
              <Controller
                control={control}
                name="width"
                render={({ field }) => (
                  <NumberField
                    label="Width (cm)"
                    required
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="150"
                    error={errors.width?.message}
                  />
                )}
              />
              <Controller
                control={control}
                name="height"
                render={({ field }) => (
                  <NumberField
                    label="Height (cm)"
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="60"
                  />
                )}
              />
            </div>

            <Controller
              control={control}
              name="estimatedLightExposure"
              render={({ field }) => (
                <IonItem
                  lines="none"
                  className="rounded-xl"
                  style={{ '--background': 'var(--verdant-surface)' } as React.CSSProperties}
                >
                  <IonLabel position="stacked" className="font-semibold">
                    Light Exposure <span className="text-brand">*</span>
                  </IonLabel>
                  <IonSelect
                    value={field.value}
                    interface="popover"
                    onIonChange={(e) => field.onChange(e.detail.value)}
                  >
                    {LIGHT_OPTIONS.map((opt) => (
                      <IonSelectOption key={opt} value={opt}>
                        {opt}
                      </IonSelectOption>
                    ))}
                  </IonSelect>
                </IonItem>
              )}
            />

            <Controller
              control={control}
              name="climateZone"
              render={({ field }) => (
                <IonItem
                  lines="none"
                  className="rounded-xl"
                  style={{ '--background': 'var(--verdant-surface)' } as React.CSSProperties}
                >
                  <IonLabel position="stacked" className="font-semibold">
                    Climate Zone
                  </IonLabel>
                  <IonInput
                    value={field.value}
                    placeholder="e.g. 9b, Tropical, Mediterranean"
                    onIonInput={(e) => field.onChange(e.detail.value ?? '')}
                  />
                </IonItem>
              )}
            />

            <Controller
              control={control}
              name="notes"
              render={({ field }) => (
                <IonItem
                  lines="none"
                  className="rounded-xl"
                  style={{ '--background': 'var(--verdant-surface)' } as React.CSSProperties}
                >
                  <IonLabel position="stacked" className="font-semibold">
                    Notes
                  </IonLabel>
                  <IonTextarea
                    value={field.value}
                    autoGrow
                    placeholder="Any additional details about this space…"
                    onIonInput={(e) => field.onChange(e.detail.value ?? '')}
                  />
                </IonItem>
              )}
            />

            <AppButton type="submit" fullWidth iconEnd={cameraOutline}>
              Next: Capture Photos
            </AppButton>
          </form>
        )}

        {workflow.frame === 'capture' && (
          <div className="flex flex-col gap-4">
            <h1 className="text-xl font-bold">Capture {MIN_PHOTOS}–{MAX_PHOTOS} overlapping photos</h1>
            <p className="text-sm" style={{ color: 'var(--verdant-muted)' }}>
              Multiple angles help calibrate the spatial dimensions of your space.
            </p>

            <div className="grid grid-cols-3 gap-2">
              {workflow.photos.map((photo, i) => (
                <img
                  key={i}
                  src={photo.webPath}
                  alt={`Exposure ${i + 1}`}
                  className="rounded-lg h-24 w-full object-cover"
                />
              ))}
            </div>

            <div className="flex gap-2">
              <AppButton variant="secondary" iconStart={cameraOutline} onClick={takePhoto}>
                Take Photo
              </AppButton>
              <AppButton variant="ghost" iconStart={imagesOutline} onClick={pickPhotos}>
                Pick from Gallery
              </AppButton>
            </div>

            <AppButton
              fullWidth
              disabled={workflow.photos.length < MIN_PHOTOS}
              onClick={submitAll}
            >
              {workflow.photos.length < MIN_PHOTOS
                ? `Add ${MIN_PHOTOS - workflow.photos.length} more`
                : 'Create Space'}
            </AppButton>
          </div>
        )}

        {workflow.frame === 'upload' && (
          <div className="flex flex-col items-center justify-center gap-4 py-24">
            <IonIcon icon={imagesOutline} style={{ fontSize: 48, color: 'var(--ion-color-primary)' }} />
            <h2 className="text-lg font-semibold">Uploading photos…</h2>
            <IonProgressBar value={workflow.uploadProgress / 100} className="w-full rounded-full" />
            <p className="text-sm" style={{ color: 'var(--verdant-muted)' }}>
              {workflow.uploadProgress}%
            </p>
          </div>
        )}

        {workflow.frame === 'analysis' && (
          <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
            <IonSpinner name="crescent" style={{ transform: 'scale(1.6)' }} />
            <h2 className="text-lg font-semibold">Analyzing your space…</h2>
            <p className="text-sm max-w-xs" style={{ color: 'var(--verdant-muted)' }}>
              {TIPS[Math.floor(Date.now() / 3000) % TIPS.length]}
            </p>
            <p className="text-xs" style={{ color: 'var(--verdant-muted)' }}>
              Status: {workflow.analysisStatus}
            </p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
}
