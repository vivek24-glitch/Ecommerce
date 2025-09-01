import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import './globals.css';
import { Providers } from '@/store/provider';
import { Header } from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ShopEasy - Your Online Store',
  description: 'Modern e-commerce application built with Next.js and TypeScript',
  keywords: 'ecommerce, shopping, online store, products',
  authors: [{ name: 'ShopEasy Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <footer className="bg-gray-800 text-white py-8 mt-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h3 className="font-semibold mb-4">ShopEasy</h3>
                    <p className="text-gray-300 text-sm">
                      Your trusted online shopping destination with quality products and great prices.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li><Link href="/" className="hover:text-white">Home</Link></li>
                      <li><Link href="/cart" className="hover:text-white">Cart</Link></li>
                      <li><a href="#" className="hover:text-white">About</a></li>
                      <li><a href="#" className="hover:text-white">Contact</a></li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4">Support</h3>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li><a href="#" className="hover:text-white">FAQ</a></li>
                      <li><a href="#" className="hover:text-white">Shipping</a></li>
                      <li><a href="#" className="hover:text-white">Returns</a></li>
                      <li><a href="#" className="hover:text-white">Privacy</a></li>
                    </ul>
                  </div>
                </div>
                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-300">
                  <p>&copy; 2024 ShopEasy. All rights reserved. Built with Next.js and TypeScript.</p>
                </div>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}