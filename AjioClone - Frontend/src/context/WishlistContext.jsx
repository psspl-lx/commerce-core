import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { fetchWishlistIds, apiAddToWishlist, apiRemoveFromWishlist } from '../services/api';

export const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { isAuthenticated, isLoading: authLoading } = useContext(AuthContext);
  const [wishlistIds, setWishlistIds] = useState(new Set());
  const [loading, setLoading]         = useState(false);

  const hydrate = useCallback(async () => {
    if (!isAuthenticated) { setWishlistIds(new Set()); return; }
    setLoading(true);
    try {
      const res = await fetchWishlistIds();
      setWishlistIds(new Set(res.data.data || []));
    } catch {
      // non-critical — silently fail
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!authLoading) hydrate();
  }, [authLoading, hydrate]);

  const toggleWishlist = useCallback(async (productId) => {
    if (!isAuthenticated) return;
    const already = wishlistIds.has(productId);
    // Optimistic update
    setWishlistIds((prev) => {
      const next = new Set(prev);
      already ? next.delete(productId) : next.add(productId);
      return next;
    });
    try {
      if (already) {
        await apiRemoveFromWishlist(productId);
      } else {
        await apiAddToWishlist(productId);
      }
    } catch {
      // Revert on failure
      setWishlistIds((prev) => {
        const next = new Set(prev);
        already ? next.add(productId) : next.delete(productId);
        return next;
      });
    }
  }, [isAuthenticated, wishlistIds]);

  const isWishlisted = useCallback((productId) => wishlistIds.has(productId), [wishlistIds]);

  return (
    <WishlistContext.Provider value={{ wishlistIds, loading, toggleWishlist, isWishlisted, refetch: hydrate }}>
      {children}
    </WishlistContext.Provider>
  );
}
