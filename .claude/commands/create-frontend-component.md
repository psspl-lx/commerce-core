# Create Frontend Component

Create a production-ready, reusable React functional component for the CommerceCore Frontend.

## Target Path
`/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone - Frontend/src/components/`

## Strict Rules
1. Functional components ONLY — class components are forbidden.
2. Use hooks for state/side effects (`useState`, `useEffect`, `useCallback`, `useMemo`).
3. NEVER use inline styles — use a companion `.css` file with the same name.
4. ALWAYS handle loading state (spinner/skeleton while fetching).
5. ALWAYS handle error state (show error message if fetch fails).
6. NEVER hardcode API URLs — use `src/services/api.js` functions only.
7. Never call `fetch()` or `axios` directly in components.
8. Document props with JSDoc.
9. Export as default.

## Template

```jsx
import { useState, useEffect } from 'react';
import './ComponentName.css';

/**
 * ComponentName
 * @param {string} propOne - Description
 * @param {Function} onAction - Callback on action
 */
function ComponentName({ propOne, onAction }) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    // fetch via api.js service functions only
  }, []);

  if (loading) return <div className="component-name__loader">Loading...</div>;
  if (error)   return <div className="component-name__error">{error}</div>;

  return <div className="component-name">{/* content */}</div>;
}

export default ComponentName;
```

## CSS Naming
Use BEM: `.component-name__element--modifier`

## After Creating
Confirm file path, companion CSS file, and default export.

## Examples
- Create a ProductCard component showing image, name, price, and rating
- Create a Navbar with logo, search bar, and cart icon
- Create a Pagination component accepting pagination metadata and onPageChange callback
