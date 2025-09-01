'use client';

import Link from 'next/link';
import { useSelector } from 'react-redux';
import { ShoppingCart, Store } from 'lucide-react';
import { selectCartTotalItems } from '@/store/slices/cartSlice';

export function Header() {
  const totalItems = useSelector(selectCartTotalItems);

  return (
    <header className="bg-white shadow-sm bg-opacity-90 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Store className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">ShopEasy</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Products
            </Link>
            <Link 
              href="/cart" 
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Cart
            </Link>
          </nav>

          {/* Cart Icon */}
          <Link href="/cart" className="relative">
            <div className="flex items-center space-x-1 bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg transition-colors">
              <ShoppingCart className="w-6 h-6 text-blue-600" />
              <span className="font-medium text-blue-600">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}