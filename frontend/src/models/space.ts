import type { Plant } from './plant';

export type LightExposure =
  | 'Full Sun'
  | 'Partial Sun'
  | 'Partial Shade'
  | 'Full Shade';

export interface SpaceDimensions {
  /** centimetres, integer */
  length: number;
  /** centimetres, integer */
  width: number;
  /** centimetres, integer (optional) */
  height?: number;
}

export interface RegionalAlert {
  pestTag: string;
  severity: 'low' | 'medium' | 'high';
}

export interface Space {
  id: string;
  name: string;
  dimensions: SpaceDimensions;
  calculatedVolumeLiters: number;
  estimatedLightExposure: LightExposure;
  climateZone?: string;
  regionGeohash?: string;
  primaryPhotoUrl?: string;
  regionalAlerts?: RegionalAlert;
  activePlants: Plant[];
  notes?: string;
}

export interface CreateSpaceInput {
  name: string;
  dimensions: SpaceDimensions;
  estimatedLightExposure: LightExposure;
  climateZone?: string;
  primaryPhotoUrl?: string;
  notes?: string;
}

export interface PresignedTarget {
  uploadUrl: string;
  fileKey: string;
}

export type AnalysisStatus = 'pending' | 'processing' | 'complete';

export interface AnalysisResult {
  status: AnalysisStatus;
  space?: Space;
}
