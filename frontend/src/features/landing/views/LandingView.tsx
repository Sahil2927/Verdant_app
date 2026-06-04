import { IonContent, IonIcon, IonPage } from '@ionic/react';
import {
  analyticsOutline,
  arrowForwardOutline,
  leafOutline,
  peopleOutline,
  sparklesOutline,
  storefrontOutline,
  sunnyOutline,
} from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { AppButton } from '@/components/primitives/AppButton';
import { ROUTES } from '@/app/routes';

const STATS = [
  { value: '10k+', label: 'Active Gardeners' },
  { value: '50k+', label: 'Plants Tracked' },
  { value: '200+', label: 'Climate Zones' },
  { value: '98%', label: 'Satisfaction Rate' },
];

const FEATURES = [
  { icon: leafOutline, title: 'Garden Space Profiles', body: 'Track every growing area with precise dimensions, light exposure, and volume calculations.' },
  { icon: sparklesOutline, title: 'Plant Catalog', body: 'Allocate cultivars to spaces, monitor health status, and set watering schedules.' },
  { icon: peopleOutline, title: 'Community Feed', body: 'Connect with local growers, share discoveries, and get region-specific pest alerts.' },
  { icon: storefrontOutline, title: 'Local Marketplace', body: 'Exchange seeds, soil, nutrients, and tools with gardeners in your area.' },
  { icon: sunnyOutline, title: 'Light & Climate Tracking', body: 'Categorize spaces by sun exposure and climate zone for optimal plant matching.' },
  { icon: analyticsOutline, title: 'Spatial Intelligence', body: 'Auto-calculate container volumes and get data-driven growing recommendations.' },
];

const STEPS = [
  { n: '01', title: 'Map your spaces', body: 'Add your garden areas with dimensions, light conditions, and photos.' },
  { n: '02', title: 'Add your plants', body: 'Catalog every cultivar, track health status, and set watering reminders.' },
  { n: '03', title: 'Connect & grow', body: 'Join the community feed, get local alerts, and source supplies nearby.' },
];

export function LandingView() {
  const history = useHistory();
  const start = () => history.push(ROUTES.signIn);

  return (
    <IonPage>
      <IonContent>
        <div className="max-w-5xl mx-auto px-5">
          {/* Top bar */}
          <nav className="flex items-center justify-between py-4">
            <div className="flex items-center gap-2 font-bold">
              <span
                className="flex items-center justify-center w-7 h-7 rounded-full"
                style={{ background: 'var(--ion-color-primary)', color: 'var(--ion-color-primary-contrast)' }}
              >
                <IonIcon icon={leafOutline} />
              </span>
              Verdant
            </div>
            <div className="flex items-center gap-2">
              <AppButton variant="ghost" size="sm" onClick={start}>
                Sign in
              </AppButton>
              <AppButton size="sm" onClick={start}>
                Get Started
              </AppButton>
            </div>
          </nav>

          {/* Hero */}
          <header className="text-center py-12">
            <span
              className="inline-block text-xs font-medium px-3 py-1 rounded-full mb-4"
              style={{ background: 'var(--ion-color-secondary)', color: 'var(--ion-color-secondary-contrast)' }}
            >
              Smart Garden Management
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
              Grow smarter,{' '}
              <span style={{ color: 'var(--ion-color-primary)' }}>not harder</span>
            </h1>
            <p className="text-sm sm:text-base max-w-xl mx-auto mt-4" style={{ color: 'var(--verdant-muted)' }}>
              Verdant helps you map your growing spaces, track every plant, connect with local
              gardeners, and source supplies — all in one place.
            </p>
            <div className="flex items-center justify-center gap-3 mt-6">
              <AppButton iconEnd={arrowForwardOutline} onClick={start}>
                Start for free
              </AppButton>
              <AppButton variant="ghost" onClick={start}>
                Explore community
              </AppButton>
            </div>
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=70"
              alt="Gardening supplies on a work surface"
              loading="eager"
              className="mt-10 w-full max-w-3xl mx-auto rounded-2xl shadow-md object-cover aspect-[16/9]"
            />
          </header>

          {/* Stats */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-10 border-y" style={{ borderColor: 'var(--verdant-border)' }}>
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-bold" style={{ color: 'var(--ion-color-primary)' }}>
                  {s.value}
                </p>
                <p className="text-xs" style={{ color: 'var(--verdant-muted)' }}>{s.label}</p>
              </div>
            ))}
          </section>

          {/* Features */}
          <section className="py-12">
            <h2 className="text-2xl font-bold text-center">Everything your garden needs</h2>
            <p className="text-sm text-center max-w-lg mx-auto mt-2 mb-8" style={{ color: 'var(--verdant-muted)' }}>
              From spatial mapping to community intelligence, Verdant covers every aspect of modern
              urban and home gardening.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl p-5"
                  style={{ background: 'var(--verdant-surface)', border: '1px solid var(--verdant-border)' }}
                >
                  <span
                    className="flex items-center justify-center w-9 h-9 rounded-lg mb-3"
                    style={{ background: 'var(--ion-color-secondary)' }}
                  >
                    <IonIcon icon={f.icon} style={{ color: 'var(--ion-color-secondary-contrast)' }} />
                  </span>
                  <h3 className="font-semibold mb-1">{f.title}</h3>
                  <p className="text-xs" style={{ color: 'var(--verdant-muted)' }}>{f.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Steps */}
          <section className="py-12">
            <h2 className="text-2xl font-bold text-center mb-8">Get started in minutes</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {STEPS.map((s) => (
                <div key={s.n} className="text-center">
                  <span
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full font-bold mb-3"
                    style={{ background: 'var(--ion-color-secondary)', color: 'var(--ion-color-secondary-contrast)' }}
                  >
                    {s.n}
                  </span>
                  <h3 className="font-semibold mb-1">{s.title}</h3>
                  <p className="text-xs" style={{ color: 'var(--verdant-muted)' }}>{s.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center py-12">
            <h2 className="text-2xl font-bold">Ready to grow smarter?</h2>
            <p className="text-sm mt-2 mb-6" style={{ color: 'var(--verdant-muted)' }}>
              Join thousands of gardeners already using Verdant to manage their spaces.
            </p>
            <AppButton iconEnd={arrowForwardOutline} onClick={start}>
              Get started free
            </AppButton>
          </section>

          <footer className="flex items-center justify-between py-6 text-xs border-t" style={{ borderColor: 'var(--verdant-border)', color: 'var(--verdant-muted)' }}>
            <span className="font-semibold">Verdant</span>
            <span>© 2026 Verdant. All rights reserved.</span>
          </footer>
        </div>
      </IonContent>
    </IonPage>
  );
}
