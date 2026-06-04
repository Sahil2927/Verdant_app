import { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useHistory } from 'react-router-dom';
import { queryKeys } from '@/app/queryClient';
import { ROUTES } from '@/app/routes';
import { spacesService } from '@/services/spaces.service';
import type { CreateSpaceInput } from '@/models';
import type { CapturedPhoto } from '@/lib/camera';

export type WorkflowFrame = 'form' | 'capture' | 'upload' | 'analysis';

export const MIN_PHOTOS = 3;
export const MAX_PHOTOS = 5;

interface WorkflowState {
  frame: WorkflowFrame;
  photos: CapturedPhoto[];
  uploadProgress: number;
  analysisStatus: string;
}

const initialState: WorkflowState = {
  frame: 'form',
  photos: [],
  uploadProgress: 0,
  analysisStatus: 'pending',
};

/** Drives the 4-frame space-creation lifecycle. The view stays presentational. */
export function useSpaceCreation() {
  const history = useHistory();
  const queryClient = useQueryClient();
  const [state, setState] = useState<WorkflowState>(initialState);

  const goToCapture = useCallback(() => {
    setState((s) => ({ ...s, frame: 'capture' }));
  }, []);

  const setPhotos = useCallback((photos: CapturedPhoto[]) => {
    setState((s) => ({ ...s, photos: photos.slice(0, MAX_PHOTOS) }));
  }, []);

  const runUploadAndAnalysis = useCallback(
    async (input: CreateSpaceInput) => {
      // Frame 3 — create + upload
      setState((s) => ({ ...s, frame: 'upload', uploadProgress: 0 }));
      const { id } = await spacesService.createSpace(input);
      await spacesService.getUploadTargets(id, state.photos.length || MIN_PHOTOS);

      // Simulated multipart upload progress (axios onUploadProgress in real impl).
      await new Promise<void>((resolve) => {
        let pct = 0;
        const timer = setInterval(() => {
          pct += 12;
          setState((s) => ({ ...s, uploadProgress: Math.min(pct, 100) }));
          if (pct >= 100) {
            clearInterval(timer);
            resolve();
          }
        }, 120);
      });

      // Frame 4 — poll analysis status until complete
      setState((s) => ({ ...s, frame: 'analysis' }));
      let done = false;
      while (!done) {
        const result = await spacesService.getAnalysisStatus(id);
        setState((s) => ({ ...s, analysisStatus: result.status }));
        if (result.status === 'complete') done = true;
      }

      await queryClient.invalidateQueries({ queryKey: queryKeys.spaces });
      history.replace(ROUTES.dashboard);
    },
    [state.photos.length, queryClient, history],
  );

  const reset = useCallback(() => setState(initialState), []);

  return {
    ...state,
    goToCapture,
    setPhotos,
    runUploadAndAnalysis,
    reset,
  };
}
