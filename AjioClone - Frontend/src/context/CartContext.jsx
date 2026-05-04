import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './AuthContext';
import { fetchCart, apiAddCartItem, apiUpdateCartItem, apiRemoveCartItem, apiClearCart } from '../services/api';

export const CartContext = createContext(null);

const EMPTY_CART = { cartId: null, items: [], totals: { subtotal: 0, savings: 0, delivery: 0, total: 0, freeDeliveryThreshold: 499 }, itemCount: 0 };

export function CartProvider({ children }) {
  const { isAuthenticated, isLoading: authLoading } = useContext(AuthContext);
  const [cart, setCart]       = useState(EMPTY_CART);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  // Hydrate cart from API whenever user logs in
  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      setCart(EMPTY_CART);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetchCart()
      .then((res) => { if (!cancelled) setCart(res.data.data || EMPTY_CART); })
      .catch(() => { if (!cancelled) setCart(EMPTY_CART); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [isAuthenticated, authLoading]);

  const addToCart = useCallback(async ({ productVariantId, quantity = 1 }) => {
    if (!isAuthenticated) throw new Error('Login required');
    const res = await apiAddCartItem({ productVariantId, quantity });
    setCart(res.data.data || EMPTY_CART);
    return res.data.data;
  }, [isAuthenticated]);

  const updateQuantity = useCallback(async (itemId, quantity) => {
    const res = await apiUpdateCartItem(itemId, { quantity });
    setCart(res.data.data || EMPTY_CART);
  }, []);

  const removeFromCart = useCallback(async (itemId) => {
    const res = await apiRemoveCartItem(itemId);
    setCart(res.data.data || EMPTY_CART);
  }, []);

  const clearCart = useCallback(async () => {
    const res = await apiClearCart();
    setCart(res.data.data || EMPTY_CART);
  }, []);

  const contextValue = useMemo(() => ({
    items:     cart.items,
    totals:    cart.totals,
    cartId:    cart.cartId,
    itemCount: cart.itemCount,
    loading,
    error,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  }), [cart, loading, error, addToCart, updateQuantity, removeFromCart, clearCart]);

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}
