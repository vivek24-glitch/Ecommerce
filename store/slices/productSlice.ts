import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ProductState } from '@/types';
import { getAllProducts, getCategories, getProductById } from '@/utils/api';

// Async thunks for API calls
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    return await getAllProducts();
  }
);

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async () => {
    return await getCategories();
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id: number) => {
    return await getProductById(id);
  }
);

const initialState: ProductState = {
  products: [],
  categories: [],
  loading: false,
  error: null,
  searchTerm: '',
  selectedCategory: '',
  currentProduct: null,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch products
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      })
      
    // Fetch categories
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch categories';
      })
      
    // Fetch single product
    builder
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch product';
      });
  },
});

export const { 
  setSearchTerm, 
  setSelectedCategory, 
  clearError,
  clearCurrentProduct 
} = productSlice.actions;

export default productSlice.reducer;

// Selectors
export const selectAllProducts = (state: { products: ProductState }) => state.products.products;
export const selectCategories = (state: { products: ProductState }) => state.products.categories;
export const selectProductsLoading = (state: { products: ProductState }) => state.products.loading;
export const selectProductsError = (state: { products: ProductState }) => state.products.error;
export const selectSearchTerm = (state: { products: ProductState }) => state.products.searchTerm;
export const selectSelectedCategory = (state: { products: ProductState }) => state.products.selectedCategory;
export const selectCurrentProduct = (state: { products: ProductState }) => state.products.currentProduct;

// Filtered products selector
export const selectFilteredProducts = (state: { products: ProductState }) => {
  const { products, searchTerm, selectedCategory } = state.products;
  
  return products.filter((product) => {
    const matchesSearch = searchTerm === '' || 
      product.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === '' || 
      product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });
};