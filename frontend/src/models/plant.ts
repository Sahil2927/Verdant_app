export type PlantHealth = 'thriving' | 'healthy' | 'needs-attention' | 'critical';

export interface Plant {
  id: string;
  name: string;
  species: string;
  imageUrl?: string;
  health: PlantHealth;
  spaceId?: string;
}

/** Catalog entry used by the plant-add search flow. */
export interface CatalogPlant {
  id: string;
  commonName: string;
  scientificName: string;
  imageUrl?: string;
  recommendedLightExposure: string;
  waterFrequencyDays: number;
}
