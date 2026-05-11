import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts, fetchProductFilters } from '../services/api';

const useProducts = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts]       = useState([]);
  const [filterOptions, setFilterOptions] = useState({ brands: [], sizes: [], colors: [], priceRange: { min: 0, max: 10000 } });
  const [pagination, setPagination]   = useState({ page: 1, limit: 20, total: 0, totalPages: 0 });
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);

  const getParam = (key, fallback = '') => searchParams.get(key) || fallback;

  const activeFilters = {
    category:  getParam('category'),
    brand:     getParam('brand'),
    min_price: getParam('min_price'),
    max_price: getParam('max_price'),
    sort:      getParam('sort', 'relevance'),
    search:    getParam('search'),
    page:      parseInt(getParam('page', '1'), 10),
    in_stock:  getParam('in_stock'),
    color:     getParam('color'),
    discount:  getParam('discount'),
    grid:      parseInt(getParam('grid', '4'), 10),
  };

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (activeFilters.category)  params.category  = activeFilters.category;
      if (activeFilters.brand)     params.brand      = activeFilters.brand;
      if (activeFilters.min_price) params.min_price  = activeFilters.min_price;
      if (activeFilters.max_price) params.max_price  = activeFilters.max_price;
      if (activeFilters.sort)      params.sort       = activeFilters.sort;
      if (activeFilters.search)    params.search     = activeFilters.search;
      if (activeFilters.in_stock)  params.in_stock   = activeFilters.in_stock;
      if (activeFilters.color)     params.color      = activeFilters.color;
      if (activeFilters.discount)  params.discount   = activeFilters.discount;
      params.page  = activeFilters.page;
      params.limit = 20;

      const res = await fetchProducts(params);
      setProducts(res.data.data || []);
      setPagination(res.data.pagination || { page: 1, limit: 20, total: 0, totalPages: 0 });
    } catch {
      setError('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [searchParams]);  // eslint-disable-line

  const loadFilters = useCallback(async () => {
    try {
      const res = await fetchProductFilters(activeFilters.category);
      setFilterOptions(res.data.data || { brands: [], sizes: [], colors: [], priceRange: { min: 0, max: 10000 } });
    } catch {
      // non-critical; filters just won't render
    }
  }, [activeFilters.category]);

  useEffect(() => { loadProducts(); }, [loadProducts]);
  useEffect(() => { loadFilters(); }, [loadFilters]);

  const setFilter = useCallback((key, value) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(key, value);
      else next.delete(key);
      next.delete('page');
      return next;
    });
  }, [setSearchParams]);

  const setPage = useCallback((page) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('page', String(page));
      return next;
    });
  }, [setSearchParams]);

  const setSort = useCallback((sort) => setFilter('sort', sort), [setFilter]);

  const clearFilters = useCallback(() => {
    setSearchParams({});
  }, [setSearchParams]);

  return {
    products,
    filterOptions,
    pagination,
    loading,
    error,
    activeFilters,
    setFilter,
    setPage,
    setSort,
    clearFilters,
  };
};

export default useProducts;
