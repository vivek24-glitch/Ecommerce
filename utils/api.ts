import { Product } from '@/types';

const BASE_URL = 'https://fakestoreapi.com';

// Generic fetch function with error handling
async function fetchWithErrorHandling<T>(url: string): Promise<T> {
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API fetch error:', error);
    throw error;
  }
}

// Get all products
export async function getAllProducts(): Promise<Product[]> {
  return fetchWithErrorHandling<Product[]>(`${BASE_URL}/products`);
}

// Get single product by ID
export async function getProductById(id: number): Promise<Product> {
  return fetchWithErrorHandling<Product>(`${BASE_URL}/products/${id}`);
}

// Get all categories
export async function getCategories(): Promise<string[]> {
  return fetchWithErrorHandling<string[]>(`${BASE_URL}/products/categories`);
}

// Get products by category
export async function getProductsByCategory(category: string): Promise<Product[]> {
  return fetchWithErrorHandling<Product[]>(`${BASE_URL}/products/category/${category}`);
}

// Utility function to format currency
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

// Utility function to generate order ID
export function generateOrderId(): string {
  return `ORDER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}