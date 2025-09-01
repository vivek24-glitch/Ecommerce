import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartState, CartItem, Product } from '@/types';

// Helper function to calculate cart totals
const calculateCartTotals = (items: CartItem[]) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  
  return { totalItems, total };
};

const initialState: CartState = {
  items: [],
  total: 0,
  totalItems: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ product: Product; quantity: number }>) => {
      const { product, quantity } = action.payload;
      const existingItem = state.items.find(item => item.product.id === product.id);

      if (existingItem) {
        // Update quantity if item already exists
        existingItem.quantity = Math.min(existingItem.quantity + quantity, 10);
      } else {
        // Add new item to cart
        state.items.push({ product, quantity: Math.min(quantity, 10) });
      }

      // Recalculate totals
      const { totalItems, total } = calculateCartTotals(state.items);
      state.totalItems = totalItems;
      state.total = total;
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      const productId = action.payload;
      state.items = state.items.filter(item => item.product.id !== productId);

      // Recalculate totals
      const { totalItems, total } = calculateCartTotals(state.items);
      state.totalItems = totalItems;
      state.total = total;
    },

    updateQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find(item => item.product.id === productId);

      if (item) {
        // Ensure quantity is between 1 and 10
        item.quantity = Math.max(1, Math.min(quantity, 10));

        // Recalculate totals
        const { totalItems, total } = calculateCartTotals(state.items);
        state.totalItems = totalItems;
        state.total = total;
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      state.totalItems = 0;
    },

    // Action to initialize cart from localStorage
    initializeCart: (state, action: PayloadAction<CartItem[]>) => {
      state.items = action.payload;
      const { totalItems, total } = calculateCartTotals(state.items);
      state.totalItems = totalItems;
      state.total = total;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  initializeCart,
} = cartSlice.actions;

export default cartSlice.reducer;

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartTotal = (state: { cart: CartState }) => state.cart.total;
export const selectCartTotalItems = (state: { cart: CartState }) => state.cart.totalItems;
export const selectCartItemById = (productId: number) => (state: { cart: CartState }) =>
  state.cart.items.find(item => item.product.id === productId);
export const selectIsInCart = (productId: number) => (state: { cart: CartState }) =>
  state.cart.items.some(item => item.product.id === productId);