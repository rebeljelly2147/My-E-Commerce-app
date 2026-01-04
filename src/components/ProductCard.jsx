import { useCart } from "../context/CartContext";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  if (!product) return null;

  const isOutOfStock = product.stock <= 0;
  const { title, price, category, thumbnail, stock, images } = product;
  const imageUrl =
    thumbnail ||
    images?.[0] ||
    "https://via.placeholder.com/300x200?text=No+Image";

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      addItem(product, 1);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={imageUrl} alt={title} className={styles.image} />
        {isOutOfStock && (
          <div className={styles.outOfStockBadge}>Out of Stock</div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.category}>{category}</div>
        <h3 className={styles.title}>{title}</h3>

        <div className={styles.priceRow}>
          <span className={styles.price}>${price.toFixed(2)}</span>
          <span className={styles.stock}>
            {isOutOfStock ? "Unavailable" : `${stock} in stock`}
          </span>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className={`${styles.button} ${
            isOutOfStock ? styles.buttonDisabled : ""
          }`}
        >
          {isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
