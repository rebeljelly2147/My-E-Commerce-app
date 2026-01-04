# 🛍️ My E-Commerce App

A modern, fully-functional e-commerce web application built with React, featuring a complete shopping cart system, product filtering, and real-time search.

![React](https://img.shields.io/badge/React-18.3.1-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.3.0-646cff?logo=vite)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 🛒 Shopping Cart

- **Add to Cart** with stock validation
- **Real-time quantity updates** with increment/decrement buttons
- **Stock limit enforcement** - prevents adding more items than available
- **Persistent cart** - saves to localStorage and survives page refresh
- **Remove items** functionality
- **Total price calculation** with live updates
- **Empty cart state** with friendly messaging

### 🔍 Product Filtering & Search

- **Debounced search** - search by product name without performance lag
- **Category filtering** - filter by Beauty, Fragrances, Furniture, Groceries
- **Price sorting** - sort products by price (Low to High, High to Low)
- **Clear filters** button to reset all filters at once

### 📦 Product Display

- **Responsive grid layout** - adapts to all screen sizes
- **Product cards** with image, name, category, price, and stock status
- **Out of stock indicators** - disabled buttons and badges
- **Hover effects** for better UX
- **Loading states** with animated spinner
- **Error handling** with user-friendly messages
- **Empty state** when no products match filters

### 🎨 Design & UX

- **CSS Modules** for scoped styling
- **No external UI libraries** - pure custom CSS
- **Fully responsive** - mobile, tablet, and desktop optimized
- **Sticky cart sidebar** on desktop
- **Smooth animations** and transitions

## 🚀 Live Demo

[View Live Demo](https://github.com/rebeljelly2147/My-E-Commerce-app) _(Add deployment link here)_

## 🛠️ Tech Stack

- **Frontend Framework:** React 18.3.1
- **Build Tool:** Vite 7.3.0
- **State Management:** React Context API + useReducer
- **Styling:** CSS Modules + Standard CSS
- **Data Fetching:** Fetch API
- **API:** [DummyJSON Products API](https://dummyjson.com/products)

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🔧 Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/rebeljelly2147/My-E-Commerce-app.git
   cd My-E-Commerce-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📁 Project Structure

```
my-ecommerce-app/
├── src/
│   ├── components/
│   │   ├── Cart.jsx                 # Shopping cart component
│   │   ├── Cart.css                 # Cart styling
│   │   ├── FilterBar.jsx            # Search and filter controls
│   │   ├── FilterBar.module.css     # Filter bar styling
│   │   ├── ProductCard.jsx          # Individual product card
│   │   └── ProductCard.module.css   # Product card styling
│   ├── context/
│   │   └── CartContext.jsx          # Cart state management
│   ├── hooks/
│   │   ├── useProducts.js           # Product fetching and filtering
│   │   └── useDebounce.js           # Debounce hook for search
│   ├── App.jsx                      # Main application component
│   ├── App.css                      # Global app styling
│   └── main.jsx                     # Application entry point
├── public/
├── index.html
├── package.json
└── vite.config.js
```

## 🎯 Key Components

### `useProducts` Hook

Custom hook that fetches products from the API and handles:

- Search filtering by product name
- Category filtering
- Price sorting (ascending/descending)
- Loading and error states

### `CartContext`

Global state management using React Context + useReducer:

- Add items with stock validation
- Update quantities with stock limits
- Remove items
- Persist cart to localStorage
- Calculate total items and price

### `useDebounce` Hook

Optimizes search performance by delaying search execution by 300ms, preventing unnecessary re-renders on every keystroke.

## 🧪 Testing Checklist

- [x] **Debounced Search** - Type quickly; products update only after stopping
- [x] **Stock Validation** - Cannot add more items than available stock
- [x] **Empty States** - Shows "No products found" when filters return nothing
- [x] **Cart Persistence** - Cart survives page refresh
- [x] **Responsive Design** - Works on mobile, tablet, and desktop
- [x] **Loading States** - Displays spinner while fetching data
- [x] **Error Handling** - Shows error message if API fails

## 📜 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🌐 API Reference

This app uses the [DummyJSON Products API](https://dummyjson.com/products):

- **Endpoint:** `https://dummyjson.com/products`
- **Method:** GET
- **Response:** JSON with products array containing title, price, category, stock, images, etc.

## 🚀 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### Deploy to GitHub Pages

```bash
npm run build
# Push the 'dist' folder to gh-pages branch
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👤 Author

**rebeljelly2147**

- GitHub: [@rebeljelly2147](https://github.com/rebeljelly2147)

## 🙏 Acknowledgments

- [DummyJSON](https://dummyjson.com/) for the free API
- [Vite](https://vitejs.dev/) for the blazing-fast build tool
- [React](https://react.dev/) for the amazing framework

---

⭐ Star this repo if you found it helpful!
