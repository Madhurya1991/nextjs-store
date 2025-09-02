# Nextjs Ecommerce Store
A full-stack ecommerce application built with Next.js, featuring product catalog and shopping cart.

## 🚀 Live Demo

[**View Live Application**](https://nextjs-store-madhurya1991.vercel.app)

## 📸 Screenshots

![Product Page](screenshots/ecommerce3.png)
![Product Description](screenshots/ecommerce1.png)
![Shopping Cart](screenshots/ecommerce1.png)
![Ecommerce site](screenshots/ecommerce_site.mov)


## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling framework
- **Lucide React** - Icons

### Backend
- **Next.js API Routes** - Server-side API
- **MongoDB** - Database

### Deployment & Tools
- **Vercel** - Hosting platform
- **ESLint** - Code linting
- **Prettier** - Code formatting

## ✨ Features

### 🛍️ Core Ecommerce Features
- [x] Product catalog with categories
- [x] Individual product pages with details
- [x] Shopping cart functionality
- [x] Add/remove items from cart


### 🔧 Technical Features
- [x] Responsive design (mobile-first)
- [x] Server-Side Rendering (SSR)
- [x] Static Site Generation (SSG) for product pages
- [x] API routes for backend functionality
- [x] Image optimization with Next.js Image
- [x] SEO optimization
- [x] Loading states and error handling

### Prerequisites
- Node.js 18.0 or later
- npm or yarn package manager
- MongoDB database

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Madhurya1991/nextjs-store.git
   cd nextjs-store
   cd ecommerce
   ```

2. **Install dependencies**
    ```npm install```

3. **Set up environment variables**
    ```bash
    export MONGO_USER=*****
    export MONGO_PASSWORD=****
    ``` 

4. **Start the development server**
    ```npm run dev```

5. **Open your browser**
    Navigate to http://localhost:3000


### API Endpoints
Products & Cart
GET /api/products - Get all products
GET /api/products/[id] - Get single product
GET /api/users/[id]/cart - Get all shopping cart items for a user
POST /api/users/[id]/cart  - Add item to cart
DELETE /api/users/[id]/cart - Remove from cart

### 🚀 Deployment
1. Push your code to GitHub
2. Deploy to Vercel
    1. Go to vercel.com
    2. Import your GitHub repository
    3. Add environment variables. Add `export NEXT_PUBLIC_SITE_URL=http://localhost:3000`
    4. Deploy

### 📚 Learning Journey
This project was built following the LinkedIn Learning course:

Course: Next.js: Creating and Hosting a Full-Stack Site
Reference Repository: LinkedIn Learning GitHub

## Key Concepts Implemented

Next.js App Router and file-based routing
Server-Side Rendering (SSR) vs Static Site Generation (SSG)
API Routes for backend functionality
MongoDB integration and data fetching
Responsive design with Tailwind CSS
Deployment strategies with Vercel

### 📈 Performance Features

Image Optimization: Next.js Image component with lazy loading
Code Splitting: Automatic with Next.js App Router
Caching: API responses and static assets
SEO: Meta tags and structured data
Mobile Performance: Responsive design and touch-friendly UI