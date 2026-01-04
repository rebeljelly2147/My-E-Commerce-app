import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo,
} from "react";

const CartContext = createContext();

const CART_STORAGE_KEY = "ecommerce_cart";

// Action types
const ADD_ITEM = "ADD_ITEM";
const REMOVE_ITEM = "REMOVE_ITEM";
const UPDATE_QUANTITY = "UPDATE_QUANTITY";

// Load initial cart from localStorage
function loadCartFromStorage() {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Failed to load cart from localStorage:", error);
    return [];
  }
}

// Cart reducer
function cartReducer(state, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const { product, quantity = 1 } = action.payload;
      const existingIndex = state.findIndex((item) => item.id === product.id);

      if (existingIndex >= 0) {
        // Item already in cart - update quantity
        const existingItem = state[existingIndex];
        const newQuantity = existingItem.quantity + quantity;

        // Check stock limit
        if (newQuantity > product.stock) {
          console.warn(`Cannot add more. Stock limit: ${product.stock}`);
          return state;
        }

        const newState = [...state];
        newState[existingIndex] = { ...existingItem, quantity: newQuantity };
        return newState;
      } else {
        // New item - check stock before adding
        if (quantity > product.stock) {
          console.warn(
            `Cannot add ${quantity} items. Stock available: ${product.stock}`
          );
          return state;
        }

        return [...state, { ...product, quantity }];
      }
    }

    case REMOVE_ITEM: {
      const { productId } = action.payload;
      return state.filter((item) => item.id !== productId);
    }

    case UPDATE_QUANTITY: {
      const { productId, quantity } = action.payload;
      const itemIndex = state.findIndex((item) => item.id === productId);

      if (itemIndex === -1) return state;

      const item = state[itemIndex];

      // Remove if quantity is 0 or less
      if (quantity <= 0) {
        return state.filter((item) => item.id !== productId);
      }

      // Check stock limit
      if (quantity > item.stock) {
        console.warn(
          `Cannot set quantity to ${quantity}. Stock limit: ${item.stock}`
        );
        return state;
      }

      const newState = [...state];
      newState[itemIndex] = { ...item, quantity };
      return newState;
    }

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], loadCartFromStorage);

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Failed to save cart to localStorage:", error);
    }
  }, [cart]);

  // Computed values
  const totalItems = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const totalPrice = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  // Actions
  const addItem = (product, quantity = 1) => {
    dispatch({ type: ADD_ITEM, payload: { product, quantity } });
  };

  const removeItem = (productId) => {
    dispatch({ type: REMOVE_ITEM, payload: { productId } });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({ type: UPDATE_QUANTITY, payload: { productId, quantity } });
  };

  const incrementQuantity = (productId) => {
    const item = cart.find((item) => item.id === productId);
    if (item) {
      updateQuantity(productId, item.quantity + 1);
    }
  };

  const decrementQuantity = (productId) => {
    const item = cart.find((item) => item.id === productId);
    if (item) {
      updateQuantity(productId, item.quantity - 1);
    }
  };

  const value = {
    cart,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    incrementQuantity,
    decrementQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
