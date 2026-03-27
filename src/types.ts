export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  category: 'Scripts' | 'V1 Files';
  image: string;
  screenshots: string[];
  videoUrl?: string;
  features: string[];
  isNew?: boolean;
  developer: {
    name: string;
    avatar: string;
    description: string;
    scriptsCount: number;
  };
}

export type Category = 'All' | 'Scripts' | 'V1 Files';
