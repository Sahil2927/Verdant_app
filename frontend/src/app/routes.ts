export const ROUTES = {
  landing: '/',
  signIn: '/signin',
  dashboard: '/app/dashboard',
  community: '/app/community',
  marketplace: '/app/marketplace',
  spaceCreate: '/app/space/create',
  plantAdd: '/app/plant/add',
  settings: '/app/settings',
  profile: '/app/profile',
} as const;

export type RouteKey = keyof typeof ROUTES;
