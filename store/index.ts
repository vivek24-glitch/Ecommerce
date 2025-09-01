import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from '@reduxjs/toolkit';

import productSlice from './slices/productSlice';
import cartSlice from './slices/cartSlice';
import { RootState } from '@/types';

// Persist config for cart
const cartPersistConfig = {
  key: 'cart',
  storage,
  whitelist: ['items'], // Only persist cart items
};

// Persist config for products (cache products and categories)
const productPersistConfig = {
  key: 'products',
  storage,
  whitelist: ['products', 'categories'], // Cache products and categories
};

// Combine reducers
const rootReducer = combineReducers({
  products: persistReducer(productPersistConfig, productSlice),
  cart: persistReducer(cartPersistConfig, cartSlice),
});

// Configure store
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          'persist/PERSIST',
          'persist/REHYDRATE',
          'persist/PAUSE',
          'persist/PURGE',
          'persist/REGISTER',
        ],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

// Create persistor
export const persistor = persistStore(store);

// Types
export type AppDispatch = typeof store.dispatch;
export type AppState = ReturnType<typeof rootReducer>;

// Export store types
export type { RootState };