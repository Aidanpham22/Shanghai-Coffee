export type MenuItemTag = 'Signature' | 'Popular' | 'New' | 'Seasonal' | 'Vegan';
export type TemperatureOption = 'Hot' | 'Iced' | 'Both';

export interface MenuItem {
  id: string;
  name: string;
  enName: string;
  category: string;
  description: string;
  price: number;
  tags?: MenuItemTag[];
  tempOption?: TemperatureOption;
  image: string;
}

export type SpaceCategory = 'work' | 'cozy' | 'outdoor' | 'bar';

export interface InteriorSpace {
  id: string;
  title: string;
  enTitle: string;
  category: SpaceCategory;
  description: string;
  enDescription: string;
  capacity: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  content: string;
  date: string;
  avatar: string;
  tag: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'coffee' | 'pastries' | 'interior' | 'lifestyle' | 'events';
  image: string;
  tag: string;
}

export interface Reservation {
  id: string;
  name: string;
  contact: string;
  date: string;
  time: string;
  guests: number;
  spaceType: string;
  notes?: string;
  timestamp: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface EventInquiry {
  id: string;
  name: string;
  company?: string;
  contact: string;
  eventType: string;
  date: string;
  guests: number;
  budgetRange: string;
  message: string;
  timestamp: string;
  status: 'received' | 'reviewed';
}
