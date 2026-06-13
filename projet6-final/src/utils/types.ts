// src/utils/types.ts

export type ProductCondition = 'Neuf' | 'Comme neuf' | 'Bon état' | 'Correct';

export type ProductCategory =
  | 'Mode'
  | 'Électronique'
  | 'Maison'
  | 'Véhicules'
  | 'Sport'
  | 'Livres'
  | 'Autres';

export interface Product {
  id: string;
  title: string;
  price: number;
  currency: 'MAD' | 'EUR';
  imageUrl: string;
  category: ProductCategory;
  condition: ProductCondition;
  location: string;
  distance: number; // en km
  sellerName: string;
  sellerAvatar: string;
  description: string;
  createdAt: string;
}

export interface FavoriteItem extends Product {
  savedAt: string; // ISO string — quand l'utilisateur a mis en favori
}

// Pour les paramètres de navigation
export type RootStackParamList = {
  MainTabs: undefined;
  ProductDetail: { productId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Favorites: undefined;
  Profile: undefined;
};
