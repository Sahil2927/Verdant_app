import type { SpaceDimensions } from '@/models';

/**
 * Computes container volume in litres from centimetre dimensions.
 * 1 litre = 1000 cm³. Height defaults to 0 when not provided (planar area).
 */
export function calculateVolumeLiters(d: SpaceDimensions): number {
  const height = d.height ?? 0;
  const cubicCm = d.length * d.width * height;
  return Math.round((cubicCm / 1000) * 10) / 10;
}
