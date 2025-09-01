'use client';


import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';

import { selectCartItems, selectCartTotal, selectCartTotalItems } from '@/store/slices/cartSlice';
import { removeFromCart, updateQuantity } from '@/store/slices/cartSlice';
import { formatCurrency } from '@/utils/api';
import { Button } from './ui/Button';
import toast from 'react-hot-toast';

export function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const totalItems = useSelector(selectCartTotalItems);

  const handleRemoveItem = (productId: number, productTitle: string) => {
    dispatch(removeFromCart(productId));
    toast.success(`Removed ${productTitle} from cart`);
  };

  const handleQuantityUpdate = (productId: number, newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      dispatch(updateQuantity({ productId, quantity: newQuantity }));
      toast.success('Quantity updated');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Add some products to get started!</p>
          <Link href="/">
            <Button size="lg">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        <p className="text-gray-600 mt-2">{totalItems} item(s) in your cart</p>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Cart Items */}
        <div className="divide-y divide-gray-200">
          {cartItems.map((item) => (
            <div key={item.product.id} className="p-6">
              <div className="flex items-center space-x-4">
                {/* Product Image */}
                <div className="relative w-20 h-20 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                  <Image
                    src={item.product.image}
                    alt={item.product.title}
                    fill
                    className="object-contain p-2"
                    sizes="80px"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/product/${item.product.id}`}
                    className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2"
                  >
                    {item.product.title}
                  </Link>
                  <p className="text-sm text-gray-500 capitalize mt-1">
                    {item.product.category}
                  </p>
                  <p className="text-lg font-bold text-gray-900 mt-2">
                    {formatCurrency(item.product.price)}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleQuantityUpdate(item.product.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="p-1 rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 py-1 text-center font-medium min-w-[3rem]">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityUpdate(item.product.id, item.quantity + 1)}
                    disabled={item.quantity >= 10}
                    className="p-1 rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Subtotal */}
                <div className="text-right min-w-[100px]">
                  <p className="text-lg font-bold text-gray-900">
                    {formatCurrency(item.product.price * item.quantity)}
                  </p>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => handleRemoveItem(item.product.id, item.product.title)}
                  className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="bg-gray-50 p-6 border-t border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Items: {totalItems}</p>
              <p className="text-2xl font-bold text-gray-900">
                Total: {formatCurrency(cartTotal)}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/" className="flex-1">
              <Button variant="outline" size="lg" fullWidth>
                Continue Shopping
              </Button>
            </Link>
            <Link href="/checkout" className="flex-1">
              <Button size="lg" fullWidth>
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}