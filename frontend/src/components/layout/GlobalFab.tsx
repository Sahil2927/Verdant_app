import { useEffect } from 'react';
import { IonIcon } from '@ionic/react';
import {
  addOutline,
  businessOutline,
  closeOutline,
  flaskOutline,
} from 'ionicons/icons';
import { useHistory, useLocation } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { useUiStore } from '@/stores/ui.store';

/**
 * Centered floating action hub, fixed above the tab bar. Tapping the core node
 * reveals two targeted sub-nodes (add space / add plant).
 */
export function GlobalFab() {
  const history = useHistory();
  const location = useLocation();
  const open = useUiStore((s) => s.fabOpen);
  const toggle = useUiStore((s) => s.toggleFab);
  const setOpen = useUiStore((s) => s.setFabOpen);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, setOpen]);

  const navigate = (path: string) => {
    setOpen(false);
    history.push(path);
  };

  return (
    <div
      className="fixed left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-3"
      style={{ bottom: 'calc(56px + env(safe-area-inset-bottom) - 24px)' }}
    >
      {open && (
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            title="Add New Garden Space"
            onClick={() => navigate(ROUTES.spaceCreate)}
            className="flex items-center justify-center w-12 h-12 rounded-full shadow-lg"
            style={{ background: 'var(--ion-card-background)', color: 'var(--ion-color-primary)' }}
          >
            <IonIcon icon={businessOutline} style={{ fontSize: 22 }} />
          </button>
          <button
            type="button"
            title="Add New Plant"
            onClick={() => navigate(ROUTES.plantAdd)}
            className="flex items-center justify-center w-12 h-12 rounded-full shadow-lg"
            style={{ background: 'var(--ion-card-background)', color: 'var(--ion-color-primary)' }}
          >
            <IonIcon icon={flaskOutline} style={{ fontSize: 22 }} />
          </button>
        </div>
      )}
      <button
        type="button"
        aria-label={open ? 'Close actions' : 'Open actions'}
        onClick={toggle}
        className="flex items-center justify-center w-14 h-14 rounded-full shadow-xl transition-transform active:scale-95"
        style={{ background: 'var(--ion-color-primary)', color: 'var(--ion-color-primary-contrast)' }}
      >
        <IonIcon icon={open ? closeOutline : addOutline} style={{ fontSize: 28 }} />
      </button>
    </div>
  );
}
