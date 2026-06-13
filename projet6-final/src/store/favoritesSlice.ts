// src/store/favoritesSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, FavoriteItem } from '../utils/types';

interface FavoritesState {
  items: FavoriteItem[];
}

const initialState: FavoritesState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    // Ajouter un produit aux favoris
    addFavorite: (state, action: PayloadAction<Product>) => {
      const alreadyExists = state.items.some(
        (item) => item.id === action.payload.id
      );
      if (!alreadyExists) {
        state.items.push({
          ...action.payload,
          savedAt: new Date().toISOString(),
        });
      }
    },

    // Retirer un produit des favoris
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    // Toggle — ajoute si absent, retire si présent
    toggleFavorite: (state, action: PayloadAction<Product>) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id
      );
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push({
          ...action.payload,
          savedAt: new Date().toISOString(),
        });
      }
    },

    // Vider tous les favoris
    clearFavorites: (state) => {
      state.items = [];
    },
  },
});

export const {
  addFavorite,
  removeFavorite,
  toggleFavorite,
  clearFavorites,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;
