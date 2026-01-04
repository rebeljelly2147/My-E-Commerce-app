import { useCart } from "../context/CartContext";
import "./Cart.css";

export default function Cart() {
  const {
    cart,
    totalItems,
    totalPrice,
    incrementQuantity,
    decrementQuantity,
    removeItem,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart">
        <h2 className="cart-title">Shopping Cart</h2>
        <div className="cart-empty">
          <p className="cart-empty-icon">🛒</p>
          <p className="cart-empty-message">Your cart is empty</p>
          <p className="cart-empty-subtitle">
            Add some products to get started!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2 className="cart-title">
        Shopping Cart
        <span className="cart-count">
          ({totalItems} {totalItems === 1 ? "item" : "items"})
        </span>
      </h2>

      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              <img
                src={
                  item.thumbnail ||
                  item.images?.[0] ||
                  "https://via.placeholder.com/80"
                }
                alt={item.title}
              />
            </div>

            <div className="cart-item-details">
              <h3 className="cart-item-title">{item.title}</h3>
              <p className="cart-item-price">${item.price.toFixed(2)}</p>
            </div>

            <div className="cart-item-controls">
              <div className="cart-item-quantity">
                <button
                  onClick={() => decrementQuantity(item.id)}
                  className="quantity-button"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="quantity-display">{item.quantity}</span>
                <button
                  onClick={() => incrementQuantity(item.id)}
                  className="quantity-button"
                  aria-label="Increase quantity"
                  disabled={item.quantity >= item.stock}
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                className="remove-button"
                aria-label="Remove item"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-footer">
        <div className="cart-total">
          <span className="cart-total-label">Total Price:</span>
          <span className="cart-total-price">${totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
