import { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";
import styles from "./FilterBar.module.css";

const CATEGORIES = [
  { value: "", label: "All Categories" },
  { value: "beauty", label: "Beauty" },
  { value: "fragrances", label: "Fragrances" },
  { value: "furniture", label: "Furniture" },
  { value: "groceries", label: "Groceries" },
];

const SORT_OPTIONS = [
  { value: "low-to-high", label: "Price: Low to High" },
  { value: "high-to-low", label: "Price: High to Low" },
];

export default function FilterBar({
  onSearch,
  onCategoryChange,
  onSortChange,
  onClear,
}) {
  const [searchInput, setSearchInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSort, setSelectedSort] = useState("low-to-high");

  const debouncedSearch = useDebounce(searchInput, 300);

  // Trigger search callback when debounced value changes
  useEffect(() => {
    if (onSearch) {
      onSearch(debouncedSearch);
    }
  }, [debouncedSearch, onSearch]);

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setSelectedCategory(value);
    if (onCategoryChange) {
      onCategoryChange(value);
    }
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSelectedSort(value);
    if (onSortChange) {
      onSortChange(value);
    }
  };

  const handleClear = () => {
    setSearchInput("");
    setSelectedCategory("");
    setSelectedSort("low-to-high");

    if (onClear) {
      onClear();
    }
    if (onSearch) {
      onSearch("");
    }
    if (onCategoryChange) {
      onCategoryChange("");
    }
    if (onSortChange) {
      onSortChange("low-to-high");
    }
  };

  return (
    <div className={styles.filterBar}>
      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchInput}
          onChange={handleSearchChange}
          className={styles.searchInput}
        />
        {searchInput && (
          <button
            onClick={() => setSearchInput("")}
            className={styles.clearSearchButton}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      <select
        value={selectedCategory}
        onChange={handleCategoryChange}
        className={styles.select}
      >
        {CATEGORIES.map((cat) => (
          <option key={cat.value} value={cat.value}>
            {cat.label}
          </option>
        ))}
      </select>

      <select
        value={selectedSort}
        onChange={handleSortChange}
        className={styles.select}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <button onClick={handleClear} className={styles.clearButton}>
        Clear Filters
      </button>
    </div>
  );
}
