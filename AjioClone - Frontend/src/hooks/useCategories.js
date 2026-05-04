import { useState, useEffect } from 'react';
import { fetchCategoryTree } from '../services/api';

const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetchCategoryTree();
        if (!cancelled) setCategories(res.data.data || []);
      } catch (err) {
        if (!cancelled) setError('Failed to load categories.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, []);

  return { categories, loading, error };
};

export default useCategories;
