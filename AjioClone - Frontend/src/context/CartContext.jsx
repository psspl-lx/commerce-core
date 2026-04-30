import { createContext, useCallback, useMemo, useReducer } from 'react';
import { MAX_CART_QUANTITY } from '../utils/constants';

// ─── Initial State ───────────────────────────────────────────────────────────
const initialState = {
  items: [],       // [{ product, quantity, selectedSize, selectedColor }]
  coupon: null,    // { code, discount, type: 'percent' | 'flat' }
};

// ─── Action Types ────────────────────────────────────────────────────────────
const CART_ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  APPLY_COUPON: 'APPLY_COUPON',
  REMOVE_COUPON: 'REMOVE_COUPON',
  CLEAR_CART: 'CLEAR_CART',
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
/**
 * Builds a stable cart item key from product ID + variant options.
 */
const buildItemKey = (productId, selectedSize, selectedColor) =>
  `${productId}_${selectedSize || 'none'}_${selectedColor || 'none'}`;

// ─── Reducer ─────────────────────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM: {
      const { product, quantity = 1, selectedSize, selectedColor } = action.payload;
      const key = buildItemKey(product.id, selectedSize, selectedColor);
      const existingIndex = state.items.findIndex((item) => item.key === key);

      if (existingIndex >= 0) {
        // Increment quantity up to the cap
        const updatedItems = state.items.map((item, idx) => {
          if (idx !== existingIndex) return item;
          const newQty = Math.min(item.quantity + quantity, MAX_CART_QUANTITY);
          return { ...item, quantity: newQty };
        });
        return { ...state, items: updatedItems };
      }

      return {
        ...state,
        items: [
          ...state.items,
          { key, product, quantity: Math.min(quantity, MAX_CART_QUANTITY), selectedSize, selectedColor },
        ],
      };
    }

    case CART_ACTIONS.REMOVE_ITEM:
      return {
        ...state,
        items: state.items.filter((item) => item.key !== action.payload.key),
      };

    case CART_ACTIONS.UPDATE_QUANTITY: {
      const { key, quantity } = action.payload;
      if (quantity < 1) {
        return { ...state, items: state.items.filter((item) => item.key !== key) };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(quantity, MAX_CART_QUANTITY) }
            : item,
        ),
      };
    }

    case CART_ACTIONS.APPLY_COUPON:
      return { ...state, coupon: action.payload };

    case CART_ACTIONS.REMOVE_COUPON:
      return { ...state, coupon: null };

    case CART_ACTIONS.CLEAR_CART:
      return initialState;

    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────
export const CartContext = createContext(null);

// ─── Provider ────────────────────────────────────────────────────────────────
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // ─── Derived Values ───────────────────────────────────────────────────────
  const itemCount = useMemo(
    () => state.items.reduce((total, item) => total + item.quantity, 0),
    [state.items],
  );

  const subtotal = useMemo(
    () =>
      state.items.reduce(
        (total, item) => total + (item.product.price ?? 0) * item.quantity,
        0,
      ),
    [state.items],
  );

  const discount = useMemo(() => {
    if (!state.coupon) return 0;
    if (state.coupon.type === 'percent') {
      return Math.round((subtotal * state.coupon.discount) / 100);
    }
    return state.coupon.discount;
  }, [state.coupon, subtotal]);

  const total = useMemo(() => Math.max(subtotal - discount, 0), [subtotal, discount]);

  // ─── Actions ──────────────────────────────────────────────────────────────
  const addToCart = useCallback((product, quantity = 1, selectedSize, selectedColor) => {
    dispatch({ type: CART_ACTIONS.ADD_ITEM, payload: { product, quantity, selectedSize, selectedColor } });
  }, []);

  const removeFromCart = useCallback((key) => {
    dispatch({ type: CART_ACTIONS.REMOVE_ITEM, payload: { key } });
  }, []);

  const updateQuantity = useCallback((key, quantity) => {
    dispatch({ type: CART_ACTIONS.UPDATE_QUANTITY, payload: { key, quantity } });
  }, []);

  const applyCoupon = useCallback((coupon) => {
    dispatch({ type: CART_ACTIONS.APPLY_COUPON, payload: coupon });
  }, []);

  const removeCoupon = useCallback(() => {
    dispatch({ type: CART_ACTIONS.REMOVE_COUPON });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: CART_ACTIONS.CLEAR_CART });
  }, []);

  const isInCart = useCallback(
    (productId, selectedSize, selectedColor) => {
      const key = buildItemKey(productId, selectedSize, selectedColor);
      return state.items.some((item) => item.key === key);
    },
    [state.items],
  );

  const contextValue = useMemo(
    () => ({
      items: state.items,
      coupon: state.coupon,
      itemCount,
      subtotal,
      discount,
      total,
      addToCart,
      removeFromCart,
      updateQuantity,
      applyCoupon,
      removeCoupon,
      clearCart,
      isInCart,
    }),
    [state, itemCount, subtotal, discount, total, addToCart, removeFromCart,
      updateQuantity, applyCoupon, removeCoupon, clearCart, isInCart],
  );

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}
