export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  totalItems: number;
}

export interface CheckoutForm {
  name: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
}

export interface ProductState {
  products: Product[];
  categories: string[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  selectedCategory: string;
  currentProduct: Product | null;
}

export interface CartState {
  items: CartItem[];
  total: number;
  totalItems: number;
}

export interface RootState {
  products: ProductState;
  cart: CartState;
}

export interface ApiResponse<T> {
  data: T;
  error?: string;
}

export interface OrderSummary {
  items: CartItem[];
  total: number;
  customerInfo: CheckoutForm;
  orderDate: string;
  orderId: string;
}