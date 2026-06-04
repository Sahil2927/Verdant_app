import { useState } from 'react';
import { IonIcon, IonInput, IonText } from '@ionic/react';
import { arrowForwardOutline } from 'ionicons/icons';
import { Sparkle } from '@/components/primitives/Sparkle';

/**
 * Homepage AI query entry point.
 *
 * UI STUB ONLY this iteration — submitting shows a placeholder message; no
 * assistant answer logic is wired (see services/assistant.service.ts seam).
 */
export function AskVerdantCard() {
  const [prompt, setPrompt] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = () => {
    if (!prompt.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="rounded-2xl p-4 mb-6"
      style={{
        background:
          'linear-gradient(135deg, var(--ion-color-ai) 0%, var(--ion-color-secondary) 100%)',
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Sparkle size={20} />
        <h3 className="font-semibold text-base" style={{ color: 'var(--ion-color-ai-contrast)' }}>
          Ask Verdant
        </h3>
      </div>
      <p className="text-xs mb-3" style={{ color: 'var(--ion-color-ai-contrast)', opacity: 0.85 }}>
        Get growing advice tailored to your spaces and climate.
      </p>
      <div
        className="flex items-center gap-2 rounded-xl px-3"
        style={{ background: 'var(--ion-card-background)' }}
      >
        <IonInput
          value={prompt}
          placeholder="Ask anything about your garden…"
          onIonInput={(e) => {
            setPrompt(e.detail.value ?? '');
            setSubmitted(false);
          }}
          className="text-sm"
        />
        <button
          type="button"
          aria-label="Ask"
          onClick={onSubmit}
          className="flex items-center justify-center w-9 h-9 rounded-full shrink-0"
          style={{ background: 'var(--ion-color-ai)', color: 'var(--ion-color-ai-contrast)' }}
        >
          <IonIcon icon={arrowForwardOutline} />
        </button>
      </div>
      {submitted && (
        <IonText>
          <p className="text-xs mt-2" style={{ color: 'var(--ion-color-ai-contrast)' }}>
            ✨ Verdant AI is coming soon — your question has been noted.
          </p>
        </IonText>
      )}
    </div>
  );
}
