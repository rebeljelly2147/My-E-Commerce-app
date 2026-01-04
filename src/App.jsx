import { useState } from "react";
import useProducts from "./hooks/useProducts";
import FilterBar from "./components/FilterBar";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortOrder, setSortOrder] = useState("low-to-high");

  const { products, loading, error } = useProducts(
    searchQuery,
    selectedCategory,
    sortOrder
  );

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSortOrder("low-to-high");
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🛍️ My E-Commerce Store</h1>
      </header>

      <main className="app-main">
        <div className="app-content">
          <FilterBar
            onSearch={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onSortChange={setSortOrder}
            onClear={handleClearFilters}
          />

          {loading && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading products...</p>
            </div>
          )}

          {error && (
            <div className="error-state">
              <p className="error-icon">⚠️</p>
              <p className="error-message">Failed to load products</p>
              <p className="error-details">{error.message}</p>
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="empty-state">
              <p className="empty-icon">📦</p>
              <p className="empty-message">No products found</p>
              <p className="empty-subtitle">Try adjusting your filters</p>
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

        <aside className="app-sidebar">
          <Cart />
        </aside>
      </main>
    </div>
  );
}

export default App;
