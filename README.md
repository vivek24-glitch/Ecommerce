# Next.js E-Commerce Application

A modern, responsive e-commerce web application built with Next.js, TypeScript, and Redux Toolkit, consuming the FakeStore API.

## Features

- **Product Listing**: Responsive grid with search and category filtering
- **Product Details**: Detailed product view with add to cart functionality
- **Shopping Cart**: Full cart management with quantity updates and item removal
- **Checkout Process**: Order form with validation and confirmation
- **Data Caching**: Intelligent caching using Redux Persist and localStorage
- **State Management**: Global state management with Redux Toolkit
- **Responsive Design**: Mobile-first responsive design with Tailwind CSS
- **Loading States**: Loading indicators and error handling
- **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Frontend**: Next.js 15.4.6, React 19.1.0, TypeScript
- **State Management**: Redux Toolkit, Redux Persist
- **Styling**: Tailwind CSS 3.4.17
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Package Manager**: Bun (with npm fallback)
- **Testing**: Jest, React Testing Library

## Project Structure

```
mini-ecommerce-site/
├── app/                    # Next.js app directory
│   ├── cart/              # Cart page
│   ├── checkout/          # Checkout page
│   ├── product/[id]/      # Dynamic product detail pages
│   ├── favicon.ico        # App favicon
│   ├── globals.css        # Global styles with Tailwind CSS
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Home page with product listing
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   │   ├── Button.tsx    # Button component
│   │   ├── Input.tsx     # Input component
│   │   ├── LoadingSpinner.tsx # Loading spinner
│   │   └── Select.tsx    # Select component
│   ├── Cart.tsx          # Cart page component
│   ├── Checkout.tsx      # Checkout form component
│   ├── Header.tsx        # Navigation header
│   ├── ProductCard.tsx   # Product card component
│   ├── ProductDetail.tsx # Product detail component
│   └── SearchAndFilters.tsx # Search and filter component
├── hooks/                # Custom React hooks
│   └── useLocalStorage.ts # Local storage hook
├── store/                # Redux store configuration
│   ├── slices/           # Redux slices
│   │   ├── cartSlice.ts  # Cart state management
│   │   └── productSlice.ts # Product state management
│   ├── index.ts          # Store configuration with persistence
│   └── provider.tsx      # Redux provider with toast notifications
├── types/                # TypeScript type definitions
│   └── index.ts          # App-wide type definitions
├── utils/                # Utility functions
│   ├── api.ts            # API functions for FakeStore API
│   └── constants.ts      # App constants and configuration
├── public/               # Static assets
│   ├── globe.svg         # Globe icon
│   ├── next.svg          # Next.js logo
│   ├── vercel.svg        # Vercel logo
│   ├── file.svg          # File icon
│   └── window.svg        # Window icon
├── .gitignore            # Git ignore rules
├── bun.lock              # Bun lock file
├── eslint.config.mjs     # ESLint configuration
├── next-env.d.ts         # Next.js TypeScript definitions
├── next.config.ts        # Next.js configuration
├── package.json          # Project dependencies and scripts
├── postcss.config.mjs    # PostCSS configuration for Tailwind
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Setup & Installation

1. **Navigate to project directory**
   ```bash
   cd Mini-ecommerce-site
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Open application**
   Visit [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## API Endpoints Used

- **Products**: `https://fakestoreapi.com/products`
- **Single Product**: `https://fakestoreapi.com/products/{id}`
- **Categories**: `https://fakestoreapi.com/products/categories`

## Design Decisions

### State Management
- **Redux Toolkit**: Chosen for its modern approach to Redux with less boilerplate
- **Redux Persist**: Implements cart persistence across browser sessions
- **Normalized State**: Products stored in normalized format for efficient lookups

### Caching Strategy
- **Redux Store**: Primary cache for products and cart data
- **localStorage**: Persistent storage for cart items
- **Memory Caching**: API responses cached in Redux to avoid redundant requests

### Component Architecture
- **Atomic Design**: Components organized by complexity and reusability
- **Custom Hooks**: Business logic separated into reusable hooks
- **TypeScript**: Full type safety with interfaces for all data structures

### Performance Optimizations
- **Next.js App Router**: Modern routing with automatic code splitting
- **React Suspense**: Loading states handled elegantly
- **Memoization**: Expensive calculations memoized with useMemo/useCallback

## Trade-offs Made

### 1. Client-Side Rendering vs SSR
**Decision**: Used CSR for dynamic features like cart
**Trade-off**: SEO benefits vs interactive functionality
**Rationale**: E-commerce cart/checkout requires client-side state

### 2. Redux vs Context API
**Decision**: Redux Toolkit for state management
**Trade-off**: Bundle size vs scalability
**Rationale**: Better debugging, persistence, and middleware support

### 3. Form Validation
**Decision**: React Hook Form with built-in validation
**Trade-off**: External dependency vs development speed
**Rationale**: Excellent performance and developer experience

### 4. CSS Framework
**Decision**: Tailwind CSS
**Trade-off**: Learning curve vs development speed
**Rationale**: Rapid prototyping and consistent design system

## Bonus Enhancements

- ✅ **Persistent Cart**: Cart persists across browser sessions
- ✅ **Advanced Search**: Search by product title with debouncing
- ✅ **Category Filtering**: Dynamic category dropdown
- ✅ **Loading Skeletons**: Improved UX with loading states
- ✅ **Error Boundaries**: Graceful error handling
- ✅ **Responsive Design**: Mobile-first approach
- ✅ **Toast Notifications**: User feedback for actions
- ✅ **Form Validation**: Real-time form validation
- ✅ **TypeScript**: Full type safety
- ✅ **Modern React Patterns**: Hooks, suspense, and context

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- User authentication
- Product reviews and ratings
- Wishlist functionality
- Payment gateway integration
- Product recommendations
- Multi-language support
- PWA capabilities

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.