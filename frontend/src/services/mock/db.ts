import type {
  CatalogPlant,
  Listing,
  Plant,
  Post,
  Space,
  User,
} from '@/models';

export const mockUser: User = {
  id: 'u_1',
  name: 'Uma Verdant',
  email: 'uma@verdant.app',
  climateZone: '9b',
  regionGeohash: 'dr5ru',
};

const samplePlants: Plant[] = [
  { id: 'p_1', name: 'Basil', species: 'Ocimum basilicum', health: 'thriving', spaceId: 's_1' },
  { id: 'p_2', name: 'Cherry Tomato', species: 'Solanum lycopersicum', health: 'healthy', spaceId: 's_1' },
  { id: 'p_3', name: 'Mint', species: 'Mentha', health: 'needs-attention', spaceId: 's_1' },
  { id: 'p_4', name: 'Rosemary', species: 'Salvia rosmarinus', health: 'healthy', spaceId: 's_2' },
];

export const mockSpaces: Space[] = [
  {
    id: 's_1',
    name: 'North Balcony',
    dimensions: { length: 300, width: 150, height: 60 },
    calculatedVolumeLiters: 2700,
    estimatedLightExposure: 'Partial Sun',
    climateZone: '9b',
    regionGeohash: 'dr5ru',
    primaryPhotoUrl:
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=60',
    regionalAlerts: { pestTag: 'Spider Mite', severity: 'high' },
    activePlants: samplePlants.filter((p) => p.spaceId === 's_1'),
    notes: 'Morning sun, afternoon shade.',
  },
  {
    id: 's_2',
    name: 'Kitchen Window',
    dimensions: { length: 90, width: 30, height: 25 },
    calculatedVolumeLiters: 67.5,
    estimatedLightExposure: 'Full Sun',
    climateZone: '9b',
    regionGeohash: 'dr5ru',
    primaryPhotoUrl:
      'https://images.unsplash.com/photo-1545165375-7c5f3e0b9e8a?auto=format&fit=crop&w=800&q=60',
    activePlants: samplePlants.filter((p) => p.spaceId === 's_2'),
  },
];

export const mockCatalog: CatalogPlant[] = [
  {
    id: 'c_1',
    commonName: 'Basil',
    scientificName: 'Ocimum basilicum',
    recommendedLightExposure: 'Full Sun',
    waterFrequencyDays: 2,
  },
  {
    id: 'c_2',
    commonName: 'Cherry Tomato',
    scientificName: 'Solanum lycopersicum',
    recommendedLightExposure: 'Full Sun',
    waterFrequencyDays: 2,
  },
  {
    id: 'c_3',
    commonName: 'Mint',
    scientificName: 'Mentha',
    recommendedLightExposure: 'Partial Shade',
    waterFrequencyDays: 1,
  },
  {
    id: 'c_4',
    commonName: 'Snake Plant',
    scientificName: 'Dracaena trifasciata',
    recommendedLightExposure: 'Full Shade',
    waterFrequencyDays: 14,
  },
];

export const mockListings: Listing[] = [
  { id: 'l_1', title: 'Heirloom Tomato Seeds', category: 'Seeds', price: 4, currency: 'USD', sellerName: 'GreenThumb Co', distanceKm: 2.1 },
  { id: 'l_2', title: 'Organic Worm Castings 5kg', category: 'Soil', price: 18, currency: 'USD', sellerName: 'SoilWorks', distanceKm: 5.4 },
  { id: 'l_3', title: 'Seaweed Liquid Fertilizer', category: 'Nutrients', price: 12, currency: 'USD', sellerName: 'OceanGrow', distanceKm: 3.0 },
  { id: 'l_4', title: 'Hand Pruning Shears', category: 'Tools', price: 22, currency: 'USD', sellerName: 'ToolShed', distanceKm: 8.2 },
  { id: 'l_5', title: 'Monstera Cutting', category: 'Plants', price: 15, currency: 'USD', sellerName: 'LeafLove', distanceKm: 1.3 },
];

function makePost(i: number): Post {
  return {
    id: `post_${i}`,
    authorName: ['Maya', 'Leo', 'Priya', 'Sam', 'Noah'][i % 5] + ' G.',
    createdAt: new Date(Date.now() - i * 3600_000).toISOString(),
    body:
      [
        'My balcony basil finally took off after switching to morning watering!',
        'Anyone else seeing aphids this season? Tips welcome.',
        'Harvested my first cherry tomatoes today 🍅',
        'Repotted my snake plant — these roots were wild.',
        'Question: best soil mix for herbs in small containers?',
      ][i % 5],
    imageUrl:
      i % 2 === 0
        ? 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=60'
        : undefined,
    likeCount: (i * 7) % 40,
    commentCount: (i * 3) % 12,
    regionTag: 'Zone 9b',
  };
}

export const mockPosts: Post[] = Array.from({ length: 47 }, (_, i) => makePost(i));
