import { useState, useEffect, useMemo } from "react";

export default function useProducts(
  searchQuery = "",
  selectedCategory = "",
  sortOrder = "low-to-high"
) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;

    async function fetchProducts() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://dummyjson.com/products", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        const data = await res.json();
        if (mounted)
          setProducts(Array.isArray(data.products) ? data.products : []);
      } catch (err) {
        if (mounted && err.name !== "AbortError") setError(err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchProducts();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const q = (searchQuery || "").trim().toLowerCase();
    let list = products.slice();

    if (q) {
      list = list.filter((p) =>
        (p.title || p.name || "").toLowerCase().includes(q)
      );
    }

    if (selectedCategory && selectedCategory !== "All") {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (sortOrder === "low-to-high") {
      list.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortOrder === "high-to-low") {
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    return list;
  }, [products, searchQuery, selectedCategory, sortOrder]);

  return { products: filteredProducts, loading, error };
}
