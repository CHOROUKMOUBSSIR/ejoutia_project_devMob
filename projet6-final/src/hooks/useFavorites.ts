// src/hooks/useFavorites.ts
import { useCallback } from 'react';
import * as Haptics from 'expo-haptics';
import { useAppDispatch } from './useAppDispatch';
import { useAppSelector } from './useAppSelector';
import { toggleFavorite, removeFavorite, clearFavorites } from '../store/favoritesSlice';
import { Product, FavoriteItem } from '../utils/types';

interface UseFavoritesReturn {
  favorites: FavoriteItem[];
  favoritesCount: number;
  isFavorite: (productId: string) => boolean;
  toggle: (product: Product) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

export const useFavorites = (): UseFavoritesReturn => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorites.items);

  // Vérifie si un produit est en favori
  const isFavorite = useCallback(
    (productId: string): boolean => {
      return favorites.some((item) => item.id === productId);
    },
    [favorites]
  );

  // Toggle avec retour haptique
  const toggle = useCallback(
    (product: Product) => {
      const wasAlreadyFavorite = favorites.some((item) => item.id === product.id);

      // Retour haptique différent selon l'action
      if (wasAlreadyFavorite) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }

      dispatch(toggleFavorite(product));
    },
    [dispatch, favorites]
  );

  // Retirer un favori (utilisé depuis l'écran Mes Favoris)
  const remove = useCallback(
    (productId: string) => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      dispatch(removeFavorite(productId));
    },
    [dispatch]
  );

  // Vider tous les favoris
  const clear = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    dispatch(clearFavorites());
  }, [dispatch]);

  return {
    favorites,
    favoritesCount: favorites.length,
    isFavorite,
    toggle,
    remove,
    clear,
  };
};
