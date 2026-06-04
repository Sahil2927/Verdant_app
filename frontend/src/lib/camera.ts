import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export interface CapturedPhoto {
  webPath: string;
  format: string;
}

/**
 * Captures a single photo with the device camera.
 *
 * NOTE: @capacitor/camera v8.1+ deprecated `getPhoto`/`pickImages` in favour of
 * `takePhoto` / `chooseFromGallery`. We use `getPhoto` here because the pinned
 * Capacitor v7 line still ships it as the stable API; when upgrading the plugin
 * to v8.1+, swap to `Camera.takePhoto()` / `Camera.chooseFromGallery({...})`.
 */
export async function captureSinglePhoto(): Promise<CapturedPhoto | null> {
  const photo = await Camera.getPhoto({
    quality: 90,
    resultType: CameraResultType.Uri,
    source: CameraSource.Camera,
  });
  if (!photo.webPath) return null;
  return { webPath: photo.webPath, format: photo.format };
}

/**
 * Picks multiple existing photos (3–5 overlapping exposures) from the gallery.
 */
export async function pickMultiplePhotos(limit = 5): Promise<CapturedPhoto[]> {
  const result = await Camera.pickImages({ quality: 90, limit });
  return result.photos
    .filter((p) => Boolean(p.webPath))
    .map((p) => ({ webPath: p.webPath, format: p.format }));
}
