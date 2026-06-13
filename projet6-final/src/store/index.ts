// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import favoritesReducer from './favoritesSlice';

// Config de la persistance — on persiste uniquement les favoris
const favoritesPersistConfig = {
  key: 'ejoutia_favorites',
  storage: AsyncStorage,
  version: 1,
};

const persistedFavoritesReducer = persistReducer(
  favoritesPersistConfig,
  favoritesReducer
);

export const store = configureStore({
  reducer: {
    favorites: persistedFavoritesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Nécessaire avec redux-persist pour éviter les warnings de sérialisation
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

// Types exportés pour useSelector / useDispatch typés
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
