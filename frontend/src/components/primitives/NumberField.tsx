import { IonInput, IonItem, IonLabel } from '@ionic/react';

interface NumberFieldProps {
  label: string;
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  placeholder?: string;
  min?: number;
  max?: number;
  required?: boolean;
  error?: string;
}

/** Integer-only input. Rejects decimals and negatives by construction. */
export function NumberField({
  label,
  value,
  onChange,
  placeholder,
  min = 1,
  max,
  required,
  error,
}: NumberFieldProps) {
  return (
    <div className="w-full">
      <IonItem
        lines="none"
        className="rounded-xl border border-solid"
        style={{
          '--background': 'var(--verdant-surface)',
          '--border-color': error ? 'var(--ion-color-danger)' : 'var(--verdant-border)',
          borderColor: 'var(--verdant-border)',
        } as React.CSSProperties}
      >
        <IonLabel position="stacked" className="font-semibold text-sm">
          {label}
          {required && <span className="text-brand"> *</span>}
        </IonLabel>
        <IonInput
          type="number"
          inputmode="numeric"
          min={min}
          max={max}
          step="1"
          placeholder={placeholder}
          value={value ?? ''}
          onIonInput={(e) => {
            const raw = e.detail.value ?? '';
            if (raw === '') {
              onChange(undefined);
              return;
            }
            const parsed = Math.trunc(Math.abs(Number(raw)));
            onChange(Number.isFinite(parsed) ? parsed : undefined);
          }}
        />
      </IonItem>
      {error && <p className="text-xs text-red-500 mt-1 ml-1">{error}</p>}
    </div>
  );
}
