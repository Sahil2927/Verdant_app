import type {
  AnalysisResult,
  CreateSpaceInput,
  PresignedTarget,
  Space,
} from '@/models';
import { calculateVolumeLiters } from '@/lib/volume';
import { delay } from './http/client';
import { mockSpaces } from './mock/db';

const spaces: Space[] = [...mockSpaces];
const analysisProgress = new Map<string, number>();

/**
 * Mock spaces service. Contracts mirror the future backend:
 *  - getSpaces           -> GET /spaces
 *  - createSpace         -> POST /spaces
 *  - getUploadTargets    -> POST /spaces/:id/uploads (S3 presigned)
 *  - getAnalysisStatus   -> GET /analysis/:id/status
 */
export const spacesService = {
  getSpaces(): Promise<Space[]> {
    return delay([...spaces]);
  },

  async createSpace(input: CreateSpaceInput): Promise<{ id: string }> {
    const id = `s_${Date.now()}`;
    const space: Space = {
      id,
      name: input.name,
      dimensions: input.dimensions,
      calculatedVolumeLiters: calculateVolumeLiters(input.dimensions),
      estimatedLightExposure: input.estimatedLightExposure,
      climateZone: input.climateZone,
      primaryPhotoUrl: input.primaryPhotoUrl,
      notes: input.notes,
      activePlants: [],
    };
    spaces.unshift(space);
    analysisProgress.set(id, 0);
    return delay({ id });
  },

  getUploadTargets(spaceId: string, count: number): Promise<PresignedTarget[]> {
    const targets: PresignedTarget[] = Array.from({ length: count }, (_, i) => ({
      uploadUrl: `https://mock-s3.local/${spaceId}/${i}`,
      fileKey: `${spaceId}/exposure-${i}.jpg`,
    }));
    return delay(targets);
  },

  async getAnalysisStatus(spaceId: string): Promise<AnalysisResult> {
    const current = (analysisProgress.get(spaceId) ?? 0) + 1;
    analysisProgress.set(spaceId, current);
    if (current < 3) {
      return delay({ status: current === 1 ? 'pending' : 'processing' }, 600);
    }
    const space = spaces.find((s) => s.id === spaceId);
    return delay({ status: 'complete', space }, 600);
  },
};
