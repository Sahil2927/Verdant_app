export interface User {
  id: string;
  name: string;
  email: string;
  profileImageUrl?: string;
  climateZone?: string;
  regionGeohash?: string;
}

export interface Session {
  token: string;
  user: User;
}
