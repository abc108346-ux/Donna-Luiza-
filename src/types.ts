export interface MenuItem {
  id: string;
  name: string;
  category: 'salgada' | 'doce' | 'especial' | 'buffet';
  description: string;
  tags?: string[];
  isPopular?: boolean;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  comment: string;
  visitType?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'ambiente' | 'buffet' | 'pizzas' | 'sobremesas';
  src: string;
  alt: string;
  caption: string;
}

export interface ReservationData {
  name: string;
  phone: string;
  date: string;
  time: string;
  type: 'rodizio' | 'almoco';
  guests: number;
  notes?: string;
}
